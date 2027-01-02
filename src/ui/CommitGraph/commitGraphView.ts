// ui/CommitGraph/commitGraphView.ts
//
// Tela do commit graph: junta o log() de todas as branches locais,
// calcula o layout (graphLayout.ts) e desenha uma linha por commit.

import type { ChangedFile, CommitInfo, GitRepo } from "../../core/git/gitRepo";
import type { SyncState } from "../../core/git/syncState";
import { groupContributors } from "../../core/git/contributors";
import { createAvatar } from "../avatar";
import { createBadge } from "../badge";
import { copyToClipboard } from "../commitItem";
import { askConfirm } from "../confirmDialog";
import { fetchBranch } from "../../core/git/fetchBranch";
import { pullBranch } from "../../core/git/pullBranch";
import { pushBranch } from "../../core/git/pushBranch";
import { openFileMenu, type FileMenuItem } from "../fileMenu";
import { getStatusSymbolAndColor } from "../StatusMap";
import { ICON_BRANCH, ICON_COMMIT_NODE, ICON_COMPARE, ICON_COPY, ICON_HISTORY, ICON_MERGE, ICON_REFRESH, ICON_REMOTE } from "../icons";
import { notifyError, notifyInfo, notifyWarning } from "../notify";
import { blockedByUnsaved } from "../unsavedGuard";
import { commitUrl } from "./commitLink";
import { settingsStore } from "../../utils/settingsStore";
import { showMergePanel } from "./mergePanel";
import { terminalPath } from "../../core/git/nativeGit";
import { collapseContext, diffLines } from "./diff";
import { isFiltering, matchesCommit, type GraphFilter } from "./graphFilter";
import { layoutGraph, sortCommits, type GraphRow } from "./graphLayout";

export type GraphSource = Pick<GitRepo, "listBranches" | "log" | "changedFiles" | "fileVersions"> &
  Partial<Pick<GitRepo, "currentBranch" | "listTagTargets" | "upstream" | "syncState" | "listRemotes" |
    "hasUncommittedChanges" | "checkoutBranch" | "getAuthor" | "mergeInto" | "startMerge" | "startRebase" | "skipRebase" | "startCherryPick" | "mergeState" | "markResolved" | "continueMerge" | "abortMerge" | "cherryPickCommit" | "revertCommit" | "compare" | "compareVersions" | "rebaseOnto" | "createBranch" | "status" |
    "add" | "remove" | "unstage" | "discardChanges" | "stashPush" | "workingVersions" | "dir" | "refsFingerprint">>;

/** Faz o checkout do commit; o botão fica desativado enquanto roda. */
type Checkout = ((button: HTMLButtonElement) => Promise<void>) & { label?: string };

interface RowLabels {
  branches: string[];
  tags: string[];
  current: string | null;
  detachedHead: boolean;
  /** ↑ para enviar, ↓ para receber. */
  mark: "↑" | "↓" | null;
  /** Upstream da branch atual, ex.: "origin/main". */
  upstream: string | null;
  /** Quanto a branch atual está à frente/atrás, ex.: "↑1 ↓2". */
  count: string;
}

const PAGE_SIZE = 30;
const GRAPH_STYLES = {
  compact: { rowH: 38, laneW: 20 },
  detailed: { rowH: 44, laneW: 14 },
};
// Valem para o grafo desenhado; trocam só no próximo carregamento.
let ROW_H = GRAPH_STYLES.compact.rowH;
let LANE_W = GRAPH_STYLES.compact.laneW;
let DETAILED = false;
let SHOW_META = false;

function applyGraphStyle(): void {
  let style: "compact" | "detailed" = "compact";
  let meta: "auto" | "show" | "hide" = "auto";
  try {
    const config = settingsStore.getAll();
    style = config.graphStyle === "detailed" ? "detailed" : "compact";
    meta = config.graphCommitMeta;
  } catch {
    // Fora do Acode (testes) não há settings: fica o padrão.
  }
  ({ rowH: ROW_H, laneW: LANE_W } = GRAPH_STYLES[style]);
  DETAILED = style === "detailed";
  SHOW_META = meta === "show" || (meta !== "hide" && DETAILED);
}
// Cobre o ponto do grafo: o avatar é o nó da linha.
const AVATAR_ROW = 24;
const AVATAR_BESIDE = 30;
const AVATAR_DETAILS = 28;
const COLORS = ["#4a9eff", "#f06c8a", "#3ccb7f", "#e2b93d", "#b07cff", "#ff8c42"];
const SVG_NS = "http://www.w3.org/2000/svg";

const colorOf = (i: number): string => COLORS[i % COLORS.length];

export async function loadGraph(repo: GraphSource, depth: number) {
  const branches = await repo.listBranches();
  // "HEAD" cobre o caso de detached HEAD.
  const sources = ["HEAD", ...branches].map((name) => ({ name, ref: name }));
  // Upstream remoto: traz os commits ainda não recebidos. O local já está em branches.
  const upstream = await settle(() => repo.upstream?.(), null);
  if (upstream?.ref.startsWith("refs/remotes/")) sources.push(upstream);
  // Em série e com cache compartilhado: em paralelo e sem cache, cada branch
  // carregava o packfile inteiro na memória e travava em repositório grande.
  const cache = {};
  const logs: CommitInfo[][] = [];
  // Leitura incompleta não pode ser guardada.
  let partial = false;
  for (const { ref } of sources) {
    logs.push(await repo.log({ ref, depth, cache }).catch(() => {
      partial = true;
      return [] as CommitInfo[];
    }));
  }
  const tagTargets = await settle(() => repo.listTagTargets?.(cache), []);
  const [current, sync] = await Promise.all([
    settle(() => repo.currentBranch?.(), null),
    settle<SyncState | null>(() => repo.syncState?.(), null),
  ]);

  // O primeiro commit do log de cada branch é a ponta dela.
  const refs = new Map<string, string[]>();
  sources.forEach(({ name }, i) => {
    const tip = logs[i][0];
    if (i === 0 || !tip) return;
    refs.set(tip.oid, [...(refs.get(tip.oid) ?? []), name]);
  });

  const tags = new Map<string, string[]>();
  for (const tag of tagTargets) {
    tags.set(tag.oid, [...(tags.get(tag.oid) ?? []), tag.name]);
  }

  // O limite vale para o total, não para cada branch.
  const commits = sortCommits(logs.flat());

  return {
    partial: partial || sync?.sync === null,
    rows: layoutGraph(commits.slice(0, depth)),
    refs,
    tags,
    current,
    branches,
    sync,
    upstream: upstream?.ref.startsWith("refs/remotes/") ? upstream.name : null,
    headOid: logs[0][0]?.oid ?? null,
    hasMore: commits.length > depth || logs.some((l) => l.length === depth),
  };
}

/** Dados opcionais do graph: se faltarem ou falharem, o graph segue sem eles. */
async function settle<T>(run: () => Promise<T> | undefined, fallback: T): Promise<T> {
  try {
    return (await run()) ?? fallback;
  } catch {
    return fallback;
  }
}

/** Resumo do topo; "" quando não há o que dizer (HEAD solto, sem commits). */
/** Arquivos já lidos por linha de WIP. */
const readCache = new WeakMap<HTMLElement, Map<string, Awaited<ReturnType<GraphSource["fileVersions"]>>>>();

