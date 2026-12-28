// ui/ChangesTile.ts
//
// SOBRE O TOKEN DE CANCELAMENTO (renderToken):
//
//   Padrão usado em TODOS os tiles que fazem fetch assíncrono:
//   FileHistoryTile, TagsTile, StashesTile, RemoteTile, CommitsTile,
//   BranchTile — e aqui.
//
//   Cada reload() (ou loadAndRender, renderFor, etc.) incrementa um
//   contador. Quando o await resolve, compara o token capturado no
//   início com o atual. Se mudou:
//     - outro reload() mais novo começou, OU
//     - o tile foi desmontado (unsubscribe incrementa o token)
//   ...a resposta é descartada. Sem render, sem log, sem reload em
//   cascata.
//
//   POR QUE ISSO IMPORTA AQUI MAIS DO QUE EM OUTROS TILES:
//   - status() varre a árvore inteira via SAF (uma IPC por arquivo)
//   - É a chamada mais cara do plugin em repos com node_modules
//   - Bug real observado em log: usuário trocou de pasta, o
//     statusMatrix() do repo antigo continuou rodando 15s, e ao
//     rejeitar (timeout do fileSystem) poluiu o console com erro
//     do repo ANTIGO — confundindo o diagnóstico do bug do .git.
//
//   O QUE O TOKEN **NÃO** FAZ:
//   - Cancelar a IPC nativa do SAF. Impossível: a API do Acode não
//     expõe abort, e o provider Android segue processando do lado
//     dele até responder ou travar.
//   - Liberar a fila de IPCs sequenciais do lado Android. Se a ponte
//     é sequencial, uma IPC presa ainda bloqueia as seguintes até o
//     timeout de 15s do fileSystem() disparar.
//
//   O QUE O TOKEN FAZ:
//   - Impede render em DOM morto (tile desmontado).
//   - Impede log espúrio de erro do repo antigo.
//   - Impede que `pending` dispare um reload em cascata contra um
//     repo que não interessa mais.
//
//   Custo: uma variável e um `if` por reload. Nenhum trade-off.

// Monta os tiles "Changes" (não staged) e "Staged Files" juntos, porque
// os dois vêm da MESMA chamada — repo.status() — e precisam ficar
// sincronizados: staged um arquivo em Changes tem que sumir dali e
// aparecer em Staged Files na mesma hora, sem esperar dois refreshes
// separados divergirem.

import { GitRepo, RawFileStatus } from "../core/git/gitRepo";
import { HeadWatcher } from "../core/watchers/HeadWatcher";
import { Store } from "../core/state/Store";
import { Tile } from "./Tile";
import { createLoading } from "./Loading";
import { notifyGitError } from "./notify";
import { getStatusSymbolAndColor } from "./StatusMap";
import { openFileMenu, closeFileMenu, type FileMenuItem } from "./fileMenu";
import { askConfirm } from "./confirmDialog";
import pathUtil from "../Fs/path";
import { setOpenIntent } from "../core/diffmarks/openIntent";
import { openDiffTab } from "./diffView";
import { ICON_ARROW_DOWN, ICON_COPY, ICON_FILE, ICON_PLUS, ICON_SEARCH, ICON_TRASH } from "./icons";

export interface ChangesTilesHandle {
  unsubscribe: () => void;
  /** Estado atual dos arquivos staged. CommitTile consome pra badge/botão. */
  stagedStore: Store<RawFileStatus[]>;
  /** Há mudanças pendentes? A StatusBar usa pro `*`, sem outro statusMatrix. */
  dirtyStore: Store<boolean>;
  /** Refaz git.status() na árvore inteira e repopula as duas tiles. Chamar após commit. */
  reload: () => Promise<void>;
}

function getFileIconClass(filename: string): string {
  try {
    const helpers = acode.require("helpers");
    return helpers?.getIconForFile?.(filename) || "icon-file";
  } catch {
    return "icon-file";
  }
}

function splitPath(filepath: string): { dir: string; base: string } {
  const i = filepath.lastIndexOf("/");
  return i === -1
    ? { dir: "", base: filepath }
    : { dir: filepath.slice(0, i + 1), base: filepath.slice(i + 1) };
}

/**
 * Clique na linha (fora dos botões de ação) abre o arquivo no editor —
 * mesmo padrão do BranchTile (item inteiro é a ação primária, botões
 * internos são ações secundárias com stopPropagation).
 *
 * Sempre abre a versão do WORKING DIR (não a staged/HEAD) — é o que
 * "abrir o arquivo" significa pro usuário aqui; diff staged-vs-HEAD é
 * uma feature separada, não o que foi pedido.
 */
