// // ui/StashesTile.ts
// //
// // Lista de stashes via git.stash() nativo do isomorphic-git. Cada
// // entrada mostra a mensagem legível extraída da linha crua devolvida
// // por op:"list" e três ações:
// //   - "Aplicar e remover" (pop) — a mais comum (botão principal)
// //   - "Aplicar" (apply) — aplica sem remover da lista
// //   - deletar (drop) — remove sem aplicar
// //
// // IMPORTANTE (documentado na própria API): apply/pop sobrescrevem o
// // working directory SEM checar conflito — não tem um "abort" se der
// // ruim. O confirm() antes de aplicar avisa isso.
// //
// // O formato de retorno de op:"list" não é 100% claro na doc oficial
// // (a assinatura genérica diz Promise<string|void>) — GitRepo.listStashes
// // já trata os dois formatos plausíveis (string multi-linha ou array),
// // então aqui só consumimos StashEntry[] já normalizado.

// import { Tile } from "./Tile";
// import { GitRepo, type StashEntry } from "../core/git/gitRepo";
// import { renderCommitEmpty } from "./commitItem";
// import { notifyError, notifySuccess, notifyGitError, notifyWarning } from "./notify";
// import { ICON_TRASH } from "./icons";

// const ICON_STASH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2"/><path d="M10 12h4"/></svg>`;
// const ICON_APPLY = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
// const ICON_REFRESH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6"/><path d="M21.34 15.57a10 10 0 1 1-.57-8.38"/></svg>`;
// const ICON_PLUS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>`;

// export interface StashesTileHandle {
//   unsubscribe: () => void;
//   reload: () => Promise<void>;
// }

// export function mountStashesTile(tile: Tile, repo: GitRepo): StashesTileHandle {
//   const wrapper = document.createElement("div");
//   wrapper.className = "gl-stashes";

//   const toolbar = document.createElement("div");
//   toolbar.className = "gl-tags-toolbar";

//   const countEl = document.createElement("span");
//   countEl.className = "gl-tags-toolbar__count";
//   countEl.textContent = "—";

//   const refreshBtn = document.createElement("button");
//   refreshBtn.type = "button";
//   refreshBtn.className = "gl-changes-toolbar__btn";
//   refreshBtn.title = "Recarregar stashes";
//   refreshBtn.innerHTML = ICON_REFRESH;
//   refreshBtn.addEventListener("click", () => void reload());

//   const newStashBtn = document.createElement("button");
//   newStashBtn.type = "button";
//   newStashBtn.className = "gl-changes-toolbar__btn";
//   newStashBtn.title = "Guardar mudanças (stash)";
//   newStashBtn.setAttribute("aria-label", "Guardar mudanças");
//   newStashBtn.setAttribute("aria-expanded", "false");
//   newStashBtn.innerHTML = ICON_PLUS;
//   newStashBtn.addEventListener("click", () => toggleForm());

//   toolbar.append(countEl, newStashBtn, refreshBtn);

//   // ---- Formulário "Guardar mudanças" ---------------------------------
//   const form = document.createElement("div");
//   form.className = "gl-tags-form";
//   form.hidden = true;

//   const messageInput = document.createElement("input");
//   messageInput.type = "text";
//   messageInput.className = "gl-tags-form__name";
//   messageInput.placeholder = "Mensagem do stash (opcional)";
//   messageInput.setAttribute("aria-label", "Mensagem do stash");

//   const formActions = document.createElement("div");
//   formActions.className = "gl-tags-form__actions";

//   const cancelBtn = document.createElement("button");
//   cancelBtn.type = "button";
//   cancelBtn.className = "gl-btn gl-btn--secondary";
//   cancelBtn.textContent = "Cancelar";
//   cancelBtn.addEventListener("click", () => closeForm());

//   const stashBtn = document.createElement("button");
//   stashBtn.type = "button";
//   stashBtn.className = "gl-btn";
//   stashBtn.textContent = "Guardar mudanças";
//   stashBtn.addEventListener("click", () => void pushStash());

//   formActions.append(cancelBtn, stashBtn);
//   form.append(messageInput, formActions);

//   function openForm(): void {
//     form.hidden = false;
//     newStashBtn.setAttribute("aria-expanded", "true");
//     messageInput.focus();
//   }

//   function closeForm(): void {
//     form.hidden = true;
//     newStashBtn.setAttribute("aria-expanded", "false");
//     messageInput.value = "";
//   }

