// // ui/BranchTile.ts

// import { GitRepo } from "../core/git/gitRepo";
// import { HeadWatcher } from "../core/watchers/HeadWatcher";
// import { Tile } from "./Tile";
// import { createLoading } from "./Loading";
// import { notifyGitError, notifySuccess, notifyWarning } from "./notify";
// import { listWorktrees, type WorktreeFs } from "../core/git/worktrees";
// import { openFileMenu } from "./fileMenu";
// import { askConfirm } from "./confirmDialog";
// import { blockedByUnsaved } from "./unsavedGuard";

// // Rede de segurança: checkoutBranch() delega pro isomorphic-git, que por sua
// // vez delega pro window.fs (bridge SAF via IPC nativa do Acode, uma chamada
// // por arquivo). Se qualquer uma dessas IPCs não responder (documento SAF
// // inválido, storage removido no meio, permissão revogada etc.), a Promise
// // nunca resolve NEM rejeita — e sem isso aqui o label fica preso em
// // "Trocando para X..." pra sempre, sem erro nenhum aparecer.

// const CHECKOUT_TIMEOUT_MS = 100_000;

// function withTimeout<T>(
//   promise: Promise<T>,
//   ms: number,
//   label: string,
// ): Promise<T> {
//   return Promise.race([
//     promise,
//     new Promise<T>((_, reject) =>
//       setTimeout(
//         () =>
//           reject(
//             new Error(
//               `Timed out: ${label} (${(ms / 1000).toFixed(0)}s). The operation may be stuck in a file call, try again.`,
//             ),
//           ),
//         ms,
//       ),
//     ),
//   ]);
// }


// /**
//  * Estado compartilhado entre o mount e as funções que ele cria (checkout E
//  * criação de branch). Passado por parâmetro em vez de viver no módulo
//  * porque:
//  *   - as funções são recriadas a cada renderList (não veem closure do mount)
//  *   - um `let busy` global no módulo vazaria entre montagens de sidebars
//  *     diferentes (troca de pasta)
//  *
//  * `busy` é o guard de reentrada — só uma operação (checkout OU criação) por
//  * vez, mesmo que ticks do HeadWatcher disparem loadAndRender em paralelo.
//  * Criar-e-trocar e um checkout concorrente não podem rodar juntos: os dois
//  * mexem em HEAD/workdir via window.fs, e paralelizar seria uma race no FS.
//  */
// interface CheckoutState {
//   busy: boolean;
// }

// export function mountBranchTile(
//   tile: Tile,
//   repo: GitRepo,
//   headWatcher?: HeadWatcher | null,
// ): () => void {
//   // Token de cancelamento: cada loadAndRender captura um no início e
//   // descarta a resposta se o token mudou antes de resolver. Cobre dois
//   // casos reais:
//   //   1) Troca de pasta durante um listBranches() em voo (Sidebar
//   //      remonta, subscribe antigo ainda dispara, loadAndRender roda
//   //      num tile morto).
//   //   2) Múltiplos ticks do HeadWatcher em sequência rápida (checkout
//   //      + troca de branch por terminal) gerando 3-4 loadAndRender
//   //      concorrentes — só o último pode renderizar.
//   let renderToken = 0;

//   const checkoutState: CheckoutState = { busy: false };

//   const render = () => {
//     void loadAndRender(
//       tile,
//       repo,
//       headWatcher,
//       checkoutState,
//       () => renderToken,
//     );
//   };

//   render();

//   if (!headWatcher) {
//     return () => {
//       renderToken++;
//     };
//   }

//   const unsub = headWatcher.store.subscribe(() => {
//     render();
//   });

//   return () => {
//     renderToken++;
//     unsub();
//   };
// }

// async function loadAndRender(
//   tile: Tile,
//   repo: GitRepo,
//   headWatcher: HeadWatcher | null | undefined,
//   checkoutState: CheckoutState,
//   getToken: () => number,
// ): Promise<void> {
//   const myToken = getToken();

//   tile.setContent(createLoading("Loading branches..."));