/** Linha de WIP: só aparece quando há mudanças; o toque lista os arquivos. */
async function showWip(
  repo: GraphSource,
  box: HTMLElement,
  open = false,
  onCommit?: () => void,
): Promise<void> {
  const rows = await settle(() => repo.status?.(), []);
  const files = rows.filter((r) => !r.isIgnored && (r.staged || r.unstaged));
  if (!files.length) {
    box.replaceChildren();
    return;
  }

  // As ações precisam do repositório inteiro.
  const full = repo as GitRepo;
  // Stage não muda o conteúdo: o que já foi lido serve ao redesenhar.
  // Vale enquanto a caixa existir; cada carregamento do grafo cria outra.
  const cache = readCache.get(box) ?? new Map<string, Awaited<ReturnType<GraphSource["fileVersions"]>>>();
  readCache.set(box, cache);
  let busy = false;
  // Gravações de stage ainda na fila.
  let pending: Promise<void> = Promise.resolve();
  let queued = 0;
  let failed = false;
  let commitButton: HTMLButtonElement | null = null;
  /** Roda uma ação por vez e redesenha a lista, que continua aberta. */
  const act = async (run: () => Promise<unknown>) => {
    if (busy) return;
    busy = true;
    try {
      // Commit, stash e discard só depois que o index estiver em dia.
      await pending;
      if (!failed) await run();
    } catch (err) {
      console.error("[CommitGraph] WIP action failed:", err);
      notifyError((err as Error).message);
    } finally {
      await showWip(repo, box, true, onCommit);
    }
  };

  const staged = files.filter((r) => r.staged).length;
  const line = el("div", "display:flex;align-items:center;gap:10px;padding:10px 12px;cursor:pointer;");
  line.setAttribute("role", "button");
  line.setAttribute("aria-expanded", "false");
  const summary = el("span", "font-size:13px;opacity:0.6;", `${files.length} file(s) · ${staged} staged`);
  summary.style.display = "block";
  const chevron = el("span", "margin-left:6px;opacity:0.6;", open ? "▾" : "▸");
  const heading = el("div", "font-weight:600;", "Working changes");
  heading.appendChild(chevron);
  const headText = el("div", "flex:1;min-width:0;");
  headText.append(heading, summary);
  line.append(
    el("span", "width:10px;height:10px;border-radius:50%;border:2px dashed currentColor;flex:none;"),
    headText,
  );

  const list = el("div", "padding:0 10px 8px;");
  // Commit (ação principal) e Stash (secundária) na mesma linha.
  const buttons = el("div", "display:flex;gap:8px;margin-bottom:4px;");
  list.setAttribute("data-line-stats", "");
  list.hidden = !open;
  line.setAttribute("aria-expanded", String(open));

  // O stash do isomorphic-git não leva arquivos não rastreados.
  if (files.some((r) => r.head !== 0)) {
    const stash = actionButton("Stash");
    stash.addEventListener("click", () =>
      void act(async () => {
        // O stash demora no celular: sem retorno parece que nada aconteceu.
        stash.disabled = true;
        stash.textContent = "Stashing...";
        await full.stashPush();
        notifyInfo("Changes stashed. Restore them in Stashes.");
        document.dispatchEvent(new Event("gl:stash-changed"));
      }),
    );
    buttons.appendChild(stash);
  }

  /** Um por arquivo; só roda quando a lista é aberta. */
  if (repo.getAuthor) {
    const message = el(
      "input",
      "width:100%;box-sizing:border-box;padding:8px;margin:6px 0;border-radius:6px;" +
        "border:1px solid var(--border-color);background:var(--primary-color);color:var(--primary-text-color);",
    ) as HTMLInputElement;
    message.placeholder = "Commit message...";
    // A lista é redesenhada a cada ação: o rascunho fica guardado na caixa.
    message.value = box.dataset.message ?? "";
    message.addEventListener("input", () => (box.dataset.message = message.value));

    const commit = actionButton(staged ? `Commit (${staged})` : "Commit");
    commit.disabled = !staged;
    commit.addEventListener("click", () =>
      void act(async () => {
        const text = message.value.trim();
        if (!text) {
          notifyWarning("Write a commit message.");
          return;
        }
        const author = await repo.getAuthor!();
        if (!author) {
          notifyWarning("Configure the author before commit.");
          return;
        }
        commit.disabled = true;
        commit.textContent = "Committing...";
        await full.commit(text, author);
        delete box.dataset.message;
        notifyInfo("Commit created.");
        onCommit?.();
      }),
    );
    commit.style.cssText += "flex:1;background:#4a9eff;border-color:#4a9eff;color:#fff;font-weight:600;";
    list.appendChild(message);
    buttons.prepend(commit);
    commitButton = commit;
  }
  list.appendChild(buttons);

  // Marcar é fazer stage, mas a tela não espera: muda na hora e grava em fila.
  // Redesenhar a cada toque relia o status do repositório inteiro e travava.
  const stage = (file: (typeof files)[number]) =>
    // Arquivo apagado do disco sai do index.
    file.workdir === 0 ? full.remove(file.filepath) : full.add(file.filepath);
  const checkbox = (label: string, change: (on: boolean) => void) => {
    const input = el("input", "width:18px;height:18px;margin:0;flex:none;") as HTMLInputElement;
    input.type = "checkbox";
    input.setAttribute("aria-label", label);
    input.addEventListener("change", () => change(input.checked));
    return input;
  };

  // Sem caixa por arquivo: o menu ⋮ faz um a um e o rótulo mostra o estado.
  const marks: { file: (typeof files)[number]; item: HTMLElement }[] = [];
  const selectAllBox = checkbox("Select all", (on) => mark(files, on));
  const selectAll = el("label", "display:flex;align-items:center;gap:8px;padding:6px 0;font-size:13px;");
  selectAll.append(selectAllBox, "Select all");
  list.appendChild(selectAll);

  const syncMarks = () => {
    // Barra à esquerda: verde = staged, amarela = só parte.
    for (const { file, item } of marks) {
      const state = !file.staged ? "" : file.unstaged ? "partly staged" : "staged";
      item.title = state;
      item.style.borderLeftColor = !state ? "transparent" : file.unstaged ? "#e2b93d" : "#3fb950";
    }
    const marked = files.filter((f) => f.staged).length;
    const complete = files.filter((f) => f.staged && !f.unstaged).length;
    selectAllBox.checked = complete === files.length;
    selectAllBox.indeterminate = marked > 0 && complete < files.length;
    summary.textContent = `${files.length} file(s) · ${marked} staged${queued ? " · saving…" : ""}`;
    if (commitButton) {
      commitButton.textContent = marked ? `Commit (${marked})` : "Commit";
      commitButton.disabled = !marked;
      commitButton.style.opacity = marked ? "1" : "0.45";
    }
  };

  const enqueue = (run: () => Promise<unknown>) => {
    queued++;
    // Em sequência: a escrita via SAF não gosta de acessos simultâneos.
    pending = pending
      .then(run)
      .then(() => undefined)
      .catch((err) => {
        console.error("[CommitGraph] stage failed:", err);
        notifyError((err as Error).message);
        failed = true;
      })
      .then(async () => {
        if (--queued > 0) return;
        // Deu erro: a tela volta a mostrar o que ficou gravado.
        if (failed) await showWip(repo, box, true, onCommit);
        else syncMarks();
      });
  };

  function mark(targets: typeof files, on: boolean): void {
    for (const file of targets) {
      if (on ? !file.unstaged : !file.staged) continue;
      file.staged = on;
      file.unstaged = !on;
      enqueue(() => (on ? stage(file) : full.unstage(file.filepath)));
    }
    syncMarks();
  }

  /** Um por arquivo; só roda quando a lista é aberta. */
  const counts: (() => void)[] = [];
  const count = lineCounter(line, files.length);

  for (const file of files) {
    const { symbol, color } = getStatusSymbolAndColor(file.key);
    const item = el("div", "display:flex;align-items:center;gap:8px;padding:4px 0 4px 6px;border-left:3px solid transparent;");

    // Montado no toque: o stage pode ter mudado sem redesenhar.
    const menuActions = (): FileMenuItem[] => {
      const actions: FileMenuItem[] = [];
      if (file.unstaged) {
        actions.push({
          label: "Stage",
          run: () => mark([file], true),
        });
      }
      if (file.staged) {
        actions.push({ label: "Unstage", run: () => mark([file], false) });
      } else {
        // Com algo no stage, o discard voltaria ao HEAD e perderia o stage junto.
        actions.push({
          label: "Discard changes",
          run: () =>
            void act(async () => {
              const question = `Discard changes in "${file.filepath}"? This cannot be undone.`;
              if (await askConfirm("Discard changes", question)) {
                await full.discardChanges(file.filepath, file.head === 0);
                cache.delete(file.filepath);
              }
            }),
        });
      }
      return actions;
    };

    const more = actionButton("⋮");
    more.setAttribute("aria-label", `Actions for ${file.filepath}`);
    more.addEventListener("click", () => openFileMenu(more, menuActions()));

    marks.push({ file, item });

    // Nome em destaque e a pasta embaixo, cortada com "…".
    const slash = file.filepath.lastIndexOf("/");
    const oneLine = "overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
    const name = el("div", "flex:1;min-width:0;");
    name.appendChild(el("div", oneLine, file.filepath.slice(slash + 1)));
    if (slash > 0) name.appendChild(el("div", `font-size:11px;opacity:0.55;${oneLine}`, file.filepath.slice(0, slash)));

    item.append(el("strong", `color:${color};flex:none;`, symbol), name, more);
    list.appendChild(item);
    const versions = repo.workingVersions?.bind(repo);
    if (versions) {
      const read = async () => {
        const saved = cache.get(file.filepath);
        if (saved) return saved;
        const fresh = await versions(file.filepath);
        cache.set(file.filepath, fresh);
        return fresh;
      };
      counts.push(() =>
        count(item, read, (label) => item.insertBefore(label, more)),
      );
    }
  }

  syncMarks();
  const countAll = () => counts.splice(0).forEach((run) => run());
  if (open) countAll();

  line.addEventListener("click", () => {
    list.hidden = !list.hidden;
    line.setAttribute("aria-expanded", String(!list.hidden));
    chevron.textContent = list.hidden ? "▸" : "▾";
    if (!list.hidden) countAll();
  });
  const card = el("div", "margin:8px;border:1px solid rgba(128,128,128,0.35);border-radius:8px;");
  card.append(line, list);
  box.replaceChildren(card);
}