//   function toggleForm(): void {
//     if (form.hidden) openForm();
//     else closeForm();
//   }

//   let stashing = false;
//   async function pushStash(): Promise<void> {
//     if (stashing) return;
//     stashing = true;
//     stashBtn.disabled = true;
//     stashBtn.textContent = "Guardando...";
//     try {
//       const message = messageInput.value.trim();
//       await repo.stashPush(message || undefined);
//       notifySuccess("Mudanças guardadas no stash.");
//       closeForm();
//       await reload();
//     } catch (err) {
//       console.error("[StashesTile] stashPush falhou:", err);
//       // Caso mais comum de falha aqui: não tinha nada pra guardar
//       // (working dir limpo). O isomorphic-git não documenta um código
//       // específico pra isso, então cai no classifyGitError genérico.
//       notifyGitError(err);
//     } finally {
//       stashing = false;
//       stashBtn.disabled = false;
//       stashBtn.textContent = "Guardar mudanças";
//     }
//   }

//   const listEl = document.createElement("ul");
//   listEl.className = "gl-tags-list";

//   wrapper.append(toolbar, form, listEl);
//   tile.setContent(wrapper);

//   let renderToken = 0;

//   async function reload(): Promise<void> {
//     const myToken = ++renderToken;
//     try {
//       const stashes = await repo.listStashes();
//       if (myToken !== renderToken) return;
//       render(stashes);
//     } catch (err) {
//       if (myToken !== renderToken) return;
//       console.error("[StashesTile] listStashes falhou:", err);
//       tile.setBadge(null);
//       countEl.textContent = "erro";
//       listEl.innerHTML = "";
//       listEl.appendChild(renderCommitEmpty("Não foi possível carregar os stashes."));
//     }
//   }

//   function render(stashes: StashEntry[]): void {
//     listEl.innerHTML = "";
//     // FIX: faltava o `$` antes de cada `{}` — isso fazia o template
//     // literal cair pro texto cru ("( {stashes.length} stash )
//     // {stashes.length > 1 ? "es" : ""}"), uma string ~60 caracteres
//     // sem quebra que empurrava o sidebar inteiro pra direita.
//     countEl.textContent =
//       stashes.length === 0
//         ? "nenhum"
//         : `(${stashes.length} stash${stashes.length > 1 ? "es" : ""})`;
//     tile.setBadge(stashes.length ? String(stashes.length) : null);

//     if (stashes.length === 0) {
//       listEl.appendChild(renderCommitEmpty("Nenhum stash guardado."));
//       return;
//     }

//     for (const entry of stashes) {
//       listEl.appendChild(renderStashItem(entry));
//     }
//   }

//   /** Extrai a parte legível da label crua do stash. */
//   function extractStashMessage(label: string): string {
//     // Remove o prefixo "stash@{N}: "
//     const withoutPrefix = label.replace(/^stash@\{\d+\}:\s*/, "").trim();
//     if (!withoutPrefix) return "Sem mensagem";

//     // Formatos comuns:
//     // "WIP on main: 91e7903 feat login"
//     // "On dev/login: mensagem personalizada"
//     const match = withoutPrefix.match(/^(?:WIP on|On)\s+[^:]+:\s*(.+)$/i);
//     if (match && match[1].trim()) {
//       return match[1].trim();
//     }

//     return withoutPrefix;
//   }

//   function renderStashItem(entry: StashEntry): HTMLLIElement {
//     const li = document.createElement("li");
//     li.className = "gl-tags-item gl-stash-item";

//     const icon = document.createElement("span");
//     icon.className = "gl-tags-item__icon";
//     icon.innerHTML = ICON_STASH;
//     icon.setAttribute("aria-hidden", "true");

//     const body = document.createElement("div");
//     body.className = "gl-tags-item__body";

//     const name = document.createElement("div");
//     name.className = "gl-tags-item__name";
//     name.textContent = `stash@{${entry.index}}`;

//     const meta = document.createElement("div");
//     meta.className = "gl-tags-item__meta";
//     meta.textContent = extractStashMessage(entry.label);
//     meta.title = entry.label; // tooltip com a linha completa original

//     body.append(name, meta);

//     const actions = document.createElement("div");
//     actions.className = "gl-changes-item__actions gl-stash-actions";