//   let branches: string[];
//   let current: string | null;
//   try {
//     [branches, current] = await Promise.all([
//       repo.listBranches(),
//       repo.currentBranch(),
//     ]);
//   } catch (err) {
//     // Resposta obsoleta: descarta sem render nem log.
//     if (myToken !== getToken()) return;
//     console.error("[BranchTile] falha ao carregar branches:", err);
//     // Erro de carregamento é "conteúdo da tile quebrou" — mostra inline
//     // com retry, não toast. Diferente de erro de ação (checkout/criação),
//     // que é pontual e vira toast. A escolha reflete a semântica: load é
//     // estado, ação é evento.
//     tile.setContent(
//       renderError(err, () =>
//         loadAndRender(tile, repo, headWatcher, checkoutState, getToken),
//       ),
//     );
//     return;
//   }

//   // HEAD solto: sem branch atual, a lista sozinha não diz onde se está.
//   const detachedAt = current === null ? await repo.readHeadOid() : "";

//   if (myToken !== getToken()) return; // resposta obsoleta
//   const body = renderTileBody(
//     tile,
//     repo,
//     branches,
//     current,
//     headWatcher,
//     checkoutState,
//     getToken,
//   );
//   if (detachedAt) {
//     const note = document.createElement("p");
//     note.className = "gl-message";
//     note.textContent = `HEAD detached at ${detachedAt.slice(0, 7)}. Tap a branch to go back.`;
//     body.prepend(note);
//   }
//   tile.setContent(body);
// }

// /**
//  * Corpo inteiro da tile: form de "nova branch" + lista (ou mensagem de
//  * lista vazia). Tudo num wrapper só porque o form e a lista compartilham
//  * o mesmo checkoutState — criar uma branch enquanto um checkout está em
//  * voo (ou vice-versa) precisa ser bloqueado visualmente nos dois lugares.
//  */
// function renderTileBody(
//   tile: Tile,
//   repo: GitRepo,
//   branches: string[],
//   current: string | null,
//   headWatcher: HeadWatcher | null | undefined,
//   checkoutState: CheckoutState,
//   getToken: () => number,
// ): HTMLElement {
//   const wrapper = document.createElement("div");
//   wrapper.className = "gl-branch-tile";

//   wrapper.appendChild(
//     renderCreateForm(tile, repo, headWatcher, checkoutState, getToken),
//   );

//   if (branches.length === 0) {
//     const empty = document.createElement("p");
//     empty.className = "gl-message";
//     empty.textContent = "No Branch found.";
//     wrapper.appendChild(empty);
//     return wrapper;
//   }

//   wrapper.appendChild(
//     renderList(
//       tile,
//       repo,
//       branches,
//       current,
//       headWatcher,
//       checkoutState,
//       getToken,
//     ),
//   );
//   return wrapper;
// }

// /**
//  * Botão "+ Nova branch" que expande num form inline (input + confirmar +
//  * cancelar). Sem modal/dialog externo — segue o mesmo padrão 100% DOM que
//  * o resto da Sidebar já usa (ver renderNotARepo/handleInit).
//  */
// function renderCreateForm(
//   tile: Tile,
//   repo: GitRepo,
//   headWatcher: HeadWatcher | null | undefined,
//   checkoutState: CheckoutState,
//   getToken: () => number,
// ): HTMLElement {
//   const wrapper = document.createElement("div");
//   wrapper.className = "gl-branch-create";

//   const toggleBtn = document.createElement("button");
//   toggleBtn.type = "button";
//   toggleBtn.className = "gl-btn gl-btn--secondary gl-branch-create__toggle";
//   toggleBtn.textContent = "New branch";

//   const form = document.createElement("form");
//   form.className = "gl-branch-create__form";
//   form.hidden = true;

//   const input = document.createElement("input");
//   input.type = "text";
//   input.className = "gl-branch-create__input";
//   input.placeholder = "branch-name";
//   input.autocomplete = "off";
//   input.spellcheck = false;

//   const actions = document.createElement("div");
//   actions.className = "gl-branch-create__actions";

//   const confirmBtn = document.createElement("button");
//   confirmBtn.type = "submit";
//   confirmBtn.className = "gl-btn gl-btn--primary";
//   confirmBtn.textContent = "Create";