function syncSummary(state: SyncState | null): string {
  if (!state) return "";
  const { sync } = state;
  if (sync?.kind === "none") return "";
  if (sync?.kind === "publish") return "Branch not published";
  if (sync?.kind !== "tracking") return "Could not calculate pending commits.";
  return `↑${sync.ahead} to push · ↓${sync.behind} to pull (since last fetch)`;
}

function el(tagName: string, style: string, text?: string): HTMLElement {
  const node = document.createElement(tagName);
  node.style.cssText = style;
  if (text !== undefined) node.textContent = text;
  return node;
}

function drawGraph(row: GraphRow<CommitInfo>, width: number): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, "svg");
  // As badges também têm <svg>: este é o desenho do grafo.
  svg.setAttribute("data-graph", "");
  svg.setAttribute("width", String(width * LANE_W));
  svg.setAttribute("height", String(ROW_H));
  svg.style.flexShrink = "0";
  svg.style.display = "block";
  // As pontas passam 1px da linha, pra não aparecer emenda entre commits.
  svg.style.overflow = "visible";

  const x = (lane: number) => lane * LANE_W + LANE_W / 2;
  const mid = ROW_H / 2;

  for (const s of row.segments) {
    const [y1, y2] = s.half === "top" ? [0, mid] : [mid, ROW_H];
    const ym = (y1 + y2) / 2;
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", `M ${x(s.from)} ${y1} C ${x(s.from)} ${ym} ${x(s.to)} ${ym} ${x(s.to)} ${y2}`);
    path.setAttribute("stroke", colorOf(s.color));
    path.setAttribute("stroke-width", "2");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke-linecap", "square");
    svg.appendChild(path);
  }

  const dot = document.createElementNS(SVG_NS, "circle");
  dot.setAttribute("cx", String(x(row.lane)));
  dot.setAttribute("cy", String(mid));
  dot.setAttribute("r", "4");
  dot.setAttribute("fill", colorOf(row.color));
  svg.appendChild(dot);

  return svg;
}

