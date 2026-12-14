// ui/CommitGraph/commitGraphView.ts
//
// Tela do commit graph: junta o log() de todas as branches locais,
// calcula o layout (graphLayout.ts) e desenha uma linha por commit.

import type { ChangedFile, CommitInfo, GitRepo } from "../../core/git/gitRepo";
import { collapseContext, diffLines } from "./diff";
import { layoutGraph, sortCommits, type GraphRow } from "./graphLayout";

export type GraphSource = Pick<GitRepo, "listBranches" | "log" | "changedFiles" | "fileVersions">;

const PAGE_SIZE = 50;
const ROW_H = 44;
const LANE_W = 14;
const COLORS = ["#4a9eff", "#f06c8a", "#3ccb7f", "#e2b93d", "#b07cff", "#ff8c42"];
const SVG_NS = "http://www.w3.org/2000/svg";

const colorOf = (i: number): string => COLORS[i % COLORS.length];

export async function loadGraph(repo: GraphSource, depth: number) {
  const branches = await repo.listBranches();
  // "HEAD" cobre o caso de detached HEAD.
  const names = ["HEAD", ...branches];
  const logs = await Promise.all(
    names.map((ref) => repo.log({ ref, depth }).catch(() => [] as CommitInfo[])),
  );

  // O primeiro commit do log de cada branch é a ponta dela.
  const refs = new Map<string, string[]>();
  names.forEach((name, i) => {
    const tip = logs[i][0];
    if (i === 0 || !tip) return;
    refs.set(tip.oid, [...(refs.get(tip.oid) ?? []), name]);
  });

  return {
    rows: layoutGraph(sortCommits(logs.flat())),
    refs,
    hasMore: logs.some((l) => l.length === depth),
  };
}

function el(tagName: string, style: string, text?: string): HTMLElement {
  const node = document.createElement(tagName);
  node.style.cssText = style;
  if (text !== undefined) node.textContent = text;
  return node;
}

function drawGraph(row: GraphRow<CommitInfo>, width: number): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("width", String(width * LANE_W));
  svg.setAttribute("height", String(ROW_H));
  svg.style.flexShrink = "0";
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

