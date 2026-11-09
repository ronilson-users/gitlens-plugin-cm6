// ui/RemoteTile.ts
//
// Lista de remotes configurados no repositório (list/add/delete —
// tudo local, só mexe em `.git/config`, sem rede).
//
// Fetch/push/pull ficam FORA por enquanto: GitRepo.push()/pull() já
// existem e já aceitam corsProxy, mas contra um host real (GitHub,
// GitLab...) a maioria bloqueia CORS pro protocolo smart HTTP — sem um
// proxy configurado (o público do isomorphic-git é só pra teste, não
// pra uso real) e sem UI de credenciais ainda, um botão "Push" aqui
// falharia pra quase todo mundo. Melhor não prometer um botão que não
// funciona do que ter um "confuso" — mesmo raciocínio que evitou a
// criação de tag ficar travada antes da API ser confirmada.

import { Tile } from "./Tile";
import { GitRepo, type RemoteInfo } from "../core/git/gitRepo";
import { renderCommitEmpty } from "./commitItem";
import { notifyError, notifySuccess, notifyGitError, notifyWarning } from "./notify";
import { ICON_TRASH } from "./icons";

const ICON_CLOUD = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h.79a4.5 4.5 0 1 1 0 9Z"/></svg>`;
const ICON_REFRESH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6"/><path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>`;
const ICON_PLUS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>`;

export interface RemoteTileHandle {
  unsubscribe: () => void;
  reload: () => Promise<void>;
}

export function mountRemoteTile(tile: Tile, repo: GitRepo): RemoteTileHandle {
  const wrapper = document.createElement("div");
  wrapper.className = "gl-remote";

  const toolbar = document.createElement("div");
  toolbar.className = "gl-tags-toolbar";

  const countEl = document.createElement("span");
  countEl.className = "gl-tags-toolbar__count";
  countEl.textContent = "—";

  const refreshBtn = document.createElement("button");
  refreshBtn.type = "button";
  refreshBtn.className = "gl-changes-toolbar__btn";
  refreshBtn.title = "Recarregar remotes";
  refreshBtn.innerHTML = ICON_REFRESH;
  refreshBtn.addEventListener("click", () => void reload());

  const newRemoteBtn = document.createElement("button");
  newRemoteBtn.type = "button";
  newRemoteBtn.className = "gl-changes-toolbar__btn";
  newRemoteBtn.title = "Novo remote";
  newRemoteBtn.setAttribute("aria-label", "Novo remote");
  newRemoteBtn.setAttribute("aria-expanded", "false");
  newRemoteBtn.innerHTML = ICON_PLUS;
  newRemoteBtn.addEventListener("click", () => toggleForm());

  toolbar.append(countEl, newRemoteBtn, refreshBtn);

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
  addBtn.className = "gl-btn";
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
  async function addRemote(): Promise<void> {
    if (adding) return;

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