function renderRow(row: GraphRow<CommitInfo>, width: number, labels: RowLabels): HTMLElement {
  const { commit } = row;
  const color = colorOf(row.color);
  const line = el("div", `display:flex;align-items:center;gap:8px;height:${ROW_H}px;padding:0 8px;`);
  const graph = el("div", `position:relative;flex-shrink:0;width:${width * LANE_W}px;height:${ROW_H}px;`);
  const avatar = createAvatar(commit.author.name, commit.author.email, DETAILED ? AVATAR_BESIDE : AVATAR_ROW);
  const node = el(
    "span",
    `position:absolute;display:flex;border-radius:50%;box-shadow:0 0 0 2px ${color};` +
      `left:${row.lane * LANE_W + (LANE_W - AVATAR_ROW) / 2}px;top:${(ROW_H - AVATAR_ROW) / 2}px;`,
  );
  graph.appendChild(drawGraph(row, width));
  line.appendChild(graph);
  if (DETAILED) {
    // Detailed: ponto na raia e avatar ao lado do grafo.
    line.style.gap = "6px";
    line.appendChild(avatar);
  } else {
    node.appendChild(avatar);
    graph.appendChild(node);
  }

  const info = el("div", "flex:1;min-width:0;");
  const title = el("div", "display:flex;gap:4px;align-items:center;white-space:nowrap;font-size:13px;min-width:0;overflow:hidden;");
  const badge = (kind: string, options: Omit<Parameters<typeof createBadge>[0], "color">) => {
    const node = createBadge({ color, ...options });
    node.dataset.badge = kind;
    return node;
  };
  if (labels.detachedHead) title.appendChild(badge("head", { label: "HEAD", filled: true }));
  // Só duas etiquetas, a branch atual primeiro; o resto vira "+N".
  // Local e upstream no mesmo commit viram uma badge só, com a nuvem.
  const { current, upstream } = labels;
  const synced = !!current && !!upstream && labels.branches.includes(current) && labels.branches.includes(upstream);
  const names = labels.branches
    .filter((name) => !(synced && name === upstream))
    .sort((a, b) => Number(b === current) - Number(a === current));
  const badges = [
    ...names.map((name) =>
      badge(name === current ? "current" : "branch", {
        label: name,
        icon: name === upstream ? "cloud" : "local-branch",
        filled: name === current,
        trailingIcon: synced && name === current ? "cloud" : undefined,
        count: name === current ? labels.count : undefined,
      }),
    ),
    ...labels.tags.map((name) => badge("tag", { label: name, icon: "tag", dashed: true })),
  ];
  // Uma etiqueta e o resto em "+N": badge e mensagem dividem a mesma linha.
  title.append(...badges.slice(0, 1));
  if (badges.length > 1) {
    const rest = badge("more", { label: `+${badges.length - 1}` });
    rest.style.flexShrink = "0";
    title.appendChild(rest);
  }
  // Na linha que já tem a contagem ou a badge do remoto, a seta solta sobra.
  const counted = !!labels.count && !!current && labels.branches.includes(current);
  if (labels.mark && !counted && !(upstream && labels.branches.includes(upstream))) {
    const mark = el("b", `color:${color};`, labels.mark);
    mark.title = labels.mark === "↑" ? "To push" : "To pull";
    title.appendChild(mark);
  }
  title.appendChild(el("span", "flex:1;min-width:30%;overflow:hidden;text-overflow:ellipsis;", commit.message.split("\n")[0]));

  info.appendChild(title);
  // Sem a linha, hash, autor e data ficam só nos detalhes.
  if (SHOW_META) {
    const date = new Date(commit.author.timestamp * 1000).toLocaleDateString();
    const meta = el(
      "div",
      "font-size:11px;opacity:0.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",
      `${commit.oid.slice(0, 7)} · ${commit.author.name} · ${date}`,
    );
    meta.dataset.meta = "";
    info.appendChild(meta);
  }
  line.appendChild(info);
  return line;
}

const STATUS = {
  added: ["A", "#3ccb7f"],
  modified: ["M", "#e2b93d"],
  deleted: ["D", "#f06c8a"],
} as const;

const FILES_SHOWN = 20;
const MAX_DIFF_BYTES = 200_000;
const MAX_DIFF_LINES = 500;
const DIFF_STYLE = {
  "+": "background:rgba(60,203,127,0.18);",
  "-": "background:rgba(240,108,138,0.18);",
  " ": "",
  gap: "opacity:0.5;text-align:center;",
};

/** Linhas adicionadas e removidas; null se for binário, grande demais ou falhar. */
async function lineStats(versions: () => ReturnType<GraphSource["fileVersions"]>) {
  try {
    const { before, after } = await versions();
    const blobs = [before, after].filter((b) => b !== null);
    if (blobs.some((b) => b.length > MAX_DIFF_BYTES || b.includes(0))) return null;
    const decode = (b: Uint8Array | null) => (b ? new TextDecoder().decode(b) : "");
    const lines = diffLines(decode(before), decode(after));
    if (!lines) return null;
    return {
      added: lines.filter((l) => l.type === "+").length,
      removed: lines.filter((l) => l.type === "-").length,
    };
  } catch (err) {
    console.error("[CommitGraph] line count failed:", err);
    return null;
  }
}

function statsLabel(added: number, removed: number): HTMLElement {
  const label = el("span", "margin-left:auto;padding-left:6px;white-space:nowrap;font-weight:normal;");
  label.append(el("span", "color:#3fb950;", `+${added} `), el("span", "color:#f85149;", `−${removed}`));
  return label;
}

/**
 * Conta um arquivo por vez, sem segurar a lista. O total só aparece quando
 * todos os `total` arquivos foram vistos; sem número ficam fora da soma.
 */
function lineCounter(title: HTMLElement, total: number) {
  let queue = Promise.resolve();
  let seen = 0;
  let added = 0;
  let removed = 0;
  return (
    row: HTMLElement,
    versions: () => ReturnType<GraphSource["fileVersions"]>,
    show: (label: HTMLElement) => void,
  ): void => {
    queue = queue.then(async () => {
      // Lista fechada ou redesenhada: para de ler arquivos.
      if (!row.closest("[data-line-stats]")?.parentElement) return;
      const stats = await lineStats(versions);
      seen++;
      if (stats) {
        added += stats.added;
        removed += stats.removed;
        show(statsLabel(stats.added, stats.removed));
      }
      if (seen === total) title.appendChild(statsLabel(added, removed));
    });
  }
}

async function renderDiff(repo: GraphSource, oid: string, path: string, box: HTMLElement): Promise<void> {
  box.textContent = "Loading diff...";
  try {
    const { before, after } = await repo.fileVersions(oid, path);
    const blobs = [before, after].filter((b) => b !== null);

    if (blobs.some((b) => b.length > MAX_DIFF_BYTES)) {
      box.textContent = "File too large to show diff.";
      return;
    }
    if (blobs.some((b) => b.includes(0))) {
      box.textContent = "Binary file.";
      return;
    }

    const decode = (b: Uint8Array | null) => (b ? new TextDecoder().decode(b) : "");
    const lines = diffLines(decode(before), decode(after));
    if (!lines) {
      box.textContent = "Change too large to show diff.";
      return;
    }
    if (!lines.some((l) => l.type !== " ")) {
      box.textContent = "No text changes.";
      return;
    }

    const shown = collapseContext(lines);
    box.replaceChildren();
    for (const line of shown.slice(0, MAX_DIFF_LINES)) {
      const prefix = line.type === "gap" ? "" : `${line.type} `;
      box.appendChild(el("div", DIFF_STYLE[line.type], prefix + line.text));
    }
    if (shown.length > MAX_DIFF_LINES) {
      box.appendChild(el("div", "opacity:0.6;", `Diff truncated at ${MAX_DIFF_LINES} lines.`));
    }
  } catch (err) {
    console.error("[CommitGraph] diff failed:", err);
    box.textContent = "Could not load diff.";
  }
}

/** Um arquivo da lista; tocar no nome abre e fecha o diff. */
export function renderFile(repo: GraphSource, oid: string, file: ChangedFile): HTMLElement {
  const [letter, color] = STATUS[file.status];
  const wrapper = el("div", "");
  const name = el("div", "display:flex;gap:6px;padding:5px 0;");
  name.append(el("b", `color:${color};`, letter), el("span", "min-width:0;", file.path));
  wrapper.appendChild(name);

  let diff: HTMLElement | null = null;
  name.addEventListener("click", () => {
    if (diff) {
      diff.remove();
      diff = null;
      return;
    }
    diff = el(
      "div",
      "font-family:monospace;font-size:11px;white-space:pre-wrap;border:1px solid rgba(128,128,128,0.4);border-radius:4px;padding:4px;",
    );
    wrapper.appendChild(diff);
    void renderDiff(repo, oid, file.path, diff);
  });
  return wrapper;
}