function renderRow(row: GraphRow<CommitInfo>, width: number, refs: string[]): HTMLElement {
  const { commit } = row;
  const line = el("div", `display:flex;align-items:center;gap:6px;height:${ROW_H}px;padding:0 8px;`);
  line.appendChild(drawGraph(row, width));

  const info = el("div", "flex:1;min-width:0;");
  const title = el("div", "display:flex;gap:4px;align-items:center;white-space:nowrap;font-size:13px;");
  for (const name of refs) {
    title.appendChild(
      el("span", `border:1px solid ${colorOf(row.color)};border-radius:8px;padding:0 6px;font-size:10px;`, name),
    );
  }
  title.appendChild(el("span", "overflow:hidden;text-overflow:ellipsis;", commit.message.split("\n")[0]));

  const date = new Date(commit.author.timestamp * 1000).toLocaleDateString();
  const meta = el(
    "div",
    "font-size:11px;opacity:0.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",
    `${commit.oid.slice(0, 7)} · ${commit.author.name} · ${date}`,
  );

  info.append(title, meta);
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

async function renderDiff(repo: GraphSource, oid: string, path: string, box: HTMLElement): Promise<void> {
  box.textContent = "Carregando diff...";
  try {
    const { before, after } = await repo.fileVersions(oid, path);
    const blobs = [before, after].filter((b) => b !== null);

    if (blobs.some((b) => b.length > MAX_DIFF_BYTES)) {
      box.textContent = "Arquivo grande demais para mostrar o diff.";
      return;
    }
    if (blobs.some((b) => b.includes(0))) {
      box.textContent = "Arquivo binário.";
      return;
    }

    const decode = (b: Uint8Array | null) => (b ? new TextDecoder().decode(b) : "");
    const lines = diffLines(decode(before), decode(after));
    if (!lines) {
      box.textContent = "Mudança grande demais para mostrar o diff.";
      return;
    }
    if (!lines.some((l) => l.type !== " ")) {
      box.textContent = "Sem mudanças no texto.";
      return;
    }

    const shown = collapseContext(lines);
    box.replaceChildren();
    for (const line of shown.slice(0, MAX_DIFF_LINES)) {
      const prefix = line.type === "gap" ? "" : `${line.type} `;
      box.appendChild(el("div", DIFF_STYLE[line.type], prefix + line.text));
    }
    if (shown.length > MAX_DIFF_LINES) {
      box.appendChild(el("div", "opacity:0.6;", `Diff cortado em ${MAX_DIFF_LINES} linhas.`));
    }
  } catch (err) {
    console.error("[CommitGraph] falha no diff:", err);
    box.textContent = "Não foi possível carregar o diff.";
  }
}

/** Um arquivo da lista; tocar no nome abre e fecha o diff. */
function renderFile(repo: GraphSource, oid: string, file: ChangedFile): HTMLElement {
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

/** Painel aberto abaixo do commit, mantendo as linhas do graph à esquerda. */
function renderDetails(
  row: GraphRow<CommitInfo>,
  width: number,
  repo: GraphSource,
  titleTruncated: boolean,
): HTMLElement {
  const { commit } = row;
  const panel = el("div", "display:flex;gap:6px;padding:0 8px;");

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
  box.append(
    el("div", "opacity:0.6;", `${commit.author.name} <${commit.author.email}>`),
    el("div", "opacity:0.6;", date),
    el("div", "opacity:0.6;", commit.oid),
  );

  const files = el("div", "margin-top:8px;", "Carregando arquivos...");
  box.appendChild(files);
  repo.changedFiles(commit.oid).then(
    (list) => {
      const merge = (commit.parent?.length ?? 0) > 1 ? " (em relação ao 1º pai)" : "";
      files.replaceChildren(el("div", "font-weight:bold;", `${list.length} arquivo(s) alterado(s)${merge}`));
      for (const file of list.slice(0, FILES_SHOWN)) {
        files.appendChild(renderFile(repo, commit.oid, file));
      }
      if (list.length > FILES_SHOWN) {
        const all = el("button", "display:block;margin:8px 0;padding:6px 12px;", `Ver todos (${list.length})`);
        all.addEventListener("click", () => {
          all.remove();
          for (const file of list.slice(FILES_SHOWN)) {
            files.appendChild(renderFile(repo, commit.oid, file));
          }
        });
        files.appendChild(all);
      }
    },
    (err) => {
      console.error("[CommitGraph] falha ao listar arquivos:", err);
      files.textContent = "Não foi possível listar os arquivos.";
    },
  );

  panel.append(rails, box);
  return panel;
}

export function createCommitGraphView(container: HTMLElement) {
  let token = 0;

  async function load(repo: GraphSource | null, depth = PAGE_SIZE): Promise<void> {
    const myToken = ++token;
    const message = (text: string) =>
      container.replaceChildren(el("p", "padding:16px;text-align:center;", text));

    if (!repo) {
      message("Nenhum repositório ativo. Abra a aba Git Lens e tente de novo.");
      return;
    }
    // No "carregar mais", mantém a lista atual na tela.
    if (depth === PAGE_SIZE) message("Carregando histórico...");

    try {
      const { rows, refs, hasMore } = await loadGraph(repo, depth);
      if (myToken !== token) return; // resposta antiga
      if (rows.length === 0) {
        message("Nenhum commit ainda.");
        return;
      }

      const width = Math.max(...rows.map((r) => r.width));
      const list = document.createDocumentFragment();
      for (const row of rows) {
        const item = el("div", "");
        const line = renderRow(row, width, refs.get(row.commit.oid) ?? []);
        let details: HTMLElement | null = null;
        line.addEventListener("click", () => {
          if (details) {
            details.remove();
            details = null;
          } else {
            // O último span do título é a mensagem (antes vêm as branches).
            const title = line.lastElementChild?.firstElementChild?.lastElementChild;
            const truncated = !!title && title.scrollWidth > title.clientWidth;
            details = renderDetails(row, width, repo, truncated);
            item.appendChild(details);
          }
        });
        item.appendChild(line);
        list.appendChild(item);
      }

      if (hasMore) {
        const more = el("button", "display:block;margin:12px auto;padding:8px 16px;", "Carregar mais");
        more.addEventListener("click", () => void load(repo, depth + PAGE_SIZE));
        list.appendChild(more);
      }
      container.replaceChildren(list);
    } catch (err) {
      if (myToken !== token) return;
      console.error("[CommitGraph] falha ao carregar:", err);
      message("Não foi possível carregar o histórico.");
    }
  }

  return { load };
}