//   const cancelBtn = document.createElement("button");
//   cancelBtn.type = "button";
//   cancelBtn.className = "gl-btn gl-btn--secondary";
//   cancelBtn.textContent = "Cancel";

//   actions.append(confirmBtn, cancelBtn);
//   form.append(input, actions);
//   wrapper.append(toggleBtn, form);

//   const showForm = () => {
//     toggleBtn.hidden = true;
//     form.hidden = false;
//     input.value = "";
//     input.focus();
//   };

//   const hideForm = () => {
//     form.hidden = true;
//     toggleBtn.hidden = false;
//   };

//   toggleBtn.addEventListener("click", showForm);
//   cancelBtn.addEventListener("click", hideForm);

//   form.addEventListener("submit", (e) => {
//     e.preventDefault();
//     const name = input.value.trim();
//     if (!name) return;
//     void handleCreate(name);
//   });

//   async function handleCreate(name: string): Promise<void> {
//     // Mesmo guard de reentrada do checkout — criar-e-trocar concorrente
//     // com um checkout em voo não é seguro (os dois mexem em HEAD/workdir).
//     if (checkoutState.busy) return;
//     checkoutState.busy = true;

//     input.disabled = true;
//     confirmBtn.disabled = true;
//     cancelBtn.disabled = true;
//     const previousLabel = confirmBtn.textContent;
//     confirmBtn.textContent = "Creating...";

//     try {
//       // checkout: true — cria já trocando pra branch nova, equivalente a
//       // `git checkout -b`. Sem onProgress/timeout aqui: diferente do
//       // checkout entre branches existentes, git.branch() só grava uma ref
//       // nova apontando pro commit atual — não reescreve o workdir arquivo
//       // por arquivo, então não tem a mesma exposição a uma IPC do SAF
//       // travada que justifica o withTimeout no checkout().
//       await repo.createBranch(name, true);

//       // Mesmo mecanismo do checkout(): o HeadWatcher detecta o HEAD novo
//       // e re-renderiza a tile sozinho (o que já fecha este form, já que o
//       // wrapper inteiro é substituído) — só forçamos um tick() pra não
//       // esperar o próximo poll.
//       await headWatcher?.tick();
//       if (!headWatcher) {
//         await loadAndRender(tile, repo, headWatcher, checkoutState, getToken);
//       }
//     } catch (err) {
//       input.disabled = false;
//       confirmBtn.disabled = false;
//       cancelBtn.disabled = false;
//       confirmBtn.textContent = previousLabel;
//       // fallbackMessage só entra se o .code não for um dos conhecidos em
//       // gitErrors.ts — AlreadyExistsError (nome duplicado) já tem mensagem
//       // traduzida própria e continua aparecendo normalmente.
//       notifyGitError(err, `Could not create branch "${name}"`);
//     } finally {
//       checkoutState.busy = false;
//     }
//   }

//   return wrapper;
// }

// function renderList(
//   tile: Tile,
//   repo: GitRepo,
//   branches: string[],
//   current: string | null,
//   headWatcher: HeadWatcher | null | undefined,
//   checkoutState: CheckoutState,
//   getToken: () => number,
// ): HTMLElement {
//   const list = document.createElement("ul");
//   list.className = "gl-branch-list";

//   for (const name of branches) {
//     const isCurrent = name === current;

//     const item = document.createElement("li");
//     item.className =
//       "gl-branch-item" + (isCurrent ? " gl-branch-item--current" : "");
//     item.setAttribute("role", isCurrent ? "presentation" : "button");
//     item.tabIndex = isCurrent ? -1 : 0;

//     const dot = document.createElement("span");
//     dot.className = "gl-branch-item__dot";
//     dot.setAttribute("aria-hidden", "true");
//     item.appendChild(dot);

//     const label = document.createElement("span");
//     label.className = "gl-branch-item__label";
//     label.textContent = name;
//     item.appendChild(label);

//     if (isCurrent) {
//       const badge = document.createElement("span");
//       badge.className = "gl-branch-item__badge";
//       badge.textContent = "current";
//       item.appendChild(badge);
//     } else {
//       const activate = () =>
//         void checkout(
//           tile,
//           repo,
//           name,
//           item,
//           list,
//           headWatcher,
//           checkoutState,
//           getToken,
//         );
//       item.addEventListener("click", activate);
//       item.addEventListener("keydown", (e) => {
//         if (e.key === "Enter" || e.key === " ") {
//           e.preventDefault();
//           activate();
//         }
//       });