async function openChangedFile(
  repo: GitRepo,
  row: RawFileStatus,
  mode: "unstaged" | "staged",
): Promise<void> {
  if (row.workdir === 0) {
    // Arquivo staged pra remoção / já apagado do disco — não há o que abrir.
    window.toast?.("File removed from the working directory, nothing to open.", 3000);
    return;
  }

  let uri: string;
  try {
    uri = pathUtil.pathToUri(`${repo.dir}/${row.filepath}`);
  } catch (err) {
    console.error("[ChangesTile] falha ao montar URI:", row.filepath, err);
    notifyGitError(err);
    return;
  }

  // Recado para as marcas de mudança do editor: vindo de "Changes" compara com o
  // index (o que falta dar stage); vindo de "Staged", com o HEAD. Elas também
  // pulam para a primeira mudança ao abrir.
  setOpenIntent(row.filepath, mode === "staged" ? "head" : "index");

  // Já aberto numa aba? Só troca pra ela — não relê nada.
  const existing = editorManager.getFile(uri, "uri");
  if (existing) {
    editorManager.switchFile(existing.id);
    return;
  }

  try {
    const text = await acode.fsOperation(uri).readFile("utf-8");
    const { base } = splitPath(row.filepath);
    acode.newEditorFile(base, { uri, text, render: true });
  } catch (err) {
    console.error("[ChangesTile] falha ao abrir arquivo:", row.filepath, err);
    notifyGitError(err);
  }
}