//     // 1. Pop (Aplicar + remover) — ação principal
//     const popBtn = document.createElement("button");
//     popBtn.type = "button";
//     popBtn.className = "gl-tags-item__action gl-stash-action--primary";
//     popBtn.title = "Aplicar e remover da lista (pop)";
//     popBtn.setAttribute("aria-label", `Aplicar e remover stash@{${entry.index}}`);
//     popBtn.innerHTML = ICON_APPLY;
//     popBtn.addEventListener("click", () => void handlePop(entry, li, popBtn));

//     // 2. Apply (Aplicar sem remover)
//     const applyBtn = document.createElement("button");
//     applyBtn.type = "button";
//     applyBtn.className = "gl-tags-item__action";
//     applyBtn.title = "Aplicar sem remover da lista";
//     applyBtn.setAttribute("aria-label", `Aplicar stash@{${entry.index}} (manter na lista)`);
//     applyBtn.textContent = "A";
//     applyBtn.addEventListener("click", () => void handleApply(entry, li, applyBtn));

//     // 3. Drop (Descartar)
//     const delBtn = document.createElement("button");
//     delBtn.type = "button";
//     delBtn.className = "gl-tags-item__action gl-tags-item__action--delete";
//     delBtn.title = "Descartar sem aplicar";
//     delBtn.setAttribute("aria-label", `Descartar stash@{${entry.index}}`);
//     delBtn.innerHTML = ICON_TRASH;
//     delBtn.addEventListener("click", () => void handleDrop(entry, li, delBtn));

//     actions.append(popBtn, applyBtn, delBtn);
//     li.append(icon, body, actions);
//     return li;
//   }

//   async function handlePop(
//     entry: StashEntry,
//     li: HTMLLIElement,
//     btn: HTMLButtonElement,
//   ): Promise<void> {
//     const ok = window.confirm(
//       `Aplicar stash@{${entry.index}} e remover da lista?\n\n` +
//         "Isso sobrescreve o working dir. Se der conflito, o isomorphic-git " +
//         "não aborta sozinho — você resolve na mão depois.",
//     );
//     if (!ok) return;

//     li.classList.add("gl-tags-item--busy");
//     btn.disabled = true;
//     try {
//       await repo.stashPop(entry.index);
//       notifySuccess("Stash aplicado e removido.");
//       await reload();
//     } catch (err) {
//       li.classList.remove("gl-tags-item--busy");
//       btn.disabled = false;
//       console.error("[StashesTile] stashPop falhou:", err);
//       notifyGitError(err);
//     }
//   }

//   async function handleApply(
//     entry: StashEntry,
//     li: HTMLLIElement,
//     btn: HTMLButtonElement,
//   ): Promise<void> {
//     const ok = window.confirm(
//       `Aplicar stash@{${entry.index}} sem remover da lista?\n\n` +
//         "Isso sobrescreve o working dir. Se der conflito, o isomorphic-git " +
//         "não aborta sozinho — você resolve na mão depois.",
//     );
//     if (!ok) return;

//     li.classList.add("gl-tags-item--busy");
//     btn.disabled = true;
//     try {
//       await repo.stashApply(entry.index);
//       notifySuccess("Stash aplicado (ainda está na lista).");
//       await reload();
//     } catch (err) {
//       li.classList.remove("gl-tags-item--busy");
//       btn.disabled = false;
//       console.error("[StashesTile] stashApply falhou:", err);
//       notifyGitError(err);
//     }
//   }

//   async function handleDrop(
//     entry: StashEntry,
//     li: HTMLLIElement,
//     btn: HTMLButtonElement,
//   ): Promise<void> {
//     const ok = window.confirm(
//       `Descartar stash@{${entry.index}} sem aplicar?\n\nIsso não pode ser desfeito.`,
//     );
//     if (!ok) return;

//     li.classList.add("gl-tags-item--busy");
//     btn.disabled = true;
//     try {
//       await repo.stashDrop(entry.index);
//       notifySuccess("Stash descartado.");
//       await reload();
//     } catch (err) {
//       li.classList.remove("gl-tags-item--busy");
//       btn.disabled = false;
//       console.error("[StashesTile] stashDrop falhou:", err);
//       notifyError(`Não foi possível descartar stash@{${entry.index}}.`);
//     }
//   }

//   void reload();

// return {
//   unsubscribe: () => {
//     // Invalida qualquer reload() em voo (mesmo padrão de
//     // FileHistoryTile/TagsTile/RemoteTile/CommitsTile/BranchTile).
//     renderToken++;
//   },
//   reload,
// };
// }


