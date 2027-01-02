// ui/RemoteTile.ts
//
// Lista de remotes configurados no repositório (list/add/delete, só em
// `.git/config`) e o botão de fetch. Pull e push: ver
// docs/plano-fetch-pull-push.md.

import { Tile } from "./Tile";
import { GitRepo, type RemoteInfo } from "../core/git/gitRepo";
import { fetchBranch } from "../core/git/fetchBranch";
import { pullBranch } from "../core/git/pullBranch";
import { pushBranch } from "../core/git/pushBranch";
import { renderCommitEmpty } from "./commitItem";
import {
  notifyError,
  notifySuccess,
  notifyGitError,
  notifyWarning,
} from "./notify";
import { ICON_CLOUD } from "./icons";
import { openFileMenu } from "./fileMenu";
import { askConfirm } from "./confirmDialog";

const MAX_REMOTES = 1;

export interface RemoteTileHandle {
  unsubscribe: () => void;
  reload: () => Promise<void>;
}

export function mountRemoteTile(
  tile: Tile,
  repo: GitRepo,
  onSynced?: () => void,
): RemoteTileHandle {
  const wrapper = document.createElement("div");
  wrapper.className = "gl-remote";

  const toolbar = document.createElement("div");
  toolbar.className = "gl-tags-toolbar";

  const countEl = document.createElement("span");
  countEl.className = "gl-tags-toolbar__count";
  countEl.textContent = "—";

  // Uma operação de rede por vez; o andamento aparece no lugar da contagem.
  let busy = false;
  async function runNetwork(
    label: string,
    op: (showRunning: () => void) => Promise<void>,
  ): Promise<void> {
    if (busy) {
      notifyWarning("Wait for the current operation to finish.");
      return;
    }
    busy = true;
    const before = countEl.textContent;
    const showRunning = () => {
      countEl.textContent = label;
    };
    try {
      await op(showRunning);
    } catch (err) {
      notifyError((err as Error).message);
    } finally {
      busy = false;
      countEl.textContent = before;
    }
  }

  const runFetch = () =>
    runNetwork("Fetching...", async (showRunning) => {
      showRunning();
      await fetchBranch(repo);
      notifySuccess("Fetch completed.");
      onSynced?.();
    });

  const runPull = () =>
    runNetwork("Pulling...", async (showRunning) => {
      showRunning();
      try {
        const count = await pullBranch(repo);
        notifySuccess(
          count ? `Pull completed: ${count} commit(s).` : "Already up to date.",
        );
      } finally {
        // O fetch pode ter trazido algo mesmo quando o pull para.
        onSynced?.();
      }
    });

  // O texto de andamento só aparece depois do Ok na confirmação.
  const runPush = () =>
    runNetwork("Pushing...", async (showRunning) => {
      const confirm = async (question: string) => {
        const ok = await askConfirm("Push", question);
        if (ok) showRunning();
        return ok;
      };
      if (await pushBranch(repo, confirm)) {
        notifySuccess("Push completed.");
        onSynced?.();
      }
    });

  toolbar.append(countEl);

  // ---- Formulário "Novo remote" --------------------------------------
  const form = document.createElement("div");
  form.className = "gl-tags-form";
  form.hidden = true;

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.className = "gl-tags-form__name";
  nameInput.placeholder = "Name (e.g. origin)";
  nameInput.setAttribute("aria-label", "Remote name");

  const urlInput = document.createElement("input");
  urlInput.type = "text";
  urlInput.className = "gl-tags-form__name";
  urlInput.placeholder = "URL (e.g. https://github.com/user/repo.git)";
  urlInput.setAttribute("aria-label", "Remote URL");

  const formActions = document.createElement("div");
  formActions.className = "gl-tags-form__actions";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "gl-btn gl-btn--secondary";
  cancelBtn.textContent = "Cancel";
  cancelBtn.addEventListener("click", () => closeForm());

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "gl-btn gl-btn--primary";
  addBtn.textContent = "Add";
  addBtn.addEventListener("click", () => void addRemote());

  formActions.append(cancelBtn, addBtn);
  form.append(nameInput, urlInput, formActions);

  function openForm(): void {
    tile.toggle(true);
    form.hidden = false;
    nameInput.focus();
  }

  function closeForm(): void {
    form.hidden = true;
    nameInput.value = "";
    urlInput.value = "";
  }

  let adding = false;
  let remoteCount = 0;
  async function addRemote(): Promise<void> {
    if (adding) return;
    if (remoteCount >= MAX_REMOTES) {
      notifyWarning(
        "This repository already has a remote. Remove it to change the URL.",
      );
      return;
    }

    const name = nameInput.value.trim();
    const url = urlInput.value.trim();
    if (!name) {
      notifyWarning("Enter a name for the remote.");
      return;
    }
    if (/[\s~^:?*\\[\]]/.test(name)) {
      notifyWarning("Invalid remote name: no spaces or ~ ^ : ? * [ ] \\ .");
      return;
    }
    if (!url) {
      notifyWarning("Enter the remote URL.");
      return;
    }

    adding = true;
    addBtn.disabled = true;
    addBtn.textContent = "Adding...";
    try {
      await repo.addRemote(name, url);
      notifySuccess(`Remote "${name}" added.`);
      closeForm();
      await reload();
    } catch (err) {
      console.error("[RemoteTile] addRemote falhou:", err);
      notifyGitError(err);
    } finally {
      adding = false;
      addBtn.disabled = false;
      addBtn.textContent = "Add";
    }
  }

  const listEl = document.createElement("ul");
  listEl.className = "gl-tags-list";

  wrapper.append(toolbar, form, listEl);
  tile.setContent(wrapper);

  let renderToken = 0;

  async function reload(): Promise<void> {
    const myToken = ++renderToken;
    try {
      const remotes = await repo.listRemotes();
      if (myToken !== renderToken) return;
      render(remotes);
    } catch (err) {
      if (myToken !== renderToken) return;
      console.error("[RemoteTile] listRemotes falhou:", err);
      tile.setBadge(null);
      tile.setMenu(null);
      countEl.textContent = "error";
      listEl.innerHTML = "";
      listEl.appendChild(renderCommitEmpty("Could not load remotes."));
    }
  }

  /**
   * TODO
   *
   */
  function render(remotes: RemoteInfo[]): void {
    listEl.innerHTML = "";
    countEl.textContent =
      remotes.length === 0
        ? "none"
        : `${remotes.length} remote${remotes.length > 1 ? "s" : ""}`;
    tile.setBadge(remotes.length ? String(remotes.length) : null);

    remoteCount = remotes.length;
    const full = remoteCount >= MAX_REMOTES;
    if (full) closeForm();
    tile.setMenu(() =>
      remotes.length === 0
        ? [{ label: "New remote", run: openForm }]
        : [
            { label: "Fetch", run: () => void runFetch() },
            { label: "Pull", run: () => void runPull() },
            { label: "Push", run: () => void runPush() },
          ],
    );

    if (remotes.length === 0) {
      listEl.appendChild(
        renderCommitEmpty('No remote configured. Tap "⋮" to add one.'),
      );
      return;
    }

    for (const remote of remotes) {
      listEl.appendChild(renderRemoteItem(remote));
    }
  }

  function renderRemoteItem(remote: RemoteInfo): HTMLLIElement {
    const li = document.createElement("li");
    li.className = "gl-tags-item";

    const icon = document.createElement("span");
    icon.className = "gl-tags-item__icon";
    icon.innerHTML = ICON_CLOUD;
    icon.setAttribute("aria-hidden", "true");

    const body = document.createElement("div");
    body.className = "gl-tags-item__body";

    const name = document.createElement("div");
    name.className = "gl-tags-item__name";
    name.textContent = remote.remote;

    const meta = document.createElement("div");
    meta.className = "gl-tags-item__meta";
    meta.textContent = remote.url;
    meta.title = remote.url;

    body.append(name, meta);

    const menuBtn = document.createElement("button");
    menuBtn.type = "button";
    menuBtn.className = "gl-tags-item__action";
    menuBtn.textContent = "⋮";
    menuBtn.title = "More actions";
    menuBtn.setAttribute("aria-label", `Actions for remote ${remote.remote}`);
    menuBtn.style.color = "var(--text-primary)";
    menuBtn.addEventListener("click", () =>
      openFileMenu(menuBtn, [
        {
          label: "Remove remote",
          run: () => void handleDelete(remote, li, menuBtn),
        },
      ]),
    );

    li.append(icon, body, menuBtn);
    return li;
  }

  async function handleDelete(
    remote: RemoteInfo,
    li: HTMLLIElement,
    btn: HTMLButtonElement,
  ): Promise<void> {
    const ok = await askConfirm(
      "Remove remote",
      `Remove "${remote.remote}" (${remote.url})? This only removes the local reference, nothing is deleted on the server.`,
    );
    if (!ok) return;

    li.classList.add("gl-tags-item--busy");
    btn.disabled = true;
    try {
      await repo.deleteRemote(remote.remote);
      notifySuccess(`Remote "${remote.remote}" removed.`);
      await reload();
    } catch (err) {
      li.classList.remove("gl-tags-item--busy");
      btn.disabled = false;
      console.error("[RemoteTile] deleteRemote falhou:", err);
      notifyError(`Could not remove "${remote.remote}".`);
    }
  }

  void reload();

  return {
    unsubscribe: () => {
      // Invalida qualquer reload() em voo (mesmo padrão dos tiles
      // irmãos).
      renderToken++;
    },
    reload,
  };
}