//       const more = document.createElement("button");
//       more.type = "button";
//       more.className = "gl-branch-item__more";
//       more.textContent = "⋮";
//       more.setAttribute("aria-label", `Actions for branch ${name}`);
//       more.addEventListener("keydown", (e) => e.stopPropagation());
//       more.addEventListener("click", (e) => {
//         e.stopPropagation(); // o toque no item faz checkout
//         openFileMenu(more, [
//           {
//             label: "Delete branch",
//             run: () =>
//               void removeBranch(tile, repo, name, headWatcher, checkoutState, getToken),
//           },
//         ]);
//       });
//       item.appendChild(more);
//     }

//     list.appendChild(item);
//   }

//   return list;
// }

// async function removeBranch(
//   tile: Tile,
//   repo: GitRepo,
//   name: string,
//   headWatcher: HeadWatcher | null | undefined,
//   checkoutState: CheckoutState,
//   getToken: () => number,
// ): Promise<void> {
//   if (checkoutState.busy) return;
//   checkoutState.busy = true;
//   try {
//     // Como o Git: branch em uso por um worktree não pode ser apagada.
//     // Se a leitura falhar, cai no catch e nada é apagado.
//     const others = (
//       await listWorktrees(window.fs.promises as unknown as WorktreeFs, repo.dir)
//     ).filter((w) => !w.isMain);
//     const inUse = others.find((w) => !w.broken && !w.detached && w.ref === name);
//     if (inUse) {
//       notifyWarning(
//         `Branch ${name} is checked out in worktree ${inUse.name}. Remove the worktree first.`,
//       );
//       return;
//     }
//     const broken = others.find((w) => w.broken);
//     if (broken) {
//       notifyWarning(
//         `Could not read worktree ${broken.name}. Run "git worktree prune" and try again.`,
//       );
//       return;
//     }

//     // Se não der para conferir, trata como não mesclada.
//     const merged = await repo.isMergedIntoHead(name).catch(() => false);
//     const question = merged
//       ? `Delete branch ${name}?`
//       : `Branch ${name} has commits that are not in the current branch. They may be lost. Delete anyway?`;
//     if (!(await askConfirm("Delete branch", question))) return;
//     await repo.deleteBranch(name);
//     notifySuccess(`Branch ${name} deleted.`);
//     await loadAndRender(tile, repo, headWatcher, checkoutState, getToken);
//   } catch (err) {
//     notifyGitError(err, `Could not delete branch "${name}"`);
//   } finally {
//     checkoutState.busy = false;
//   }
// }

// async function checkout(
//   tile: Tile,
//   repo: GitRepo,
//   branchName: string,
//   item: HTMLLIElement,
//   list: HTMLUListElement,
//   headWatcher: HeadWatcher | null | undefined,
//   checkoutState: CheckoutState,
//   getToken: () => number,
// ): Promise<void> {
//   // Guard de reentrada: um segundo clique durante o checkout (ou uma
//   // criação de branch em voo) é descartado silenciosamente. Não damos
//   // feedback ("já está trocando") porque a UI já mostra o estado da
//   // operação em andamento — toast extra seria ruído.
//   if (checkoutState.busy) return;
//   if (blockedByUnsaved(repo.dir)) return;
//   checkoutState.busy = true;

//   list.classList.add("gl-branch-list--busy");
//   const labelEl = item.querySelector<HTMLSpanElement>(".gl-branch-item__label");
//   const previousLabel = labelEl?.textContent ?? branchName;
//   if (labelEl) labelEl.textContent = `Switching to ${branchName}...`;

//   // Depois que desistimos da operação (timeout ou qualquer erro), a Promise
//   // REAL do git.checkout() pode continuar rodando em background — não temos
//   // como cancelá-la. Sem essa flag, o onProgress dela continua chamado
//   // depois do catch e reescreve labelEl de volta pra "Trocando...",
//   // desfazendo o reset visual pra sempre (era exatamente isso que prendia
//   // o item mesmo após o timeout disparar e logar o erro).
//   let stale = false;

