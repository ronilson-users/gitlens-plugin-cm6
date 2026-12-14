// ui/LineHistoryTile.ts testando
//
// Mostra o commit que introduziu a LINHA ATUAL do cursor no editor.
// Não confundir com FileHistoryTile (que mostra os commits que tocaram
// o ARQUIVO inteiro) — aqui o alvo é uma linha específica, e o painel
// reage a mudanças de cursor.
//
// Fonte da posição do cursor: POLLING leve (200ms) em editorManager.editor.
// Não usamos updateListener (extension do CodeMirror 6) porque o Acode
// pode recriar a EditorView em algumas operações (reload de arquivo,
// troca de modo) e a extension injetada sumiria sem aviso. Polling lê
// `state.selection.main.head` em memória — custo desprezível — e
// sobrevive a qualquer re-render do editor.
//
// Debounce (300ms) fica AQUI, não no watcher: o ActiveFileWatcher
// continua emitindo só troca de arquivo (FileHistoryTile depende disso
// e não quer ser bombardeado com cada tecla).
//
// Estratégia do blame em si está em GitRepo.blameLine (Opção A):
// log + readBlob por commit, sem git blame nativo (isomorphic-git não
// tem).
//
// FILENAME: git.log/readBlob exigem filepath RELATIVO à raiz do repo
// (ex.: "src/ui/BranchTile.ts"). Mas editorManager.activeFile.location
// devolve a URI SAF completa do DIRETÓRIO (ex.: "content://...src/ui/").
// toRepoRelativeFilepath() faz a conversão; sem ela, o git.log rejeita
// com InvalidFilepathError.

import { Tile } from "./Tile";
import { GitRepo, type BlameOutcome } from "../core/git/gitRepo";
import { ActiveFileWatcher } from "../core/watchers/ActiveFileWatcher";
import { createLoading } from "./Loading";
import { renderCommitItem, renderCommitEmpty } from "./commitItem";
import pathUtil from "../Fs/path";

const CURSOR_POLL_MS = 200;
const BLAME_DEBOUNCE_MS = 800; // 300 era curto: cada blame = centenas de IPCs via SAF
const DEPTH_INITIAL = 30;
const DEPTH_DEEPER = 100;

export interface LineHistoryTileHandle {
  unsubscribe: () => void;
  reload: () => Promise<void>;
}

interface CursorSnapshot {
  filepath: string | null;
  lineNumber: number | null;
  lineContent: string | null;
}

/**
 * Converte a localização do arquivo ativo (que pode vir como URI SAF
 * completa ou como path absoluto, dependendo da versão do Acode) em um
 * filepath RELATIVO à raiz do repo — que é o formato que git.log /
 * git.readBlob esperam.
 *
 * Regras:
 *   - Se já for relativo (não começa com "/" nem com "content://"),
 *     devolve como está.
 *   - Se for URI content://, converte com pathUtil.uriToPath() primeiro.
 *   - Se começar com repoDir + "/", tira esse prefixo.
 *   - Se nada casar (arquivo fora do repo aberto), devolve null —
 *     e o LineHistoryTile mostra "No active file."
 *
 * `rawLocation` é o diretório do arquivo (sem filename); `filename` é
 * o nome do arquivo em si. Combinamos os dois antes de relativizar
 * pra ter o path completo.
 */

function toRepoRelativeFilepath(
  rawLocation: string | null,
  filename: string | null,
  repoDir: string,
): string | null {
  if (!rawLocation || !filename) return null;

  // Normaliza para pra path abstrato (se for URI SAF, vira /$HOME/...).
  let abs: string;
  if (rawLocation.startsWith("content://") || rawLocation.startsWith("file://")) {
    try {
      abs = pathUtil.uriToPath(rawLocation);
    } catch {
      return null;
    }
  } else {
    abs = rawLocation;
  }

  // Junta com o filename (location é o DIRETÓRIO do arquivo).
  const absWithFile = pathUtil.join(abs, filename);

  // Se não estiver dentro do repo, não dá pra relativizar.
  const prefix = repoDir.endsWith("/") ? repoDir : repoDir + "/";
  if (!absWithFile.startsWith(prefix)) return null;

  const rel = absWithFile.slice(prefix.length);
  if (!rel) return null;

  // Garantia extra: git.log rejeita "/" inicial/final.
  return rel.replace(/^\/+|\/+$/g, "");
}

