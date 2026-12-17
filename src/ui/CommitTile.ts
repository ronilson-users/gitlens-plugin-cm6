// ui/CommitTile.ts
//
// Campo de mensagem + botão de commit. Consome o stagedStore do
// ChangesTile (pra saber quantos arquivos estão prontos) e o
// isConfigured do AuthorTile (pra não deixar commitar sem autor —
// git.commit falharia com erro técnico). Não recarrega status nem
// log sozinho: isso é responsabilidade do Sidebar, via onCommit.

import { Tile } from "./Tile";
import { GitRepo, type RawFileStatus } from "../core/git/gitRepo";
import { Store } from "../core/state/Store";
import { notifySuccess, notifyGitError, notifyWarning } from "./notify";
import { ICON_COMMIT } from "./icons";





export interface CommitTileHandle {
  unsubscribe: () => void;
  /**
   * Registra um callback disparado após commit bem-sucedido. Retorna
   * a função pra desregistrar — necessário porque o Sidebar remonta
   * este tile quando o dir muda, e callbacks antigos segurando
   * referências a handles mortos (changesHandle, commitsHandle) dariam
   * erro ou reload espúrio.
   */
  onCommit: (fn: () => void) => () => void;
}

export function mountCommitTile(
  tile: Tile,
  repo: GitRepo,
  stagedStore: Store<RawFileStatus[]>,
  isAuthorConfigured: () => boolean,
): CommitTileHandle {
  const form = document.createElement("div");
  form.className = "gl-commit-form";

  const textarea = document.createElement("textarea");
  textarea.className = "gl-commit-message";
  textarea.placeholder = "Menssage do commit...";
  textarea.rows = 3;
  textarea.setAttribute("aria-label", "Mensagem do commit");

  const commitBtn = document.createElement("button");
  commitBtn.type = "button";
  commitBtn.className = "gl-btn";

  form.append(textarea, commitBtn);
  tile.setContent(form);

  let busy = false;
  let stagedCount = stagedStore.get().length;
  const commitListeners = new Set<() => void>();

  function refreshButton(): void {
    const hasMessage = textarea.value.trim().length > 0;
    const canCommit = !busy && stagedCount > 0 && hasMessage;

    commitBtn.disabled = !canCommit;
    commitBtn.textContent =
      stagedCount === 0 ? "Nada staged" : `Commit (${stagedCount})`;

    tile.setBadge(stagedCount > 0 ? String(stagedCount) : null);
  }

  async function commit(): Promise<void> {
    if (busy) return;

    const message = textarea.value.trim();
    if (!message) {
      notifyWarning("Escreva uma mensagem de commit.");
      return;
    }
    if (stagedCount === 0) {
      notifyWarning("Nenhum arquivo staged.");
      return;
    }
    if (!isAuthorConfigured()) {
      notifyWarning(
        "Configure o autor (nome + email) antes de commitar.",
      );
      return;
    }

    // Segunda checagem: entre abrir o plugin e agora, o author pode ter
    // sido apagado externamente. getAuthor() é barato; chamar de novo
    // evita commit "fantasma" que só falharia dentro do isomorphic-git.
    const author = await repo.getAuthor();
    if (!author) {
      notifyWarning(
        "Configure o autor (nome + email) antes de commitar.",
      );
      return;
    }

    busy = true;
    refreshButton();
    try {
      await repo.commit(message, author);
      textarea.value = "";
      notifySuccess("Commit criado.");
      for (const fn of commitListeners) fn();
    } catch (err) {
      notifyGitError(err);
    } finally {
      busy = false;
      refreshButton();
    }
  }

  textarea.addEventListener("input", refreshButton);
  textarea.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      void commit();
    }
  });
  commitBtn.addEventListener("click", () => void commit());

  const unsubscribeStore = stagedStore.subscribe((files) => {
    stagedCount = files.length;
    refreshButton();
  });

  refreshButton();

return {
  unsubscribe: unsubscribeStore,
  onCommit: (fn) => {
    commitListeners.add(fn);
    return () => {
      commitListeners.delete(fn);
    };
  },
};
}