//   try {
//     await withTimeout(
//       repo.checkoutBranch(branchName, (event) => {
//         if (stale || !labelEl) return;
//         // Escrita passa pelo SAF (window.fs) — cada arquivo é uma IPC, então
//         // em branches com muitos arquivos divergentes isso pode levar um
//         // tempo real. Mostrar loaded/total evita que pareça travado.
//         const pct =
//           event.total && event.total > 0
//             ? ` (${event.loaded}/${event.total})`
//             : "";
//         labelEl.textContent = `Switching to ${branchName}...${pct}`;
//       }),
//       CHECKOUT_TIMEOUT_MS,
//       `switch to "${branchName}"`,
//     );

//     // Não chamamos loadAndRender aqui de novo: o HeadWatcher (mesmo
//     // headWatcher que já está inscrito via mountBranchTile) vai detectar
//     // o HEAD novo e disparar o reload sozinho. Só forçamos um tick()
//     // imediato pra não esperar até intervalMs (2500ms) do próximo poll —
//     // exatamente o mesmo mecanismo usado no onSelected/refreshHeadNow.
//     await headWatcher?.tick();

//     // Fallback defensivo: se por algum motivo não há headWatcher (ex.:
//     // sidebar ainda não montou um, ou testes), garante que a lista
//     // atualiza mesmo assim. loadAndRender já checa o token por dentro,
//     // então não precisa duplicar a checagem aqui.
//     if (!headWatcher) {
//       await loadAndRender(tile, repo, headWatcher, checkoutState, getToken);
//     }
//   } catch (err) {
//     // Trava o onProgress da Promise fantasma AGORA, antes de qualquer outra
//     // coisa — é isso que impede ela de sobrescrever o reset abaixo quando
//     // (se) ela chamar onProgress de novo mais tarde.
//     stale = true;

//     // Só mexe no DOM se os nós ainda estão vivos. Um tick do HeadWatcher
//     // pode ter re-renderizado a lista durante o checkout — nesse caso
//     // `item`/`list` são órfãos e mutá-los é inofensivo, mas `isConnected`
//     // evita "consertar" o nó errado e deixa explícito que sabemos do caso.
//     if (item.isConnected) {
//       list.classList.remove("gl-branch-list--busy");
//       if (labelEl?.isConnected) labelEl.textContent = previousLabel;
//     }

//     // Se o erro foi timeout (comum quando uma IPC SAF trava), o checkout
//     // original CONTINUA rodando em background — não temos como cancelar
//     // a Promise do isomorphic-git. Quando ele eventualmente completar,
//     // o HEAD vai ter mudado mas não teremos chamado tick() (caímos no
//     // catch). Forçar um tick aqui fecha o gap: se o checkout fantasma
//     // terminou, o HeadWatcher detecta agora; se não, o tick é no-op e o
//     // próximo poll (2500ms) resolve.
//     void headWatcher?.tick();

//     // Erro de ação vira toast (pontual, o usuário quer saber na hora).
//     // Diferente do erro de load, que é inline na tile com retry.
//     notifyGitError(err);
//   } finally {
//     checkoutState.busy = false;
//   }
// }

// function renderError(err: unknown, onRetry: () => void): HTMLElement {
//   const wrapper = document.createElement("div");
//   wrapper.className = "gl-branch-error";

//   const message = document.createElement("p");
//   message.className = "gl-message gl-message--error";
//   const text = err instanceof Error ? err.message : String(err);
//   message.textContent = `⚠️ Error loading branches: ${text}`;
//   wrapper.appendChild(message);

//   const retryBtn = document.createElement("button");
//   retryBtn.type = "button";
//   retryBtn.className = "gl-btn gl-btn--secondary";
//   retryBtn.textContent = "Try again";
//   retryBtn.addEventListener("click", onRetry);
//   wrapper.appendChild(retryBtn);

//   return wrapper;
// }


// ui/BranchTile.ts