// ui/StashesTile.ts
//
// Lista de stashes via git.stash() nativo do isomorphic-git. Cada
// entrada mostra a mensagem legível extraída da linha crua devolvida
// por op:"list" e três ações:
//   - "Aplicar e remover" (pop) — a mais comum (botão principal)
//   - "Aplicar" (apply) — aplica sem remover da lista
//   - deletar (drop) — remove sem aplicar
//
// IMPORTANTE (documentado na própria API): apply/pop sobrescrevem o
// working directory SEM checar conflito — não tem um "abort" se der
// ruim. O confirm() antes de aplicar avisa isso.
//
// O formato de retorno de op:"list" não é 100% claro na doc oficial
// (a assinatura genérica diz Promise<string|void>) — GitRepo.listStashes
// já trata os dois formatos plausíveis (string multi-linha ou array),
// então aqui só consumimos StashEntry[] já normalizado.

import { Tile } from "./Tile";
import { GitRepo, type StashEntry } from "../core/git/gitRepo";
import { renderCommitEmpty } from "./commitItem";
import { notifyError, notifySuccess, notifyGitError, notifyWarning } from "./notify";
import { ICON_TRASH } from "./icons";

// Rede de segurança: stashPush/Apply/Pop/Drop delegam pro isomorphic-git,
// que por sua vez delega pro window.fs (bridge SAF via IPC nativa do
// Acode). stash push em particular escreve TODO arquivo modificado como
// objeto solto — custo parecido com um checkout (que já tem essa mesma
// proteção em BranchTile.ts). Sem timeout, se uma chamada de arquivo
// travar na ponte nativa, o botão fica preso em "Guardando..." pra
// sempre — e a tentação de fechar o app nesse meio-tempo é exatamente o
// que pode deixar o working dir num estado intermediário (foi assim que
// apareceu o statusMatrix misterioso depois).
const STASH_TIMEOUT_MS = 30_000; // maior que o do checkout (20s): mexe no índice também

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(
        () => reject(new Error(`Tempo esgotado ao ${label} (${(ms / 1000).toFixed(0)}s).`)),
        ms,
      ),
    ),
  ]);
}

