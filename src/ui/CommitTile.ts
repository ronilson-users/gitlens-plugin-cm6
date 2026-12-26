// ui/CommitTile.ts
//
// Campo de mensagem + botão de commit com menu (Amend, Push, Sync).
// Consome o stagedStore do ChangesTile (pra saber quantos arquivos
// estão prontos) e o isConfigured do AuthorTile (pra não deixar
// commitar sem autor). Não recarrega status nem log sozinho: isso é
// responsabilidade do Sidebar, via onCommit.

import { Tile } from "./Tile";
import { GitRepo, type RawFileStatus } from "../core/git/gitRepo";
import { pushBranch } from "../core/git/pushBranch";
import { fetchBranch } from "../core/git/fetchBranch";
import { Store } from "../core/state/Store";
import { notifySuccess, notifyError, notifyGitError, notifyWarning } from "./notify";
import { askConfirm } from "./confirmDialog";

type CommitAction = "commit" | "amend" | "push" | "sync";

const ACTIONS: Array<[CommitAction, string]> = [
  ["commit", "Commit"],
  ["amend", "Commit (Amend)"],
  ["push", "Commit & Push"],
  ["sync", "Commit & Sync"],
];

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
  onSynced?: () => void,
): CommitTileHandle {
  const form = document.createElement("div");
  form.className = "gl-commit-form";

  const textarea = document.createElement("textarea");
  textarea.className = "gl-commit-message";
  textarea.placeholder = "Commit message...";
  textarea.rows = 3;
  textarea.setAttribute("aria-label", "Commit message");

  const split = document.createElement("div");
  split.className = "gl-commit-split";

  const commitBtn = document.createElement("button");
  commitBtn.type = "button";
  commitBtn.className = "gl-btn gl-btn--primary gl-commit-split__main";

  const moreBtn = document.createElement("button");
  moreBtn.type = "button";
  moreBtn.className = "gl-btn gl-btn--primary gl-commit-split__more";
  moreBtn.textContent = "▾";
  moreBtn.setAttribute("aria-label", "More commit actions");
  moreBtn.setAttribute("aria-haspopup", "menu");

  split.append(commitBtn, moreBtn);

  const menu = document.createElement("div");
  menu.className = "gl-commit-menu";
  menu.setAttribute("role", "menu");

  const items = new Map<CommitAction, HTMLButtonElement>();
  for (const [action, label] of ACTIONS) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "gl-commit-menu__item";
    item.setAttribute("role", "menuitem");
    item.textContent = label;
    item.addEventListener("click", () => {
      setMenu(false);
      void run(action);
    });
    items.set(action, item);
    menu.appendChild(item);
  }

  form.append(textarea, split, menu);
  tile.setContent(form);

  let busy = false;
  let stagedCount = stagedStore.get().length;
  const commitListeners = new Set<() => void>();

  // Toque fora do menu fecha.
  function onOutside(e: Event): void {
    const target = e.target as Node;
    if (!menu.contains(target) && !moreBtn.contains(target)) setMenu(false);
  }

  function setMenu(open: boolean): void {
    menu.hidden = !open;
    moreBtn.setAttribute("aria-expanded", String(open));
    if (open) document.addEventListener("click", onOutside, true);
    else document.removeEventListener("click", onOutside, true);
  }

  function refreshButton(): void {
    const hasMessage = textarea.value.trim().length > 0;
    const canCommit = !busy && stagedCount > 0 && hasMessage;

    commitBtn.disabled = !canCommit;
    commitBtn.textContent = busy
      ? "Working..."
      : stagedCount > 0
        ? `✓ Commit (${stagedCount})`
        : "✓ Commit";

    moreBtn.disabled = busy;
    for (const [action, item] of items) {
      // Amend pode só trocar a mensagem, ou só somar arquivos.
      item.disabled =
        action === "amend" ? busy || (!stagedCount && !hasMessage) : !canCommit;
    }

    tile.setBadge(stagedCount > 0 ? String(stagedCount) : null);
  }

  async function refreshPlaceholder(): Promise<void> {
    try {
      const branch = await repo.currentBranch();
      textarea.placeholder = branch
        ? `Message to commit on ${branch}`
        : "Commit message...";
    } catch {
      // Sem branch legível: mantém o texto padrão.
    }
  }

  async function run(action: CommitAction): Promise<void> {
    if (busy) return;

    const amend = action === "amend";
    const message = textarea.value.trim();
    if (!message && !amend) {
      notifyWarning("Write a commit message.");
      return;
    }
    if (stagedCount === 0 && !amend) {
      notifyWarning("No staged files.");
      return;
    }

    busy = true;
    refreshButton();
    try {
      // Relê o autor: ele pode ter sido apagado fora do plugin.
      const author = isAuthorConfigured() ? await repo.getAuthor() : null;
      if (!author) {
        notifyWarning("Set up the author (name + email) before committing.");
        return;
      }

      if (amend) {
        const { sync } = await repo.syncState();
        if (
          sync?.kind === "tracking" &&
          sync.ahead === 0 &&
          !(await askConfirm(
            "Amend",
            "The last commit is already on the remote. Amending it will make the next push fail. Continue?",
          ))
        ) {
          return;
        }
        await repo.amend(message, author);
      } else {
        await repo.commit(message, author);
      }

      textarea.value = "";
      notifySuccess(amend ? "Commit amended." : "Commit created.");
      for (const fn of commitListeners) fn();

      if (action === "push" || action === "sync") await send(action);
    } catch (err) {
      notifyGitError(err);
    } finally {
      busy = false;
      refreshButton();
    }
  }

  // O commit já foi criado: um erro aqui é só de rede/remoto.
  async function send(action: "push" | "sync"): Promise<void> {
    try {
      if (action === "sync") {
        await fetchBranch(repo);
        const { sync } = await repo.syncState();
        if (sync?.kind === "tracking") {
          // Já existe um commit local: se o remoto andou, divergiu.
          if (sync.behind > 0) {
            throw new Error(
              "The branches have diverged. Resolve the merge in the terminal.",
            );
          }
        }
      }
      // Só pergunta quando vai criar a branch no remoto.
      const sent = await pushBranch(repo, (q) =>
        q.startsWith("Publish") ? askConfirm("Push", q) : true,
      );
      if (sent) {
        notifySuccess(action === "sync" ? "Sync completed." : "Push completed.");
      }
    } catch (err) {
      notifyError((err as Error).message);
    } finally {
      onSynced?.();
    }
  }

  textarea.addEventListener("input", refreshButton);
  textarea.addEventListener("focus", () => void refreshPlaceholder());
  textarea.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      void run("commit");
    }
  });
  commitBtn.addEventListener("click", () => void run("commit"));
  moreBtn.addEventListener("click", () => setMenu(menu.hidden));

  const unsubscribeStore = stagedStore.subscribe((files) => {
    stagedCount = files.length;
    refreshButton();
  });

  setMenu(false);
  refreshButton();
  void refreshPlaceholder();

  return {
    unsubscribe: () => {
      setMenu(false);
      unsubscribeStore();
    },
    onCommit: (fn) => {
      commitListeners.add(fn);
      return () => {
        commitListeners.delete(fn);
      };
    },
  };
}
