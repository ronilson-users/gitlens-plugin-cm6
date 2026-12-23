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
import { notifyError, notifySuccess, notifyGitError, notifyWarning } from "./notify";
import { ICON_CLOUD, ICON_PLUS, ICON_TRASH } from "./icons";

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

  const newRemoteBtn = document.createElement("button");
  newRemoteBtn.type = "button";
  newRemoteBtn.className = "gl-changes-toolbar__btn";
  newRemoteBtn.title = "Novo remote";
  newRemoteBtn.setAttribute("aria-label", "Novo remote");
  newRemoteBtn.setAttribute("aria-expanded", "false");
  newRemoteBtn.innerHTML = ICON_PLUS;
  newRemoteBtn.addEventListener("click", () => toggleForm());

  const fetchBtn = document.createElement("button");
  fetchBtn.type = "button";
  fetchBtn.className = "gl-btn gl-btn--secondary";
  fetchBtn.textContent = "Fetch";
  fetchBtn.addEventListener("click", () => void runFetch());

  async function runFetch(): Promise<void> {
    fetchBtn.disabled = true;
    fetchBtn.textContent = "Buscando...";
    try {
      await fetchBranch(repo);
      notifySuccess("Fetch concluído.");
      onSynced?.();
    } catch (err) {
      notifyError((err as Error).message);
    } finally {
      fetchBtn.disabled = false;
      fetchBtn.textContent = "Fetch";
    }
  }

  const pullBtn = document.createElement("button");
  pullBtn.type = "button";
  pullBtn.className = "gl-btn gl-btn--secondary";
  pullBtn.textContent = "Pull";
  pullBtn.addEventListener("click", () => void runPull());

  async function runPull(): Promise<void> {
    pullBtn.disabled = true;
    pullBtn.textContent = "Recebendo...";
    try {
      const count = await pullBranch(repo);
      notifySuccess(count ? `Pull concluído: ${count} commit(s).` : "Já está atualizado.");
    } catch (err) {
      notifyError((err as Error).message);
    } finally {
      // O fetch pode ter trazido algo mesmo quando o pull para.
      onSynced?.();
      pullBtn.disabled = false;
      pullBtn.textContent = "Pull";
    }
  }

  const pushBtn = document.createElement("button");
  pushBtn.type = "button";
  pushBtn.className = "gl-btn gl-btn--secondary";
  pushBtn.textContent = "Push";
  pushBtn.addEventListener("click", () => void runPush());

  async function runPush(): Promise<void> {
    pushBtn.disabled = true;
    pushBtn.textContent = "Enviando...";
    try {
      if (await pushBranch(repo, (q) => window.confirm(q))) {
        notifySuccess("Push concluído.");
        onSynced?.();
      }
    } catch (err) {
      notifyError((err as Error).message);
    } finally {
      pushBtn.disabled = false;
      pushBtn.textContent = "Push";
    }
  }

  toolbar.append(countEl, fetchBtn, pullBtn, pushBtn, newRemoteBtn);

  // ---- Formulário "Novo remote" --------------------------------------
  const form = document.createElement("div");
  form.className = "gl-tags-form";
  form.hidden = true;

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.className = "gl-tags-form__name";
  nameInput.placeholder = "Nome (ex.: origin)";
  nameInput.setAttribute("aria-label", "Nome do remote");

  const urlInput = document.createElement("input");
  urlInput.type = "text";
  urlInput.className = "gl-tags-form__name";
  urlInput.placeholder = "URL (ex.: https://github.com/usuario/repo.git)";
  urlInput.setAttribute("aria-label", "URL do remote");

  const formActions = document.createElement("div");
  formActions.className = "gl-tags-form__actions";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "gl-btn gl-btn--secondary";
  cancelBtn.textContent = "Cancelar";
  cancelBtn.addEventListener("click", () => closeForm());

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "gl-btn gl-btn--primary";
  addBtn.textContent = "Adicionar";
  addBtn.addEventListener("click", () => void addRemote());

  formActions.append(cancelBtn, addBtn);
  form.append(nameInput, urlInput, formActions);

  function openForm(): void {
    form.hidden = false;
    newRemoteBtn.setAttribute("aria-expanded", "true");
    nameInput.focus();
  }

  function closeForm(): void {
    form.hidden = true;
    newRemoteBtn.setAttribute("aria-expanded", "false");
    nameInput.value = "";
    urlInput.value = "";
  }

  function toggleForm(): void {
    if (form.hidden) openForm();
    else closeForm();
  }

  let adding = false;
  let remoteCount = 0;
  async function addRemote(): Promise<void> {
    if (adding) return;
    if (remoteCount >= MAX_REMOTES) {
      notifyWarning("Este repositório já tem um remote. Remova-o para trocar a URL.");
      return;
    }

    const name = nameInput.value.trim();
    const url = urlInput.value.trim();
    if (!name) {
      notifyWarning("Escreva um nome pro remote.");
      return;
    }
    if (/[\s~^:?*\\[\]]/.test(name)) {
      notifyWarning("Nome de remote inválido: sem espaços nem ~ ^ : ? * [ ] \\ .");
      return;
    }
    if (!url) {
      notifyWarning("Escreva a URL do remote.");
      return;
    }

    adding = true;
    addBtn.disabled = true;
    addBtn.textContent = "Adicionando...";
    try {
      await repo.addRemote(name, url);
      notifySuccess(`Remote "${name}" adicionado.`);
      closeForm();
      await reload();
    } catch (err) {
      console.error("[RemoteTile] addRemote falhou:", err);
      notifyGitError(err);
    } finally {
      adding = false;
      addBtn.disabled = false;
      addBtn.textContent = "Adicionar";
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
      countEl.textContent = "erro";
      listEl.innerHTML = "";
      listEl.appendChild(renderCommitEmpty("Não foi possível carregar os remotes."));
    }
  }

  function render(remotes: RemoteInfo[]): void {
    listEl.innerHTML = "";
    countEl.textContent =
      remotes.length === 0 ? "nenhum" : `${remotes.length} remote${remotes.length > 1 ? "s" : ""}`;
    tile.setBadge(remotes.length ? String(remotes.length) : null);

    remoteCount = remotes.length;
    const full = remoteCount >= MAX_REMOTES;
    newRemoteBtn.style.display = full ? "none" : "";
    if (full) closeForm();

    if (remotes.length === 0) {
      listEl.appendChild(
        renderCommitEmpty('Nenhum remote configurado. Toque em "+" pra adicionar um.'),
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

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "gl-tags-item__action gl-tags-item__action--delete";
    delBtn.title = `Remover "${remote.remote}"`;
    delBtn.setAttribute("aria-label", `Remover remote ${remote.remote}`);
    delBtn.innerHTML = ICON_TRASH;
    delBtn.addEventListener("click", () => void handleDelete(remote, li, delBtn));

    li.append(icon, body, delBtn);
    return li;
  }

  async function handleDelete(
    remote: RemoteInfo,
    li: HTMLLIElement,
    btn: HTMLButtonElement,
  ): Promise<void> {
    const ok = window.confirm(
      `Remover o remote "${remote.remote}" (${remote.url})?\n\nIsso só tira a referência local — não apaga nada no servidor.`,
    );
    if (!ok) return;

    li.classList.add("gl-tags-item--busy");
    btn.disabled = true;
    try {
      await repo.deleteRemote(remote.remote);
      notifySuccess(`Remote "${remote.remote}" removido.`);
      await reload();
    } catch (err) {
      li.classList.remove("gl-tags-item--busy");
      btn.disabled = false;
      console.error("[RemoteTile] deleteRemote falhou:", err);
      notifyError(`Não foi possível remover "${remote.remote}".`);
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
}
  
}