import { GitRepo } from "../core/git/gitRepo";
import { HeadWatcher } from "../core/watchers/HeadWatcher";
import { Tile } from "./Tile";
import { createLoading } from "./Loading";
import { notifyGitError, notifySuccess, notifyWarning } from "./notify";
import { listWorktrees, type WorktreeFs } from "../core/git/worktrees";
import { openFileMenu } from "./fileMenu";
import { askConfirm } from "./confirmDialog";
import { blockedByUnsaved } from "./unsavedGuard";
import { ICON_BRANCH, ICON_CHECK, ICON_CHEVRON_CLOSED } from "./icons";

const CHECKOUT_TIMEOUT_MS = 100_000;

function withTimeout<T>(
  promise: Promise<T>,
  ms: number,
  label: string,
): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(
        () =>
          reject(
            new Error(
              `Timed out: ${label} (${(ms / 1000).toFixed(0)}s). The operation may be stuck in a file call, try again.`,
            ),
          ),
        ms,
      ),
    ),
  ]);
}

interface CheckoutState {
  busy: boolean;
}

function iconSpan(svg: string, className: string): HTMLElement {
  const span = document.createElement("span");
  span.className = className;
  span.innerHTML = svg;
  return span;
}

export function mountBranchTile(
  tile: Tile,
  repo: GitRepo,
  headWatcher?: HeadWatcher | null,
): () => void {
  let renderToken = 0;
  const checkoutState: CheckoutState = { busy: false };

  const render = () => {
    void loadAndRender(
      tile,
      repo,
      headWatcher,
      checkoutState,
      () => renderToken,
    );
  };

  render();

  if (!headWatcher) {
    return () => {
      renderToken++;
    };
  }

  const unsub = headWatcher.store.subscribe(() => {
    render();
  });

  return () => {
    renderToken++;
    unsub();
  };
}

async function loadAndRender(
  tile: Tile,
  repo: GitRepo,
  headWatcher: HeadWatcher | null | undefined,
  checkoutState: CheckoutState,
  getToken: () => number,
): Promise<void> {
  const myToken = getToken();

  tile.setContent(createLoading("Loading branches..."));

  let branches: string[];
  let current: string | null;
  try {
    [branches, current] = await Promise.all([
      repo.listBranches(),
      repo.currentBranch(),
    ]);
  } catch (err) {
    if (myToken !== getToken()) return;
    console.error("[BranchTile] failed to load branches:", err);
    tile.setContent(
      renderError(err, () =>
        loadAndRender(tile, repo, headWatcher, checkoutState, getToken),
      ),
    );
    return;
  }

  const detachedAt = current === null ? await repo.readHeadOid() : "";

  if (myToken !== getToken()) return;
  const body = renderTileBody(
    tile,
    repo,
    branches,
    current,
    headWatcher,
    checkoutState,
    getToken,
  );
  if (detachedAt) {
    const note = document.createElement("p");
    note.className = "gl-message";
    note.textContent = `HEAD detached at ${detachedAt.slice(0, 7)}. Tap a branch to go back.`;
    body.prepend(note);
  }
  tile.setContent(body);
}

function renderTileBody(
  tile: Tile,
  repo: GitRepo,
  branches: string[],
  current: string | null,
  headWatcher: HeadWatcher | null | undefined,
  checkoutState: CheckoutState,
  getToken: () => number,
): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.className = "gl-branch-tile";

  wrapper.appendChild(
    renderCreateForm(tile, repo, headWatcher, checkoutState, getToken),
  );

  if (branches.length === 0) {
    const empty = document.createElement("p");
    empty.className = "gl-message";
    empty.textContent = "No branch found.";
    wrapper.appendChild(empty);
    return wrapper;
  }

  wrapper.appendChild(
    renderList(
      tile,
      repo,
      branches,
      current,
      headWatcher,
      checkoutState,
      getToken,
    ),
  );
  return wrapper;
}