const ICON_STASH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2"/><path d="M10 12h4"/></svg>`;
const ICON_APPLY = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
const ICON_REFRESH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6"/><path d="M21.34 15.57a10 10 0 1 1-.57-8.38"/></svg>`;
const ICON_PLUS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>`;

export interface StashesTileHandle {
  unsubscribe: () => void;
  reload: () => Promise<void>;
}

export function mountStashesTile(tile: Tile, repo: GitRepo): StashesTileHandle {
  const wrapper = document.createElement("div");
  wrapper.className = "gl-stashes";

  const toolbar = document.createElement("div");
  toolbar.className = "gl-tags-toolbar";

  const countEl = document.createElement("span");
  countEl.className = "gl-tags-toolbar__count";
  countEl.textContent = "—";

  const refreshBtn = document.createElement("button");
  refreshBtn.type = "button";
  refreshBtn.className = "gl-changes-toolbar__btn";
  refreshBtn.title = "Recarregar stashes";
  refreshBtn.innerHTML = ICON_REFRESH;
  refreshBtn.addEventListener("click", () => void reload());

  const newStashBtn = document.createElement("button");
  newStashBtn.type = "button";
  newStashBtn.className = "gl-changes-toolbar__btn";
  newStashBtn.title = "Guardar mudanças (stash)";
  newStashBtn.setAttribute("aria-label", "Guardar mudanças");
  newStashBtn.setAttribute("aria-expanded", "false");
  newStashBtn.innerHTML = ICON_PLUS;
  newStashBtn.addEventListener("click", () => toggleForm());

  toolbar.append(countEl, newStashBtn, refreshBtn);

  // ---- Formulário "Guardar mudanças" ---------------------------------
  const form = document.createElement("div");
  form.className = "gl-tags-form";
  form.hidden = true;

  const messageInput = document.createElement("input");
  messageInput.type = "text";
  messageInput.className = "gl-tags-form__name";
  messageInput.placeholder = "Mensagem do stash (opcional)";
  messageInput.setAttribute("aria-label", "Mensagem do stash");

  const formActions = document.createElement("div");
  formActions.className = "gl-tags-form__actions";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "gl-btn gl-btn--secondary";
  cancelBtn.textContent = "Cancelar";
  cancelBtn.addEventListener("click", () => closeForm());

  const stashBtn = document.createElement("button");
  stashBtn.type = "button";
  stashBtn.className = "gl-btn";
  stashBtn.textContent = "Guardar mudanças";
  stashBtn.addEventListener("click", () => void pushStash());

  formActions.append(cancelBtn, stashBtn);
  form.append(messageInput, formActions);

  function openForm(): void {
    form.hidden = false;
    newStashBtn.setAttribute("aria-expanded", "true");
    messageInput.focus();
  }

  function closeForm(): void {
    form.hidden = true;
    newStashBtn.setAttribute("aria-expanded", "false");
    messageInput.value = "";
  }

  function toggleForm(): void {
    if (form.hidden) openForm();
    else closeForm();
  }

  let stashing = false;
  async function pushStash(): Promise<void> {
    if (stashing) return;
    stashing = true;
    stashBtn.disabled = true;
    stashBtn.textContent = "Guardando...";
    try {
      const message = messageInput.value.trim();
      await withTimeout(
        repo.stashPush(message || undefined),
        STASH_TIMEOUT_MS,
        "guardar mudanças no stash",
      );
      notifySuccess("Mudanças guardadas no stash.");
      closeForm();
      await reload();
    } catch (err) {
      console.error("[StashesTile] stashPush falhou:", err);
      // Caso mais comum de falha aqui: não tinha nada pra guardar
      // (working dir limpo). O isomorphic-git não documenta um código
      // específico pra isso, então cai no classifyGitError genérico.
      notifyGitError(err);
    } finally {
      stashing = false;
      stashBtn.disabled = false;
      stashBtn.textContent = "Guardar mudanças";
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
      const stashes = await repo.listStashes();
      if (myToken !== renderToken) return;
      render(stashes);
    } catch (err) {
      if (myToken !== renderToken) return;
      console.error("[StashesTile] listStashes falhou:", err);
      tile.setBadge(null);
      countEl.textContent = "erro";
      listEl.innerHTML = "";
      listEl.appendChild(renderCommitEmpty("Não foi possível carregar os stashes."));
    }
  }

  function render(stashes: StashEntry[]): void {
    listEl.innerHTML = "";
    // FIX: faltava o `$` antes de cada `{}` — isso fazia o template
    // literal cair pro texto cru ("( {stashes.length} stash )
    // {stashes.length > 1 ? "es" : ""}"), uma string ~60 caracteres
    // sem quebra que empurrava o sidebar inteiro pra direita.
    countEl.textContent =
      stashes.length === 0
        ? "nenhum"
        : `(${stashes.length} stash${stashes.length > 1 ? "es" : ""})`;
    tile.setBadge(stashes.length ? String(stashes.length) : null);

    if (stashes.length === 0) {
      listEl.appendChild(renderCommitEmpty("Nenhum stash guardado."));
      return;
    }

    for (const entry of stashes) {
      listEl.appendChild(renderStashItem(entry));
    }
  }

  /** Extrai a parte legível da label crua do stash. */
  function extractStashMessage(label: string): string {
    // Remove o prefixo "stash@{N}: "
    const withoutPrefix = label.replace(/^stash@\{\d+\}:\s*/, "").trim();
    if (!withoutPrefix) return "Sem mensagem";

    // Formatos comuns:
    // "WIP on main: 91e7903 feat login"
    // "On dev/login: mensagem personalizada"
    const match = withoutPrefix.match(/^(?:WIP on|On)\s+[^:]+:\s*(.+)$/i);
    if (match && match[1].trim()) {
      return match[1].trim();
    }

    return withoutPrefix;
  }

  function renderStashItem(entry: StashEntry): HTMLLIElement {
    const li = document.createElement("li");
    li.className = "gl-tags-item gl-stash-item";

    const icon = document.createElement("span");
    icon.className = "gl-tags-item__icon";
    icon.innerHTML = ICON_STASH;
    icon.setAttribute("aria-hidden", "true");

    const body = document.createElement("div");
    body.className = "gl-tags-item__body";

    const name = document.createElement("div");
    name.className = "gl-tags-item__name";
    name.textContent = `stash@{${entry.index}}`;

    const meta = document.createElement("div");
    meta.className = "gl-tags-item__meta";
    meta.textContent = extractStashMessage(entry.label);
    meta.title = entry.label; // tooltip com a linha completa original

    body.append(name, meta);

    const actions = document.createElement("div");
    actions.className = "gl-changes-item__actions gl-stash-actions";

    // 1. Pop (Aplicar + remover) — ação principal
    const popBtn = document.createElement("button");
    popBtn.type = "button";
    popBtn.className = "gl-tags-item__action gl-stash-action--primary";
    popBtn.title = "Aplicar e remover da lista (pop)";
    popBtn.setAttribute("aria-label", `Aplicar e remover stash@{${entry.index}}`);
    popBtn.innerHTML = ICON_APPLY;
    popBtn.addEventListener("click", () => void handlePop(entry, li, popBtn));

    // 2. Apply (Aplicar sem remover)
    const applyBtn = document.createElement("button");
    applyBtn.type = "button";
    applyBtn.className = "gl-tags-item__action";
    applyBtn.title = "Aplicar sem remover da lista";
    applyBtn.setAttribute("aria-label", `Aplicar stash@{${entry.index}} (manter na lista)`);
    applyBtn.textContent = "A";
    applyBtn.addEventListener("click", () => void handleApply(entry, li, applyBtn));

    // 3. Drop (Descartar)
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "gl-tags-item__action gl-tags-item__action--delete";
    delBtn.title = "Descartar sem aplicar";
    delBtn.setAttribute("aria-label", `Descartar stash@{${entry.index}}`);
    delBtn.innerHTML = ICON_TRASH;
    delBtn.addEventListener("click", () => void handleDrop(entry, li, delBtn));

    actions.append(popBtn, applyBtn, delBtn);
    li.append(icon, body, actions);
    return li;
  }

  async function handlePop(
    entry: StashEntry,
    li: HTMLLIElement,
    btn: HTMLButtonElement,
  ): Promise<void> {
    const ok = window.confirm(
      `Aplicar stash@{${entry.index}} e remover da lista?\n\n` +
        "Isso sobrescreve o working dir. Se der conflito, o isomorphic-git " +
        "não aborta sozinho — você resolve na mão depois.",
    );
    if (!ok) return;

    li.classList.add("gl-tags-item--busy");
    btn.disabled = true;
    try {
      await withTimeout(
        repo.stashPop(entry.index),
        STASH_TIMEOUT_MS,
        `aplicar e remover stash@{${entry.index}}`,
      );
      notifySuccess("Stash aplicado e removido.");
      await reload();
    } catch (err) {
      li.classList.remove("gl-tags-item--busy");
      btn.disabled = false;
      console.error("[StashesTile] stashPop falhou:", err);
      notifyGitError(err);
    }
  }

  async function handleApply(
    entry: StashEntry,
    li: HTMLLIElement,
    btn: HTMLButtonElement,
  ): Promise<void> {
    const ok = window.confirm(
      `Aplicar stash@{${entry.index}} sem remover da lista?\n\n` +
        "Isso sobrescreve o working dir. Se der conflito, o isomorphic-git " +
        "não aborta sozinho — você resolve na mão depois.",
    );
    if (!ok) return;

    li.classList.add("gl-tags-item--busy");
    btn.disabled = true;
    try {
      await withTimeout(
        repo.stashApply(entry.index),
        STASH_TIMEOUT_MS,
        `aplicar stash@{${entry.index}}`,
      );
      notifySuccess("Stash aplicado (ainda está na lista).");
      await reload();
    } catch (err) {
      li.classList.remove("gl-tags-item--busy");
      btn.disabled = false;
      console.error("[StashesTile] stashApply falhou:", err);
      notifyGitError(err);
    }
  }

  async function handleDrop(
    entry: StashEntry,
    li: HTMLLIElement,
    btn: HTMLButtonElement,
  ): Promise<void> {
    const ok = window.confirm(
      `Descartar stash@{${entry.index}} sem aplicar?\n\nIsso não pode ser desfeito.`,
    );
    if (!ok) return;

    li.classList.add("gl-tags-item--busy");
    btn.disabled = true;
    try {
      await withTimeout(
        repo.stashDrop(entry.index),
        STASH_TIMEOUT_MS,
        `descartar stash@{${entry.index}}`,
      );
      notifySuccess("Stash descartado.");
      await reload();
    } catch (err) {
      li.classList.remove("gl-tags-item--busy");
      btn.disabled = false;
      console.error("[StashesTile] stashDrop falhou:", err);
      notifyError(`Não foi possível descartar stash@{${entry.index}}.`);
    }
  }

  void reload();

return {
  unsubscribe: () => {
    // Invalida qualquer reload() em voo (mesmo padrão de
    // FileHistoryTile/TagsTile/RemoteTile/CommitsTile/BranchTile).
    renderToken++;
  },
  reload,
};
}