/**
 * Lê o estado atual do cursor do editor ativo. Retorna null em qualquer
 * campo quando não há editor / não há arquivo / CodeMirror ainda não
 * montou o doc.
 */

function readCursorSnapshot(repoDir: string): CursorSnapshot {
  try {
    const view = editorManager.editor;
    if (!view) return { filepath: null, lineNumber: null, lineContent: null };

    const file = editorManager.activeFile;
    const filepath = toRepoRelativeFilepath(
      file?.location ?? null,
      file?.filename ?? null,
      repoDir,
    );

    const sel = view.state.selection.main;
    const line = view.state.doc.lineAt(sel.head);

    return {
      filepath,
      lineNumber: line.number,
      lineContent: line.text,
    };
  } catch {
    return { filepath: null, lineNumber: null, lineContent: null };
  }
}

function snapshotsEqual(a: CursorSnapshot, b: CursorSnapshot): boolean {
  return (
    a.filepath === b.filepath &&
    a.lineNumber === b.lineNumber &&
    a.lineContent === b.lineContent
  );
}

export function mountLineHistoryTile(
  tile: Tile,
  repo: GitRepo,
  activeFileWatcher: ActiveFileWatcher | null | undefined,
): LineHistoryTileHandle {
  const wrapper = document.createElement("div");
  wrapper.className = "gl-line-history";

  const contextEl = document.createElement("div");
  contextEl.className = "gl-line-history__context";
  contextEl.hidden = true;

  const previewEl = document.createElement("div");
  previewEl.className = "gl-line-history__preview";
  previewEl.hidden = true;

  const listEl = document.createElement("ul");
  listEl.className = "gl-commit-list";

  wrapper.append(contextEl, previewEl, listEl);
  tile.setContent(wrapper);

  // Estado do polling e do debounce
  let lastSnapshot: CursorSnapshot = {
    filepath: null,
    lineNumber: null,
    lineContent: null,
  };
  let pollTimer: ReturnType<typeof setInterval> | null = null;
  let debounceTimer: ReturnType<typeof setTimeout> | null = null;
  let renderToken = 0;
  let currentDepth = DEPTH_INITIAL;

  // Só trabalha enquanto o tile está VISÍVEL (aberto + sidebar aberta).
  // Antes o polling e o blame rodavam o tempo todo — mesmo com o tile
  // fechado — e cada blame são centenas de IPCs via SAF, que entupiam a
  // fila e faziam o status() do ChangesTile estourar timeout.
  // Se o Tile esconder o conteúdo sem display:none (ex.: height:0), troque
  // o IntersectionObserver pelo evento de abrir/fechar do Tile.
  let active = typeof IntersectionObserver === "undefined";
  let observer: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== "undefined") {
    observer = new IntersectionObserver((entries) => {
      const visible = entries[entries.length - 1]?.isIntersecting ?? false;
      if (visible === active) return;
      active = visible;
      if (active) {
        pollCursor(); // acabou de abrir: lê o cursor já
      } else {
        // Fechou: cancela debounce e invalida qualquer blame em voo.
        if (debounceTimer) {
          clearTimeout(debounceTimer);
          debounceTimer = null;
        }
        renderToken++;
      }
    });
    observer.observe(wrapper);
  }

  // -------------------------------------------------------------
  // Polling do cursor (200ms) — só dispara debounce se algo mudou.
  // -------------------------------------------------------------
  function pollCursor(): void {
    if (!active) return;
    const snap = readCursorSnapshot(repo.dir);
    if (snapshotsEqual(snap, lastSnapshot)) return;

    lastSnapshot = snap;
    currentDepth = DEPTH_INITIAL; // nova posição, volta à profundidade inicial
    renderToken++; // o cursor andou: qualquer blame em voo já está obsoleto

    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      void runBlame();
    }, BLAME_DEBOUNCE_MS);
  }


   /**
    * TODO Claude deve olhar
    *
    */
   
  // -------------------------------------------------------------
  // Blame + render
  // -------------------------------------------------------------
  async function runBlame(): Promise<void> {
    const myToken = ++renderToken;
    const snap = lastSnapshot;

    // Sem editor, sem arquivo, ou arquivo fora do repo → estado vazio.
    if (!snap.filepath || snap.lineNumber === null || snap.lineContent === null) {
      renderNoFile();
      return;
    }

    // Cabeçalho de contexto (sempre atualizado antes do loading).
    contextEl.hidden = false;
    contextEl.textContent = `L${snap.lineNumber}`;
    previewEl.hidden = false;
    const preview = snap.lineContent.trim() || "(blank line)";
    previewEl.textContent =
      preview.length > 80 ? preview.slice(0, 77) + "..." : preview;
    previewEl.title = snap.lineContent;

    // Loading.
    listEl.innerHTML = "";
    listEl.appendChild(createLoading("Finding commit..."));

    let commit: BlameOutcome = null;
    try {
      commit = await repo.blameLine(
        snap.filepath,
        snap.lineContent,
        snap.lineNumber,
        currentDepth,
        () => myToken !== renderToken, // cancela cedo, sem gastar IPC à toa
      );
    } catch (err) {
      if (myToken !== renderToken) return;
      console.error("[LineHistoryTile] blameLine failed:", err);
      listEl.innerHTML = "";
      listEl.appendChild(renderCommitEmpty("Unable to find line history."));
      return;
    }

    if (myToken !== renderToken) return; // obsoleto

    listEl.innerHTML = "";
    if (commit === "uncommitted") {
      listEl.appendChild(renderCommitEmpty("Not committed yet."));
      tile.setBadge(null);
      return;
    }
    if (!commit) {
      renderNotFound();
      return;
    }
    listEl.appendChild(renderCommitItem(commit));
    tile.setBadge(null);
  }

  function renderNoFile(): void {
    contextEl.hidden = true;
    previewEl.hidden = true;
    listEl.innerHTML = "";
    listEl.appendChild(renderCommitEmpty("No active file."));
    tile.setBadge(null);
  }

  function renderNotFound(): void {
    listEl.innerHTML = "";
    listEl.appendChild(renderCommitEmpty("No history for this line."));
    tile.setBadge(null);

    // Se ainda não tentamos o depth maior, oferece o botão.
    if (currentDepth < DEPTH_DEEPER) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gl-btn gl-btn--secondary gl-line-history__deeper";
      btn.textContent = `Search deeper (${DEPTH_DEEPER})`;
      btn.addEventListener("click", () => {
        currentDepth = DEPTH_DEEPER;
        void runBlame();
      });
      const li = document.createElement("li");
      li.className = "gl-line-history__actions";
      li.appendChild(btn);
      listEl.appendChild(li);
    }
  }

  // -------------------------------------------------------------
  // Reação a troca de arquivo (via ActiveFileWatcher) — adianta o
  // polling, sem esperar até 200ms. Não substitui o polling (que
  // pega movimento de cursor), só acelera a primeira leitura.
  // -------------------------------------------------------------
  const unsubWatcher = activeFileWatcher?.store.subscribe(() => {
    pollCursor();
  });

  // -------------------------------------------------------------
  // Ciclo de vida
  // -------------------------------------------------------------
  pollTimer = setInterval(pollCursor, CURSOR_POLL_MS);
  pollCursor(); // leitura inicial imediata

  function cleanup(): void {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
    if (debounceTimer) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    renderToken++; // invalida qualquer runBlame em voo
    observer?.disconnect();
    unsubWatcher?.();
  }

  return {
    unsubscribe: cleanup,
    reload: async () => {
      // Chamado pelo onCommit do Sidebar: invalida cache do repo e refaz
      // o blame da linha atual (o HEAD mudou — o culpado pode ter mudado).
      repo.clearBlameCache();
      currentDepth = DEPTH_INITIAL;
      await runBlame();
    },
  };
}