export function mountChangesTiles(
  changesTile: Tile,
  stagedTile: Tile,
  repo: GitRepo,
  headWatcher?: HeadWatcher | null,
): ChangesTilesHandle {
  const stagedStore = new Store<RawFileStatus[]>([]);
  const dirtyStore = new Store<boolean>(false);

  let cache: RawFileStatus[] = [];

  // ---- Token de cancelamento ----------------------------------------
  //
  // Cada reload() incrementa o token. Resposta que volta com token
  // velho é descartada silenciosamente — sem render, sem log, sem
  // disparar o reload pendente.
  //
  // Isso resolve um bug real observado em produção (log de 15s):
  // o usuário trocava de pasta enquanto um statusMatrix() do repo
  // antigo ainda estava em voo, varrendo node_modules. O teardown
  // limpava o DOM mas o await continuava vivo; quando a IPC finalmente
  // rejeitava (timeout do fileSystem), o console.error disparava com
  // o path do repo ANTIGO, poluindo o log e confundindo o diagnóstico.
  //
  // O token NÃO cancela a IPC nativa (impossível: SAF não expõe abort).
  // Só garante que o resultado obsoleto morre aqui, sem propagar efeito.
  let renderToken = 0;

  
  // ---- DOM persistente das duas seções --------------------------------
  const sections = {
    unstaged: buildSection("unstaged", "No changes in the working directory."),
    staged: buildSection("staged", "No staged files."),
  };

  function buildSection(mode: "unstaged" | "staged", emptyMessage: string) {
    const wrapper = document.createElement("div");
    wrapper.className = "gl-changes";

    const emptyEl = document.createElement("p");
    emptyEl.className = "gl-message";
    emptyEl.textContent = emptyMessage;
    emptyEl.hidden = true;
    emptyEl.style.display = "none";

    const listEl = document.createElement("ul");
    listEl.className = "gl-changes-list";
    listEl.hidden = true;
    listEl.style.display = "none";

    wrapper.append(emptyEl, listEl);

    return {
      wrapper,
      listEl,
      emptyEl,
      items: new Map<string, HTMLLIElement>(),
    };
  }

  function updateSectionVisibility(mode: "unstaged" | "staged"): void {
    const s = sections[mode];
    const tile = mode === "unstaged" ? changesTile : stagedTile;
    const count = s.items.size;
    // Não basta setar `.hidden` — se `.gl-message`/`.gl-changes-list`
    // tiverem uma regra de `display` na classe, ela vence a UA stylesheet
    // do atributo `[hidden]` e o elemento continua visível mesmo
    // "escondido". Força o `style.display` também, que sempre ganha de
    // qualquer CSS de classe.
    s.listEl.hidden = count === 0;
    s.listEl.style.display = count === 0 ? "none" : "";
    s.emptyEl.hidden = count !== 0;
    s.emptyEl.style.display = count !== 0 ? "none" : "";
    tile.setMenu(
      count === 0
        ? null
        : () => [
            mode === "unstaged"
              ? { label: "Stage all", icon: ICON_PLUS, run: () => void moveAll("unstaged") }
              : { label: "Unstage all", icon: ICON_ARROW_DOWN, run: () => void moveAll("staged") },
          ],
    );
    tile.setBadge(count ? String(count) : null);
  }

  /** Insere/atualiza/remove a <li> de UM arquivo numa seção, sem tocar nas outras. */
  function patchSection(mode: "unstaged" | "staged", row: RawFileStatus | null): void {
    if (!row) return;
    const s = sections[mode];
    const existing = s.items.get(row.filepath);
    const belongs = mode === "unstaged" ? row.unstaged : row.staged;

    if (existing) {
      existing.remove();
      s.items.delete(row.filepath);
    }
    if (belongs) {
      const li = renderItem(row, mode);
      s.items.set(row.filepath, li);
      s.listEl.appendChild(li);
    }
    updateSectionVisibility(mode);
  }

  function removeFromSection(mode: "unstaged" | "staged", filepath: string): void {
    const s = sections[mode];
    const existing = s.items.get(filepath);
    if (!existing) return;
    existing.remove();
    s.items.delete(filepath);
    updateSectionVisibility(mode);
  }

  function renderFull(rows: RawFileStatus[]): void {
    cache = rows;

    for (const mode of ["unstaged", "staged"] as const) {
      const s = sections[mode];
      s.listEl.innerHTML = "";
      s.items.clear();
      for (const row of rows) {
        const belongs = mode === "unstaged" ? row.unstaged : row.staged;
        if (!belongs) continue;
        const li = renderItem(row, mode);
        s.items.set(row.filepath, li);
        s.listEl.appendChild(li);
      }
      updateSectionVisibility(mode);
    }

    changesTile.setContent(sections.unstaged.wrapper);
    stagedTile.setContent(sections.staged.wrapper);
    stagedStore.set(cache.filter((r) => r.staged));
    dirtyStore.set(cache.length > 0);
  }

  /** Aplica o resultado de statusOne() no cache + nas duas seções, cirurgicamente. */
  function applyOne(filepath: string, newRow: RawFileStatus | null): void {
    const idx = cache.findIndex((r) => r.filepath === filepath);
    if (newRow) {
      if (idx === -1) cache.push(newRow);
      else cache[idx] = newRow;
    } else if (idx !== -1) {
      cache.splice(idx, 1);
    }

    if (newRow) {
      patchSection("unstaged", newRow);
      patchSection("staged", newRow);
    } else {
      removeFromSection("unstaged", filepath);
      removeFromSection("staged", filepath);
    }

    stagedStore.set(cache.filter((r) => r.staged));
    dirtyStore.set(cache.length > 0);
    // add/reset do próprio plugin já está na tela: não recarrega tudo.
    void headWatcher?.resyncIndex();
  }

  // Evita duas chamadas de reload() rodando git.statusMatrix() ao mesmo
  // tempo no mesmo repo. Isso acontece de verdade no mount: o `reload()`
  // logo abaixo dispara um status() e, quase simultaneamente, o primeiro
  // tick() do HeadWatcher (já iniciado antes, em Sidebar.renderReady)
  // resolve e muda o store de null pro valor real — o que dispara o
  // subscribe logo abaixo e chama reload() de novo. Duas leituras
  // concorrentes via SAF/window.fs podem travar uma a outra e deixar a
  // tile presa em "Carregando mudanças..." pra sempre. Com o guard, uma
  // reload em andamento só marca "pending" e roda de novo (uma vez) ao
  // terminar, em vez de rodar em paralelo.
  let inFlight = false;
  let pending = false;
  let hasList = false; // já existe uma lista na tela pra manter

  // Esmaece a lista antiga enquanto o status novo não chega.
  const setRefreshing = (on: boolean): void => {
    for (const s of [sections.unstaged, sections.staged]) {
      s.wrapper.style.opacity = on ? "0.5" : "";
    }
  };

  const reload = async (): Promise<void> => {
    if (inFlight) {
      pending = true;
      return;
    }
    inFlight = true;
    const myToken = ++renderToken;

    if (hasList) {
      setRefreshing(true);
    } else {
      changesTile.setContent(createLoading("Loading changes..."));
      stagedTile.setContent(createLoading("Loading staged..."));
    }

    try {
      const rows = await repo.status();
      // Descarta se outro reload() começou OU se o tile foi desmontado.
      if (myToken !== renderToken) return;
      renderFull(rows);
      hasList = true;
      // status() pode reescrever o index; isso não é mudança nova.
      await headWatcher?.resyncIndex();
    } catch (err) {
      // Erro de reload obsoleto: ignora. Sem isso, o timeout de 15s
      // do fileSystem() polui o console com erro do repo antigo.
      if (myToken !== renderToken) return;
      console.error("[ChangesTile] failed to load status:", err);
      hasList = false;
      const retry = () => void reload();
      changesTile.setContent(renderError(err, retry));
      stagedTile.setContent(renderError(err, retry));
      changesTile.setBadge(null);
      stagedTile.setBadge(null);
      changesTile.setMenu(null);
      stagedTile.setMenu(null);
      stagedStore.set([]);
    } finally {
      inFlight = false;
      setRefreshing(false);
      if (pending) {
        pending = false;
        void reload();
      }
    }
  };

  /**
 * Atualização cirúrgica de UM arquivo — não mostra loading, não mexe
 * em nenhuma outra linha. Erros aqui não substituem a tile inteira por
 * uma tela de erro (seria pior que a linha só ficar com dado velho até
 * o próximo reload); só loga e notifica.
 *
 * Guarda defensiva: captura o token atual (NÃO incrementa — reloadOne
 * de arquivos diferentes são independentes e devem ambos aplicar) e
 * descarta a resposta se um reload() cheio ou um unsubscribe()
 * invalidou o token no meio.
 */
const reloadOne = async (filepath: string): Promise<void> => {
  const myToken = renderToken; // reloadOne é cirúrgico e curto — não tem o mesmo problema de
    // vazamento (não roda statusMatrix da árvore inteira). Mas ainda
    // pode chegar depois de um unmount. Guarda defensiva.
   
    try {
      const row = await repo.statusOne(filepath);
      if (myToken !== renderToken) return; // tile desmontado ou remontado
      applyOne(filepath, row);
    } catch (err) {
      if (myToken !== renderToken) return;
      console.error("[ChangesTile] failed to update status of", filepath, err);
      notifyGitError(err);
    }
  };

  void reload();

  const unsubscribers: Array<() => void> = [];
 
  if (headWatcher) {
    // Reaproveita o HeadWatcher que o BranchTile já usa: depois de um
    // checkout o conteúdo do working dir muda inteiro, então faz sentido
    // recarregar Changes/Staged no mesmo gatilho, sem precisar de um
    // watcher próprio pra árvore inteira (caro demais via SAF).
    unsubscribers.push(
      headWatcher.store.subscribe(() => {
        void reload();
      }),
    );
  }

  // "save-file" cobre o caso que HeadWatcher e onCommit NÃO cobrem:
  // usuário edita um arquivo já rastreado direto no editor (fora do
  // painel Git) e salva. Sem isso, Changes/Staged só refletem a edição
  // depois de um checkout, um commit, ou um refresh manual — o "M" não
  // aparece sozinho. Agora vira reloadOne() daquele arquivo específico,
  // não um reload() cheio — editar um arquivo não deveria redesenhar a
  // lista inteira.
  
  let saveDebounce: ReturnType<typeof setTimeout> | null = null;
  let saveDebouncePath: string | null = null;
  const onSaveFile = (file?: { uri?: string }) => {
    if (!file?.uri) return; // sem uri não dá pra saber QUAL arquivo mudou

    let relativePath: string;
    try {
      const absolutePath = pathUtil.uriToPath(file.uri);
      const normalizedRepoDir = repo.dir.endsWith("/") ? repo.dir : `${repo.dir}/`;
      if (!absolutePath.startsWith(normalizedRepoDir)) return; // fora do repo atual
      relativePath = absolutePath.slice(normalizedRepoDir.length);
    } catch {
      return; // uri não conversível: sem o path não dá pra fazer reloadOne
    }

    // Debounce por arquivo: se o usuário está digitando com autosave
    // rápido, só a última chamada pra cada path importa.
    if (saveDebounce && saveDebouncePath === relativePath) {
      clearTimeout(saveDebounce);
    }
    saveDebouncePath = relativePath;
    // 400ms era curto demais: em alguns casos o "save-file" dispara antes
    // da escrita no SAF (window.fs, IPC por arquivo) realmente terminar,
    // e o statusMatrix() lê o conteúdo velho. 900ms dá mais folga sem
    // deixar a UI perceptivelmente lenta.
    saveDebounce = setTimeout(() => void reloadOne(relativePath), 900);
  };
 
  // `editorManager.on(...)` direto aqui já derrubou o app inteiro uma vez
  // ("Acode failed to start... editorManager is not defined") — nesse
  // ponto do boot (mount dos tiles do Sidebar) o global aparentemente
  // pode ainda não existir. Em vez de depender da ordem de mount ficar
  // certa pra sempre, protege aqui: se falhar, tenta de novo no próximo
  // tick em vez de propagar a exceção pra cima e travar o boot do
  // plugin (e do app) inteiro.
  const wireSaveListener = (): void => {
    try {
      editorManager.on("save-file", onSaveFile);
      unsubscribers.push(() => editorManager.off("save-file", onSaveFile));
    } catch (err) {
      console.error(
        "[ChangesTile] editorManager indisponível ao montar 'save-file', tentando de novo:",
        err,
      );
      setTimeout(wireSaveListener, 0);
    }
  };
  wireSaveListener();

  const unsubscribe = () => {
    if (saveDebounce) clearTimeout(saveDebounce);
    closeFileMenu();
    pending = false;
    // Invalida qualquer reload() em voo — o `myToken !== renderToken`
    // no try/catch acima vira true e a resposta obsoleta morre lá,
    // sem render, sem log, sem reload em cascata.
    renderToken++;
    // Libera o guard. Sem isso, se este tile for remontado com o mesmo
    // objeto (improvável mas possível), o primeiro reload() cairia no
    // `if (inFlight) { pending = true; return; }` e ficaria preso até
    // a IPC antiga terminar (que pode ser 15s).
    inFlight = false;
    for (const fn of unsubscribers) fn();
  };

  // ============================================================
  // Renderização de item + ações — operam sobre o DOM persistente
  // via reloadOne()/applyOne(), nunca via reload() cheio.
  // ============================================================

  function renderItem(row: RawFileStatus, mode: "unstaged" | "staged"): HTMLLIElement {
    const { symbol, color, desc } = getStatusSymbolAndColor(row.key);
    const { dir, base } = splitPath(row.filepath);

    const item = document.createElement("li");
    item.className = "gl-changes-item";
    item.setAttribute("role", "button");
    item.tabIndex = 0;

    const openThis = () => void openChangedFile(repo, row, mode);
    item.addEventListener("click", openThis);
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openThis();
      }
    });

    const fileIconEl = document.createElement("span");
    fileIconEl.className = `file-icon gl-changes-item__file-icon ${getFileIconClass(base)}`;
    fileIconEl.setAttribute("aria-hidden", "true");
    item.appendChild(fileIconEl);

    const statusEl = document.createElement("span");
    statusEl.className = "gl-changes-item__status";
    statusEl.style.color = color;
    statusEl.textContent = symbol;
    statusEl.title = desc;
    statusEl.setAttribute("aria-hidden", "true");
    item.appendChild(statusEl);

    // Nome do arquivo em destaque numa linha, caminho embaixo (menor,
    // truncado se precisar) — assim é sempre o path que perde espaço
    // quando fica grande, nunca o nome do arquivo.
    const pathEl = document.createElement("span");
    pathEl.className = "gl-changes-item__path gl-changes-item__path--stacked";
    pathEl.title = row.filepath;

    const baseEl = document.createElement("span");
    baseEl.className = "gl-changes-item__base";
    baseEl.textContent = base;
    pathEl.appendChild(baseEl);

    if (dir) {
      const dirEl = document.createElement("span");
      dirEl.className = "gl-changes-item__dir";
      dirEl.textContent = dir.replace(/\/$/, "");
      pathEl.appendChild(dirEl);
    }

    item.appendChild(pathEl);

    const actions = document.createElement("span");
    actions.className = "gl-changes-item__actions";

    const menuBtn: HTMLButtonElement = makeActionButton(
      "⋮",
      "More actions",
      "gl-changes-item__action--menu",
      () => openFileMenu(menuBtn, menuItems(row, mode, item)),
    );
    actions.appendChild(menuBtn);

    item.appendChild(actions);
    return item;
  }

  function menuItems(
    row: RawFileStatus,
    mode: "unstaged" | "staged",
    item: HTMLElement,
  ): FileMenuItem[] {
    const open = { label: "Open", icon: ICON_FILE, run: () => void openChangedFile(repo, row, mode) };
    const diff = {
      label: "Show diff",
      icon: ICON_SEARCH,
      run: () => void openDiffTab(row.filepath, () => repo.workingVersions(row.filepath)),
    };
    const copy = { label: "Copy path", icon: ICON_COPY, run: () => void copyPath(row.filepath) };
    if (mode === "staged") {
      const undo = { label: "Unstage", icon: ICON_ARROW_DOWN, run: () => void unstage(row, item) };
      return [open, diff, undo, copy];
    }
    return [
      open,
      diff,
      { label: "Stage", icon: ICON_PLUS, run: () => void stage(row, item) },
      copy,
      // Por último: apaga o trabalho (discard() pede confirmação).
      { label: "Discard changes", icon: ICON_TRASH, run: () => void discard(row, item) },
    ];
  }

  async function copyPath(filepath: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(filepath);
      window.toast?.("Path copied.", 2000);
    } catch {
      window.toast?.("Could not copy the path.", 3000);
    }
  }

  function makeActionButton(
    content: string,
    label: string,
    extraClass: string,
    onClick: () => void,
  ): HTMLButtonElement {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `gl-changes-item__action ${extraClass}`;
    btn.textContent = content;
    btn.style.color = "var(--text-primary)";
    btn.style.marginRight = "-8px";
    btn.setAttribute("aria-label", label);
    btn.title = label;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      onClick();
    });
    return btn;
  }

  async function stage(row: RawFileStatus, itemEl: HTMLElement): Promise<void> {
    itemEl.classList.add("gl-changes-item--busy");
    try {
      if (row.workdir === 0) await repo.remove(row.filepath);
      else await repo.add(row.filepath);
      await reloadOne(row.filepath);
    } catch (err) {
      itemEl.classList.remove("gl-changes-item--busy");
      notifyGitError(err);
    }
  }

  async function unstage(row: RawFileStatus, itemEl: HTMLElement): Promise<void> {
    itemEl.classList.add("gl-changes-item--busy");
    try {
      await repo.unstage(row.filepath);
      await reloadOne(row.filepath);
    } catch (err) {
      itemEl.classList.remove("gl-changes-item--busy");
      notifyGitError(err);
    }
  }

  async function discard(row: RawFileStatus, itemEl: HTMLElement): Promise<void> {
    const ok = await askConfirm(
      "Discard changes",
      `Discard changes in "${row.filepath}"? This cannot be undone.`,
    );
    if (!ok) return;

    itemEl.classList.add("gl-changes-item--busy");
    try {
      await repo.discardChanges(row.filepath, row.head === 0);
      await reloadOne(row.filepath);
    } catch (err) {
      itemEl.classList.remove("gl-changes-item--busy");
      notifyGitError(err);
    }
  }

  // Afeta N arquivos de uma vez — fica no caminho cheio, não em reloadOne
  // por arquivo (N chamadas custariam mais que um status() no final).
  let moving = false;
  async function moveAll(from: "unstaged" | "staged"): Promise<void> {
    if (moving) return;
    moving = true;
    setRefreshing(true);
    try {
      for (const row of cache.filter((r) => r[from])) {
        if (from === "staged") await repo.unstage(row.filepath);
        else if (row.workdir === 0) await repo.remove(row.filepath);
        else await repo.add(row.filepath);
      }
    } catch (err) {
      notifyGitError(err);
    } finally {
      moving = false;
      // Mesmo com erro, parte dos arquivos pode ter mudado.
      await reload();
    }
  }

  return { unsubscribe, stagedStore, dirtyStore, reload };
}

function renderError(err: unknown, onRetry: () => void): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.className = "gl-changes-error";

  const message = document.createElement("p");
  message.className = "gl-message gl-message--error";
  const text = err instanceof Error ? err.message : String(err);
  message.textContent = `⚠️ Error: ${text}`;
  wrapper.appendChild(message);

  const retryBtn = document.createElement("button");
  retryBtn.type = "button";
  retryBtn.className = "gl-btn gl-btn--secondary";
  retryBtn.textContent = "Try again";
  retryBtn.addEventListener("click", onRetry);
  wrapper.appendChild(retryBtn);

  return wrapper;
}