/** Botão com o mesmo visual das tiles (css/components/_button.scss). */
function actionButton(label: string, style = ""): HTMLButtonElement {
  const button = el("button", style, label) as HTMLButtonElement;
  button.type = "button";
  button.className = "gl-btn gl-btn--outline gl-btn--sm gl-btn--auto";
  // A borda do tema some no fundo escuro.
  button.style.borderColor = "rgba(128,128,128,0.45)";
  // O grafo segue o tema do Acode; a cor do --outline é só para fundo escuro.
  button.style.color = "var(--primary-text-color)";
  button.style.background = "transparent";
  return button;
}

/** Copia e avisa o resultado. */
async function copy(text: string, label: string): Promise<void> {
  if (await copyToClipboard(text)) notifyInfo(`${label} copied.`);
  else notifyWarning(`Could not copy ${label.toLowerCase()}.`);
}

/** Menu ⋮ do commit; "Copy link" só entra se o host do remote for conhecido. */
async function openCommitMenu(
  anchor: HTMLButtonElement,
  repo: GraphSource,
  oid: string,
  merge: Checkout | null,
  cherryPick: Checkout | null,
  rebase: Checkout | null,
  newBranch: Checkout | null,
  revert: Checkout | null,
  compare: Checkout | null,
): Promise<void> {
  const remotes = await settle(() => repo.listRemotes?.(), []);
  const remote = remotes.find((r) => r.remote === "origin") ?? remotes[0];
  const url = remote && commitUrl(remote.url, oid);

  const items: FileMenuItem[] = [];
  const add = (label: string, icon: string, run: () => void) => items.push({ label, icon, run });
  if (newBranch) add("New branch", ICON_BRANCH, () => void newBranch(anchor));
  if (merge) add("Merge", ICON_MERGE, () => void merge(anchor));
  if (cherryPick) add("Cherry-pick", ICON_COMMIT_NODE, () => void cherryPick(anchor));
  if (revert) add("Revert", ICON_HISTORY, () => void revert(anchor));
  if (rebase) add("Rebase", ICON_REFRESH, () => void rebase(anchor));
  if (compare) add("Compare with current", ICON_COMPARE, () => void compare(anchor));
  add("Copy hash", ICON_COPY, () => void copy(oid, "Hash"));
  if (url) add("Copy link", ICON_REMOTE, () => void copy(url, "Link"));
  openFileMenu(anchor, items);
}

/** Painel aberto abaixo do commit, mantendo as linhas do graph à esquerda. */
function renderDetails(
  row: GraphRow<CommitInfo>,
  width: number,
  repo: GraphSource,
  titleTruncated: boolean,
  checkout: Checkout | null,
  merge: Checkout | null,
  cherryPick: Checkout | null,
  rebase: Checkout | null,
  newBranch: Checkout | null,
  revert: Checkout | null,
  compare: Checkout | null,
): HTMLElement {
  const { commit } = row;
  const panel = el("div", "display:flex;gap:6px;padding:0 8px;");
  panel.setAttribute("data-line-stats", "");

  const rails = el("div", `position:relative;flex-shrink:0;width:${width * LANE_W}px;`);
  for (const s of row.segments) {
    if (s.half !== "bottom") continue;
    const left = s.to * LANE_W + LANE_W / 2 - 1;
    rails.appendChild(
      el("span", `position:absolute;top:0;bottom:0;width:2px;left:${left}px;background:${colorOf(s.color)};`),
    );
  }

  const box = el("div", "flex:1;min-width:0;font-size:12px;padding:4px 0 12px;overflow-wrap:anywhere;user-select:text;");
  const date = new Date(commit.author.timestamp * 1000).toLocaleString();
  // Só repete o título se ele apareceu cortado na linha.
  const full = commit.message.trim();
  const rest = full.split("\n").slice(1).join("\n").trim();
  const message = titleTruncated ? full : rest;
  if (message) box.appendChild(el("div", "white-space:pre-wrap;font-size:13px;margin-bottom:8px;", message));
  const author = el("div", "display:flex;align-items:center;gap:8px;opacity:0.6;");
  author.append(
    createAvatar(commit.author.name, commit.author.email, AVATAR_DETAILS),
    el("span", "", `${commit.author.name} <${commit.author.email}>`),
  );
  const actions = el("div", "display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;");
  if (checkout) {
    const button = actionButton(checkout.label ?? "Checkout");
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      void checkout(button);
    });
    actions.appendChild(button);
  }
  const more = actionButton("⋮");
  more.setAttribute("aria-label", "More commit actions");
  more.addEventListener("click", (event) => {
    event.stopPropagation();
    void openCommitMenu(more, repo, commit.oid, merge, cherryPick, rebase, newBranch, revert, compare);
  });
  actions.appendChild(more);
  box.append(
    author,
    el("div", "opacity:0.6;", date),
    el("div", "opacity:0.6;", commit.oid),
    actions,
  );

  const files = el("div", "margin-top:8px;", "Loading files...");
  box.appendChild(files);
  repo.changedFiles(commit.oid).then(
    (list) => {
      const merge = (commit.parent?.length ?? 0) > 1 ? " (relative to first parent)" : "";
      const title = el("div", "display:flex;font-weight:bold;", `${list.length} file(s) changed${merge}`);
      files.replaceChildren(title);
      const count = lineCounter(title, list.length);
      const addFile = (file: ChangedFile) => {
        const row = renderFile(repo, commit.oid, file);
        files.appendChild(row);
        count(
          row,
          () => repo.fileVersions(commit.oid, file.path),
          (label) => row.firstElementChild?.appendChild(label),
        );
      };
      list.slice(0, FILES_SHOWN).forEach(addFile);
      if (list.length > FILES_SHOWN) {
        const all = actionButton(`Show all (${list.length})`, "display:flex;margin:8px 0;");
        all.addEventListener("click", () => {
          all.remove();
          list.slice(FILES_SHOWN).forEach(addFile);
        });
        files.appendChild(all);
      }
    },
    (err) => {
      console.error("[CommitGraph] failed to list files:", err);
      files.textContent = "Could not list files.";
    },
  );

  panel.append(rails, box);
  return panel;
}