function renderCreateForm(
  tile: Tile,
  repo: GitRepo,
  headWatcher: HeadWatcher | null | undefined,
  checkoutState: CheckoutState,
  getToken: () => number,
): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.className = "gl-branch-create";

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "gl-btn gl-btn--secondary gl-branch-create__toggle";
  toggleBtn.textContent = "New branch";

  const form = document.createElement("form");
  form.className = "gl-branch-create__form";
  form.hidden = true;

  const input = document.createElement("input");
  input.type = "text";
  input.className = "gl-branch-create__input";
  input.placeholder = "branch-name";
  input.autocomplete = "off";
  input.spellcheck = false;

  const actions = document.createElement("div");
  actions.className = "gl-branch-create__actions";

  const confirmBtn = document.createElement("button");
  confirmBtn.type = "submit";
  confirmBtn.className = "gl-btn gl-btn--primary";
  confirmBtn.textContent = "Create";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "gl-btn gl-btn--secondary";
  cancelBtn.textContent = "Cancel";

  actions.append(confirmBtn, cancelBtn);
  form.append(input, actions);
  wrapper.append(toggleBtn, form);

  const showForm = () => {
    toggleBtn.hidden = true;
    form.hidden = false;
    input.value = "";
    input.focus();
  };

  const hideForm = () => {
    form.hidden = true;
    toggleBtn.hidden = false;
  };

  toggleBtn.addEventListener("click", showForm);
  cancelBtn.addEventListener("click", hideForm);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) return;
    void handleCreate(name);
  });

  async function handleCreate(name: string): Promise<void> {
    if (checkoutState.busy) return;
    checkoutState.busy = true;

    input.disabled = true;
    confirmBtn.disabled = true;
    cancelBtn.disabled = true;
    const previousLabel = confirmBtn.textContent;
    confirmBtn.textContent = "Creating...";

    try {
      await repo.createBranch(name, true);
      await headWatcher?.tick();
      if (!headWatcher) {
        await loadAndRender(tile, repo, headWatcher, checkoutState, getToken);
      }
    } catch (err) {
      input.disabled = false;
      confirmBtn.disabled = false;
      cancelBtn.disabled = false;
      confirmBtn.textContent = previousLabel;
      notifyGitError(err, `Could not create branch "${name}"`);
    } finally {
      checkoutState.busy = false;
    }
  }

  return wrapper;
}

function renderList(
  tile: Tile,
  repo: GitRepo,
  branches: string[],
  current: string | null,
  headWatcher: HeadWatcher | null | undefined,
  checkoutState: CheckoutState,
  getToken: () => number,
): HTMLElement {
  const section = document.createElement("div");
  section.className = "gl-branch-section";

  const header = document.createElement("div");
  header.className = "gl-branch-section__header";
  header.append(
    iconSpan(ICON_BRANCH, "gl-branch-section__icon"),
    Object.assign(document.createElement("span"), {
      className: "gl-branch-section__title",
      textContent: `BRANCHES (${branches.length})`,
    }),
  );
  section.appendChild(header);

  const list = document.createElement("ul");
  list.className = "gl-branch-list";

  for (const name of branches) {
    const isCurrent = name === current;

    const item = document.createElement("li");
    item.className =
      "gl-branch-item" + (isCurrent ? " gl-branch-item--current" : "");
    item.dataset.active = String(isCurrent);
    item.setAttribute("role", isCurrent ? "presentation" : "button");
    item.tabIndex = isCurrent ? -1 : 0;

    const row = document.createElement("div");
    row.className = "gl-branch-item__row";

    row.append(
      iconSpan(ICON_CHEVRON_CLOSED, "gl-branch-item__chevron"),
      iconSpan(isCurrent ? ICON_CHECK : ICON_BRANCH, "gl-branch-item__icon"),
    );

    const label = document.createElement("span");
    label.className = "gl-branch-item__label";
    label.textContent = name;
    row.appendChild(label);

    if (!isCurrent) {
      const more = document.createElement("button");
      more.type = "button";
      more.className = "gl-branch-item__more";
      more.textContent = "⋮";
      more.setAttribute("aria-label", `Actions for branch ${name}`);
      more.addEventListener("keydown", (e) => e.stopPropagation());
      more.addEventListener("click", (e) => {
        e.stopPropagation();
        openFileMenu(more, [
          {
            label: "Delete branch",
            run: () =>
              void removeBranch(
                tile,
                repo,
                name,
                headWatcher,
                checkoutState,
                getToken,
              ),
          },
        ]);
      });
      row.appendChild(more);
    }

    item.appendChild(row);

    if (!isCurrent) {
      const activate = () =>
        void checkout(
          tile,
          repo,
          name,
          item,
          list,
          headWatcher,
          checkoutState,
          getToken,
        );
      row.addEventListener("click", activate);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    }

    list.appendChild(item);
  }

  section.appendChild(list);
  return section;
}