export function createCommitGraphView(container: HTMLElement) {
  let token = 0;
  // Sobrevive ao "carregar mais" e a fechar/abrir a página.
  const filter: GraphFilter = { query: "", author: "" };
  // O grafo que está na tela: ele fica visível enquanto é atualizado.
  let shown: { key: unknown; depth: number; wip: HTMLElement } | null = null;
  // Último histórico lido; vale enquanto as refs não mudarem.
  let stored: {
    key: unknown;
    depth: number;
    fingerprint: string;
    data: Awaited<ReturnType<typeof loadGraph>>;
  } | null = null;

  async function load(repo: GraphSource | null, depth = PAGE_SIZE): Promise<void> {
    const myToken = ++token;
    const message = (text: string) => {
      shown = null;
      container.replaceChildren(el("p", "padding:16px;text-align:center;", text));
    };

    if (!repo) {
      message("No active repository. Open the Git Lens tab and try again.");
      return;
    }
    // Mesmo repositório: atualiza por trás, sem perder os commits já carregados.
    const key = repo.dir ?? repo;
    const previous = shown?.key === key ? shown : null;
    if (previous) depth = Math.max(depth, previous.depth);
    else message("Loading histories...");

    try {
      // Tirada antes da leitura: o que mudar durante ela aparece na próxima.
      const fingerprint = await settle<string | null>(() => repo.refsFingerprint?.(), null);
      const same = stored && stored.key === key && stored.depth === depth && stored.fingerprint === fingerprint;
      const data = same ? stored!.data : await loadGraph(repo, depth);
      if (myToken !== token) return; // resposta antiga
      stored = fingerprint !== null && !data.partial ? { key, depth, fingerprint, data } : null;
      const { rows, refs, tags, current, branches, sync, upstream, headOid, hasMore } = data;
      applyGraphStyle();
      if (rows.length === 0) {
        message("No commits yet.");
        return;
      }

      const width = Math.max(...rows.map((r) => r.width));
      const list = el("div", "");
      const tracked = sync?.sync?.kind === "tracking" ? sync.sync : null;
      const ahead = new Set(tracked?.aheadOids);
      const behind = new Set(tracked?.behindOids);
      const pendingCount = [
        tracked?.ahead ? `↑${tracked.ahead}` : "",
        tracked?.behind ? `↓${tracked.behind}` : "",
      ].filter(Boolean).join(" ");

      const checkoutOf = (oid: string): Checkout | null => {
        if (!repo.checkoutBranch || !repo.hasUncommittedChanges) return null;
        // Ponta de uma branch local: entra nela em vez de soltar o HEAD.
        const tips = (refs.get(oid) ?? [])
          .filter((name) => branches.includes(name) && name !== current)
          .sort((a, b) => Number(b === "main") - Number(a === "main"));
        // O HEAD já está aberto: só resta trocar para outra branch no mesmo commit.
        if (oid === headOid && !tips.length) return null;

        const go = async (button: HTMLButtonElement, ref: string, target: string, question: string) => {
          button.disabled = true;
          try {
            if (await repo.hasUncommittedChanges!()) {
              notifyWarning("Commit or stash your changes before checkout.");
              return;
            }
            if (repo.dir && blockedByUnsaved(repo.dir)) return;
            if (!(await askConfirm("Checkout commit", question))) return;
            await repo.checkoutBranch!(ref);
            notifyInfo(`Checked out ${target}.`);
            await load(repo, depth);
          } catch (err) {
            console.error("[CommitGraph] checkout failed:", err);
            notifyError("Checkout failed.");
          } finally {
            button.disabled = false;
          }
        };
        const switchTo = (button: HTMLButtonElement, name: string) =>
          go(button, name, name, `Switch to branch ${name}?`);

        const action: Checkout = async (button) => {
          if (tips.length === 1) return switchTo(button, tips[0]);
          if (tips.length > 1) {
            openFileMenu(button, tips.map((name) => ({
              label: `Switch to ${name}`,
              icon: ICON_BRANCH,
              run: () => void switchTo(button, name),
            })));
            return;
          }
          const short = oid.slice(0, 7);
          const detach = () => go(button, oid, short,
            `Checkout ${short}? HEAD will be detached. To go back, check out the tip of a branch in the graph or use the Branch tile.`);
          const newBranch = newBranchOf(oid);
          if (!newBranch) return detach();
          openFileMenu(button, [
            { label: "New branch here", icon: ICON_BRANCH, run: () => void newBranch(button) },
            { label: "View commit (detached)", icon: ICON_COMMIT_NODE, run: () => void detach() },
          ]);
        };
        action.label =
          tips.length === 1 ? `Switch to ${tips[0]}` : tips.length > 1 ? "Switch branch" : "Checkout";
        return action;
      }

      const mergeOf = (oid: string): Checkout | null => {
        if (!repo.mergeInto || !repo.getAuthor || !repo.hasUncommittedChanges) return null;
        // Só faz sentido com uma branch atual e um commit que não seja o HEAD.
        if (current === null || oid === headOid) return null;
        const tip = (refs.get(oid) ?? []).find((name) => branches.includes(name));
        const source = tip ?? oid;
        const label = tip ?? oid.slice(0, 7);
        return async (button) => {
          button.disabled = true;
          try {
            if (await repo.hasUncommittedChanges!()) {
              notifyWarning("Commit or stash your changes before merge.");
              return;
            }
            if (repo.dir && blockedByUnsaved(repo.dir)) return;
            const author = await repo.getAuthor!();
            if (!author) {
              notifyWarning("Configure the author before merge.");
              return;
            }
            if (!(await askConfirm("Merge", `Merge ${label} into ${current}?`))) return;
            // Pasta do terminal: o conflito pode ser resolvido à mão.
            const manual = !!repo.startMerge && !!repo.dir && !!terminalPath(repo.dir);
            const result = manual
              ? await repo.startMerge!(source, author)
              : await repo.mergeInto!(source, author);
            if (result === "conflicts") {
              const question = "Conflicts found. Resolve them now? Cancel aborts the merge.";
              if (await askConfirm("Merge conflict", question)) {
                await load(repo, depth);
              } else {
                await repo.abortMerge!();
                notifyInfo("Merge aborted.");
              }
              return;
            }
            if (result === "up-to-date") {
              notifyInfo("Already up to date.");
              return;
            }
            notifyInfo(`Merged ${label} into ${current}.`);
            await load(repo, depth);
          } catch (err) {
            console.error("[CommitGraph] merge failed:", err);
            const conflict = (err as { code?: string }).code === "MergeConflictError";
            const detail = (err as { detail?: string }).detail;
            notifyError(conflict ? (detail ?? "Merge has conflicts. Nothing was changed.") : ((err as Error).message || "Merge failed."));
          } finally {
            button.disabled = false;
          }
        };
      }

      const cherryPickOf = (commit: CommitInfo): Checkout | null => {
        if (!repo.cherryPickCommit || !repo.getAuthor || !repo.hasUncommittedChanges) return null;
        // Commits de merge têm 2+ pais e não são suportados.
        if (current === null || commit.oid === headOid || commit.parent?.length !== 1) return null;
        const label = commit.oid.slice(0, 7);
        return async (button) => {
          button.disabled = true;
          try {
            if (await repo.hasUncommittedChanges!()) {
              notifyWarning("Commit or stash your changes before cherry-pick.");
              return;
            }
            if (repo.dir && blockedByUnsaved(repo.dir)) return;
            const author = await repo.getAuthor!();
            if (!author) {
              notifyWarning("Configure the author before cherry-pick.");
              return;
            }
            if (!(await askConfirm("Cherry-pick", `Apply ${label} onto ${current}?`))) return;
            // Pasta do terminal: o conflito pode ser resolvido à mão.
            const manual = !!repo.startCherryPick && !!repo.dir && !!terminalPath(repo.dir);
            const result = manual
              ? await repo.startCherryPick!(commit.oid, author)
              : (await repo.cherryPickCommit!(commit.oid, author)) ? "done" : "contained";
            if (result === "conflicts") {
              const question = "Conflicts found. Resolve them now? Cancel aborts the cherry-pick.";
              if (await askConfirm("Cherry-pick conflict", question)) {
                await load(repo, depth);
              } else {
                await repo.abortMerge!();
                notifyInfo("Cherry-pick aborted.");
              }
              return;
            }
            if (result === "contained") {
              notifyInfo("This commit is already in the current branch.");
              return;
            }
            notifyInfo(`Applied ${label} onto ${current}.`);
            await load(repo, depth);
          } catch (err) {
            console.error("[CommitGraph] cherry-pick failed:", err);
            const conflict = (err as { code?: string }).code === "MergeConflictError";
            notifyError(conflict ? "Cherry-pick has conflicts. Nothing was changed." : ((err as Error).message || "Cherry-pick failed."));
          } finally {
            button.disabled = false;
          }
        };
      };

      const revertOf = (commit: CommitInfo): Checkout | null => {
        if (!repo.revertCommit || !repo.getAuthor || !repo.hasUncommittedChanges) return null;
        // Só em pasta do terminal; commits de merge não são suportados.
        if (!repo.dir || !terminalPath(repo.dir)) return null;
        if (current === null || commit.parent?.length !== 1) return null;
        const label = commit.oid.slice(0, 7);
        return async (button) => {
          button.disabled = true;
          try {
            if (await repo.hasUncommittedChanges!()) {
              notifyWarning("Commit or stash your changes before revert.");
              return;
            }
            if (blockedByUnsaved(repo.dir!)) return;
            const author = await repo.getAuthor!();
            if (!author) {
              notifyWarning("Configure the author before revert.");
              return;
            }
            const question = `Revert ${label} on ${current}? A new commit will undo its changes.`;
            if (!(await askConfirm("Revert", question))) return;
            await repo.revertCommit!(commit.oid, author);
            notifyInfo(`Reverted ${label}.`);
            await load(repo, depth);
          } catch (err) {
            console.error("[CommitGraph] revert failed:", err);
            const conflict = (err as { code?: string }).code === "MergeConflictError";
            notifyError(conflict ? "Revert has conflicts. Nothing was changed." : "Revert failed.");
          } finally {
            button.disabled = false;
          }
        };
      };

      /** Painel no detalhe do commit: o que a branch atual tem de diferente dele. */
      const compareOf = (oid: string): Checkout | null => {
        if (!repo.compare || !repo.compareVersions || oid === headOid) return null;
        const target = current ?? "HEAD";
        return async (button) => {
          const actions = button.parentElement!;
          actions.parentElement?.querySelector("[data-compare]")?.remove();
          const panel = el(
            "div",
            "margin-top:8px;padding:8px;border:1px solid rgba(128,128,128,0.4);border-radius:6px;",
            "Comparing...",
          );
          panel.setAttribute("data-compare", "");
          actions.after(panel);
          try {
            const result = await repo.compare!(oid, target);
            const close = actionButton("Close");
            close.addEventListener("click", () => panel.remove());
            panel.replaceChildren(
              el("div", "font-weight:bold;", `${oid.slice(0, 7)} → ${target}`),
              el("div", "opacity:0.6;margin-bottom:6px;",
                `${target}: ${result.ahead.length} ahead · ${result.behind.length} behind · ${result.files.length} file(s)`),
            );
            const source = {
              fileVersions: (_oid: string, path: string) =>
                repo.compareVersions!(result.baseOid, result.targetOid, path),
            } as unknown as GraphSource;
            for (const changed of result.files.slice(0, 50)) {
              panel.appendChild(renderFile(source, oid, changed));
            }
            if (result.files.length > 50) {
              panel.appendChild(el("div", "opacity:0.6;", "Showing the first 50 files."));
            }
            panel.appendChild(close);
          } catch (err) {
            console.error("[CommitGraph] compare failed:", err);
            panel.remove();
            notifyError("Could not compare.");
          }
        };
      };

      const newBranchOf = (oid: string): Checkout | null => {
        if (!repo.createBranch || !repo.checkoutBranch || !repo.hasUncommittedChanges) return null;
        return async (button) => {
          button.disabled = true;
          let created = "";
          try {
            const ask = acode.require("prompt") as unknown as (
              message: string,
              value: string,
              type: string,
            ) => Promise<string | null>;
            const name = (await ask(`New branch from ${oid.slice(0, 7)}`, "", "text"))?.trim();
            if (!name) return;
            // Cria sem checkout: o git.branch só moveria o HEAD, sem atualizar os arquivos.
            await repo.createBranch!(name, false, oid);
            created = name;
            if (await repo.hasUncommittedChanges!()) {
              notifyWarning(`Branch ${name} created. Commit or stash your changes to switch to it.`);
            } else if (!repo.dir || !blockedByUnsaved(repo.dir)) {
              await repo.checkoutBranch!(name);
              notifyInfo(`Created and switched to ${name}.`);
            }
            await load(repo, depth);
          } catch (err) {
            console.error("[CommitGraph] new branch failed:", err);
            const code = (err as { code?: string }).code;
            if (created) {
              notifyError(`Branch ${created} created, but checkout failed.`);
              await load(repo, depth);
            } else if (code === "AlreadyExistsError") notifyError("A branch with this name already exists.");
            else if (code === "InvalidRefNameError") notifyError("Invalid branch name.");
            else notifyError("Could not create the branch.");
          } finally {
            button.disabled = false;
          }
        };
      };

      const rebaseOf = (oid: string): Checkout | null => {
        if (!repo.rebaseOnto || !repo.getAuthor || !repo.hasUncommittedChanges) return null;
        if (current === null || oid === headOid) return null;
        const tip = (refs.get(oid) ?? []).find((name) => branches.includes(name));
        const label = tip ?? oid.slice(0, 7);
        return async (button) => {
          button.disabled = true;
          try {
            if (await repo.hasUncommittedChanges!()) {
              notifyWarning("Commit or stash your changes before rebase.");
              return;
            }
            if (repo.dir && blockedByUnsaved(repo.dir)) return;
            const author = await repo.getAuthor!();
            if (!author) {
              notifyWarning("Configure the author before rebase.");
              return;
            }
            // HEAD ancestral do destino é só um avanço: nada é reescrito.
            // Se o caminho passar do que foi carregado, fica o aviso completo.
            const parents = new Map(rows.map((r) => [r.commit.oid, r.commit.parent ?? []]));
            const seen = new Set<string>();
            const queue = [oid];
            while (queue.length && !seen.has(headOid ?? "")) {
              const next = queue.pop()!;
              if (seen.has(next)) continue;
              seen.add(next);
              queue.push(...(parents.get(next) ?? []));
            }
            const question = seen.has(headOid ?? "")
              ? `Fast-forward ${current} to ${label}?`
              : `Rebase ${current} onto ${label}? This rewrites history; pushed commits will need a force push.`;
            if (!(await askConfirm("Rebase", question))) return;
            // Pasta do terminal: o conflito pode ser resolvido à mão.
            const manual = !!repo.startRebase && !!repo.dir && !!terminalPath(repo.dir);
            const result = manual
              ? await repo.startRebase!(oid, author)
              : await repo.rebaseOnto!(oid, author);
            if (result === "conflicts") {
              const question = "Conflicts found. Resolve them now? Cancel aborts the rebase.";
              if (await askConfirm("Rebase conflict", question)) {
                await load(repo, depth);
              } else {
                await repo.abortMerge!();
                notifyInfo("Rebase aborted.");
              }
              return;
            }
            if (result === "up-to-date") {
              notifyInfo("Already up to date.");
              return;
            }
            notifyInfo(`Rebased ${current} onto ${label}.`);
            await load(repo, depth);
          } catch (err) {
            console.error("[CommitGraph] rebase failed:", err);
            const conflict = (err as { code?: string }).code === "MergeConflictError";
            notifyError(conflict ? "Rebase has conflicts. Your branch was not changed." : ((err as Error).message || "Rebase failed."));
          } finally {
            button.disabled = false;
          }
        };
      };

      const renderItem = (row: GraphRow<CommitInfo>, width: number): HTMLElement => {
        const item = el("div", "");
        const oid = row.commit.oid;
        const labels: RowLabels = {
          branches: refs.get(oid) ?? [],
          tags: tags.get(oid) ?? [],
          current,
          detachedHead: current === null && oid === headOid,
          mark: ahead.has(oid) ? "↑" : behind.has(oid) ? "↓" : null,
          upstream,
          count: pendingCount,
        };
        const line = renderRow(row, width, labels);
        let details: HTMLElement | null = null;
        line.addEventListener("click", () => {
          if (details) {
            details.remove();
            details = null;
          } else {
            // O último span do título é a mensagem (antes vêm as branches).
            const title = line.lastElementChild?.firstElementChild?.lastElementChild;
            const truncated = !!title && title.scrollWidth > title.clientWidth;
            details = renderDetails(row, width, repo, truncated, checkoutOf(oid), mergeOf(oid), cherryPickOf(row.commit), rebaseOf(oid), newBranchOf(oid), revertOf(row.commit), compareOf(oid));
            item.appendChild(details);
          }
        });
        item.appendChild(line);
        return item;
      }

      const count = el("div", "font-size:13px;opacity:0.6;");
      const renderList = () => {
        const filtering = isFiltering(filter);
        const shown = filtering
          ? rows.filter((r) => matchesCommit(r.commit, filter, { refs, tags }))
          : rows;
        // Com filtro, só o ponto: esconder commits quebraria as linhas.
        list.replaceChildren(
          ...shown.map((r) =>
            filtering
              ? renderItem({ ...r, lane: 0, width: 1, segments: [] }, 1)
              : renderItem(r, width),
          ),
        );
        count.textContent = filtering
          ? `${shown.length} of ${rows.length} commits`
          : `${rows.length} commits`;
        if (filtering && shown.length === 0) {
          list.appendChild(
            el("p", "padding:16px;text-align:center;", `No matches in ${rows.length} loaded commits.`),
          );
        }
      };

      const fieldStyle =
        "width:100%;box-sizing:border-box;padding:8px;margin-bottom:6px;border-radius:6px;" +
        "border:1px solid var(--border-color);background:var(--primary-color);color:var(--primary-text-color);";
      const toolbar = el("div", "position:sticky;top:0;z-index:1;padding:8px;background:var(--secondary-color);");
      const search = el("input", fieldStyle) as HTMLInputElement;
      search.type = "search";
      search.placeholder = "Search message, author, hash, branch or tag";
      search.value = filter.query;
      search.addEventListener("input", () => {
        filter.query = search.value;
        renderList();
      });

      const authors = groupContributors(rows.map((r) => ({ commit: r.commit })));
      const select = el("select", fieldStyle) as HTMLSelectElement;
      select.appendChild(new Option("All authors", ""));
      for (const a of authors) {
        if (a.email) select.appendChild(new Option(`${a.name} (${a.commits})`, a.email));
      }
      if (!authors.some((a) => a.email === filter.author)) filter.author = "";
      select.value = filter.author;
      select.addEventListener("change", () => {
        filter.author = select.value;
        renderList();
      });

      // Contagem e ↑↓ à esquerda, ações de rede à direita.
      const status = el("div", "display:flex;flex-wrap:wrap;align-items:center;gap:8px;");
      const texts = el("div", "flex:1;min-width:0;");
      texts.appendChild(count);
      const summary = syncSummary(sync);
      if (summary) texts.appendChild(el("div", "font-size:13px;opacity:0.6;", summary));
      status.appendChild(texts);
      toolbar.append(search, select, status);

      // Fetch, pull, push e publish da branch atual.
      const state = sync?.sync;
      if (current !== null && state && state.kind !== "none" && repo.listRemotes) {
        const bar = el("div", "display:flex;gap:8px;");
        // pushBranch/pullBranch precisam do repositório inteiro.
        const full = repo as GitRepo;
        const addAction = (
          label: string,
          running: string,
          run: (showRunning: () => void) => Promise<string | null>,
        ) => {
          const button = actionButton(label);
          button.addEventListener("click", async () => {
            for (const b of Array.from(bar.querySelectorAll("button"))) b.disabled = true;
            // A rede demora: o próprio botão mostra o que está rodando.
            const showRunning = () => {
              button.textContent = running;
            };
            try {
              const done = await run(showRunning);
              if (done) notifyInfo(done);
            } catch (err) {
              console.error(`[CommitGraph] ${label} failed:`, err);
              notifyError((err as Error).message);
            } finally {
              await load(repo, depth);
            }
          });
          bar.appendChild(button);
        };
        // No push, o texto só muda depois do Ok na confirmação.
        const push = async (done: string, showRunning: () => void) => {
          const confirm = async (question: string) => {
            const ok = await askConfirm("Push", question);
            if (ok) showRunning();
            return ok;
          };
          return (await pushBranch(full, confirm)) ? done : null;
        };

        addAction("Fetch", "Fetching...", async (showRunning) => {
          showRunning();
          await fetchBranch(full);
          return "Fetch completed.";
        });
        if (state.kind === "publish") {
          addAction("Publish", "Publishing...", (show) => push("Branch published.", show));
        } else if (state.kind === "tracking") {
          if (state.behind > 0) {
            addAction(`Pull (${state.behind})`, "Pulling...", async (showRunning) => {
              showRunning();
              const count = await pullBranch(full);
              return count ? `Pulled ${count} commit(s).` : "Already up to date.";
            });
          }
          if (state.ahead > 0) {
            addAction(`Push (${state.ahead})`, "Pushing...", (show) => push("Push completed.", show));
          }
        }
        status.appendChild(bar);
      }
      renderList();

      // A caixa do WIP é reaproveitada: não pisca e guarda o rascunho do commit.
      const wip = previous?.wip ?? el("div", "");
      const wipOpen = !!wip.querySelector('[aria-expanded="true"]');
      // Os arquivos podem ter mudado: o conteúdo lido antes não vale.
      readCache.delete(wip);
      const merging = el("div", "");
      const nodes: HTMLElement[] = [toolbar, merging, wip, list];
      void showMergePanel(repo, merging, () => void load(repo, depth));
      // Sem await: o status de um repo grande demora e não pode segurar o grafo.
      void showWip(repo, wip, wipOpen, () => void load(repo, depth));
      if (hasMore) {
        const more = actionButton("Load more", "display:flex;margin:12px auto;");
        more.addEventListener("click", () => {
          // Repositório grande demora: o botão mostra que está carregando.
          more.disabled = true;
          more.textContent = "Loading...";
          void load(repo, depth + PAGE_SIZE);
        });
        nodes.push(more);
      }
      container.replaceChildren(...nodes);
      shown = { key, depth, wip };
    } catch (err) {
      if (myToken !== token) return;
      console.error("[CommitGraph] failed to load:", err);
      message("Could not load history.");
    }
  }

  return { load };
}