async function removeBranch(
  tile: Tile,
  repo: GitRepo,
  name: string,
  headWatcher: HeadWatcher | null | undefined,
  checkoutState: CheckoutState,
  getToken: () => number,
): Promise<void> {
  if (checkoutState.busy) return;
  checkoutState.busy = true;
  try {
    const others = (
      await listWorktrees(window.fs.promises as unknown as WorktreeFs, repo.dir)
    ).filter((w) => !w.isMain);
    const inUse = others.find((w) => !w.broken && !w.detached && w.ref === name);
    if (inUse) {
      notifyWarning(
        `Branch ${name} is checked out in worktree ${inUse.name}. Remove the worktree first.`,
      );
      return;
    }
    const broken = others.find((w) => w.broken);
    if (broken) {
      notifyWarning(
        `Could not read worktree ${broken.name}. Run "git worktree prune" and try again.`,
      );
      return;
    }

    const merged = await repo.isMergedIntoHead(name).catch(() => false);
    const question = merged
      ? `Delete branch ${name}?`
      : `Branch ${name} has commits that are not in the current branch. They may be lost. Delete anyway?`;
    if (!(await askConfirm("Delete branch", question))) return;
    await repo.deleteBranch(name);
    notifySuccess(`Branch ${name} deleted.`);
    await loadAndRender(tile, repo, headWatcher, checkoutState, getToken);
  } catch (err) {
    notifyGitError(err, `Could not delete branch "${name}"`);
  } finally {
    checkoutState.busy = false;
  }
}

async function checkout(
  tile: Tile,
  repo: GitRepo,
  branchName: string,
  item: HTMLLIElement,
  list: HTMLUListElement,
  headWatcher: HeadWatcher | null | undefined,
  checkoutState: CheckoutState,
  getToken: () => number,
): Promise<void> {
  if (checkoutState.busy) return;
  if (blockedByUnsaved(repo.dir)) return;
  checkoutState.busy = true;

  list.classList.add("gl-branch-list--busy");
  const labelEl = item.querySelector<HTMLSpanElement>(".gl-branch-item__label");
  const previousLabel = labelEl?.textContent ?? branchName;
  if (labelEl) labelEl.textContent = `Switching to ${branchName}...`;

  let stale = false;

  try {
    await withTimeout(
      repo.checkoutBranch(branchName, (event) => {
        if (stale || !labelEl) return;
        const pct =
          event.total && event.total > 0
            ? ` (${event.loaded}/${event.total})`
            : "";
        labelEl.textContent = `Switching to ${branchName}...${pct}`;
      }),
      CHECKOUT_TIMEOUT_MS,
      `switch to "${branchName}"`,
    );

    await headWatcher?.tick();

    if (!headWatcher) {
      await loadAndRender(tile, repo, headWatcher, checkoutState, getToken);
    }
  } catch (err) {
    stale = true;

    if (item.isConnected) {
      list.classList.remove("gl-branch-list--busy");
      if (labelEl?.isConnected) labelEl.textContent = previousLabel;
    }

    void headWatcher?.tick();
    notifyGitError(err);
  } finally {
    checkoutState.busy = false;
  }
}

function renderError(err: unknown, onRetry: () => void): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.className = "gl-branch-error";

  const message = document.createElement("p");
  message.className = "gl-message gl-message--error";
  const text = err instanceof Error ? err.message : String(err);
  message.textContent = `⚠️ Error loading branches: ${text}`;
  wrapper.appendChild(message);

  const retryBtn = document.createElement("button");
  retryBtn.type = "button";
  retryBtn.className = "gl-btn gl-btn--secondary";
  retryBtn.textContent = "Try again";
  retryBtn.addEventListener("click", onRetry);
  wrapper.appendChild(retryBtn);

  return wrapper;
}