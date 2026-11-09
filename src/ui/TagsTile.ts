// ui/TagsTile.ts
//
// Lista de tags locais do repositório. Cada linha mostra:
//   - 🏷 nome da tag (destaque)
//   - hash curto + mensagem do commit alvo
//   - ação de deletar (com confirm)
//
// Criação: `GitRepo.createTag` já resolve os dois casos (lightweight
// via writeRef, annotated via git.tag) com a inversão de nomes da API
// do isomorphic-git documentada lá — não tem mais nada "confuso" a
// validar, então o formulário de criação abaixo assume que funciona.


import { Tile } from "./Tile";
import { GitRepo, type TagInfo, type CommitInfo } from "../core/git/gitRepo";
import { createLoading } from "./Loading";
import {
  renderCommitEmpty,
  formatRelativeTime,
} from "./commitItem";
import {
  notifyError,
  notifySuccess,
  notifyGitError,
  notifyWarning,
} from "./notify";
import { ICON_TAG, ICON_TRASH } from "./icons";

export interface TagsTileHandle {
  unsubscribe: () => void;
  reload: () => Promise<void>;
}

export function mountTagsTile(
  tile: Tile,
  repo: GitRepo,
): TagsTileHandle {
  const wrapper = document.createElement("div");
  wrapper.className = "gl-tags";

  // Toolbar com contagem + botão de refresh
  const toolbar = document.createElement("div");
  toolbar.className = "gl-tags-toolbar";

  const countEl = document.createElement("span");
  countEl.className = "gl-tags-toolbar__count";
  countEl.textContent = "—";

  const refreshBtn = document.createElement("button");
  refreshBtn.type = "button";
  refreshBtn.className = "gl-tags-toolbar__btn";
  refreshBtn.title = "Recarregar tags";
  refreshBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6"/><path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>`;
  refreshBtn.addEventListener("click", () => void reload());

  const newTagBtn = document.createElement("button");
  newTagBtn.type = "button";
  newTagBtn.className = "gl-tags-toolbar__btn";
  newTagBtn.title = "Nova tag";
  newTagBtn.setAttribute("aria-label", "Nova tag");
  newTagBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>`;
  newTagBtn.setAttribute("aria-expanded", "false");
  newTagBtn.addEventListener("click", () => toggleForm());

  toolbar.append(countEl, newTagBtn, refreshBtn);

  // ---- Formulário "Nova tag" (escondido por padrão) ----------------
  // Mesmo padrão de validação/busy do CommitTile: valida antes de
  // chamar o repo, desabilita o botão durante a chamada, e re-checa
  // o author na hora (pode ter sido apagado externamente desde que o
  // formulário abriu).
  const form = document.createElement("div");
  form.className = "gl-tags-form";
  form.hidden = true;

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.className = "gl-tags-form__name";
  nameInput.placeholder = "Nome da tag (ex.: v1.0.0)";
  nameInput.setAttribute("aria-label", "Nome da tag");

  const annotatedLabel = document.createElement("label");
  annotatedLabel.className = "gl-tags-form__checkbox";

  const annotatedCheckbox = document.createElement("input");
  annotatedCheckbox.type = "checkbox";

  const annotatedText = document.createElement("span");
  annotatedText.textContent = "Anotada (com mensagem)";
  annotatedLabel.append(annotatedCheckbox, annotatedText);

  const messageTextarea = document.createElement("textarea");
  messageTextarea.className = "gl-tags-form__message";
  messageTextarea.placeholder = "Mensagem da tag...";
  messageTextarea.rows = 3;
  messageTextarea.hidden = true;
  messageTextarea.setAttribute("aria-label", "Mensagem da tag");

  annotatedCheckbox.addEventListener("change", () => {
    messageTextarea.hidden = !annotatedCheckbox.checked;
    if (annotatedCheckbox.checked) messageTextarea.focus();
  });

  const formActions = document.createElement("div");
  formActions.className = "gl-tags-form__actions";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "gl-btn gl-btn--secondary";
  cancelBtn.textContent = "Cancelar";
  cancelBtn.addEventListener("click", () => closeForm());

  const createBtn = document.createElement("button");
  createBtn.type = "button";
  createBtn.className = "gl-btn";
  createBtn.textContent = "Criar tag";
  createBtn.addEventListener("click", () => void createTag());

  formActions.append(cancelBtn, createBtn);

  // FIX: indentação e ordem — nome primeiro, depois checkbox, depois mensagem.
  form.append(nameInput, annotatedLabel, messageTextarea, formActions);

  function openForm(): void {
    form.hidden = false;
    newTagBtn.setAttribute("aria-expanded", "true");
    nameInput.focus();
  }

  function closeForm(): void {
    form.hidden = true;
    newTagBtn.setAttribute("aria-expanded", "false");
    nameInput.value = "";
    messageTextarea.value = "";
    annotatedCheckbox.checked = false;
    messageTextarea.hidden = true;
    // FIX: devolve o foco ao botão que abriu o form (a11y).
    newTagBtn.focus();
  }

  function toggleForm(): void {
    if (form.hidden) openForm();
    else closeForm();
  }

  // FIX: validação mais próxima da regra real do git (check-ref-format).
  // Não substitui a validação do isomorphic-git, mas cobre os casos que
  // o usuário mais provavelmente vai digitar errado.
  function validateTagName(name: string): string | null {
    if (!name) return "Escreva um nome pra tag.";
    if (name === "@") return "Nome de tag inválido.";
    if (name.startsWith("-")) return "Nome de tag não pode começar com \"-\".";
    if (name.startsWith("/") || name.endsWith("/")) {
      return "Nome de tag não pode começar nem terminar com \"/\".";
    }
    if (name.endsWith(".")) return "Nome de tag não pode terminar com \".\".";
    if (name.includes("..")) return "Nome de tag não pode conter \"..\".";
    if (name.includes("@{")) return "Nome de tag não pode conter \"@{\".";
    if (/\s/.test(name)) return "Nome de tag não pode conter espaços.";
    if (/[~^:?*\\[\]]/.test(name)) {
      return "Nome de tag inválido: sem ~ ^ : ? * [ ] \\ .";
    }
    // Cada componente separado por "/" não pode terminar em ".lock".
    for (const part of name.split("/")) {
      if (part.endsWith(".lock")) {
        return "Componente de nome não pode terminar com \".lock\".";
      }
    }
    return null;
  }

  let creatingTag = false;
  async function createTag(): Promise<void> {
    if (creatingTag) return;

    const name = nameInput.value.trim();
    const nameError = validateTagName(name);
    if (nameError) {
      notifyWarning(nameError);
      return;
    }

    const annotated = annotatedCheckbox.checked;
    const message = messageTextarea.value.trim();
    if (annotated && !message) {
      notifyWarning("Tag anotada precisa de uma mensagem.");
      return;
    }

    // Author só é obrigatório pra tag anotada (precisa de `tagger`);
    // lightweight não usa author nenhum.
    let tagger: Awaited<ReturnType<typeof repo.getAuthor>> = null;
    if (annotated) {
      tagger = await repo.getAuthor();
      if (!tagger) {
        notifyWarning(
          "Configure o autor (nome + email) antes de criar uma tag anotada.",
        );
        return;
      }
    }

    creatingTag = true;
    createBtn.disabled = true;
    createBtn.textContent = "Criando...";
    try {
      await repo.createTag({
        name,
        annotated,
        message: annotated ? message : undefined,
        tagger: tagger ?? undefined,
      });
      notifySuccess(`Tag "${name}" criada.`);
      closeForm();
      await reload();
    } catch (err) {
      // FIX: o catch estava vazio — o usuário não recebia nenhum feedback.
      console.error("[TagsTile] createTag falhou:", err);
      notifyGitError(err, `Não foi possível criar a tag "${name}".`);
    } finally {
      creatingTag = false;
      createBtn.disabled = false;
      createBtn.textContent = "Criar tag";
    }
  }

  const listEl = document.createElement("ul");
  listEl.className = "gl-tags-list";

  wrapper.append(toolbar, form, listEl);
  tile.setContent(wrapper);

  // Token de cancelamento: se reload() for chamado 2x rápido, o resultado
  // antigo não pode sobrescrever o novo. Mesmo padrão do FileHistoryTile.
  let renderToken = 0;

  async function reload(): Promise<void> {
    const myToken = ++renderToken;

    listEl.innerHTML = "";
    listEl.appendChild(createLoading("Carregando tags..."));

    try {
      const tags = await repo.listTags();
      if (myToken !== renderToken) return;

      // Pega o commit alvo de cada tag pra mostrar mensagem/autor. Faz
      // em paralelo, mas limitado — repos com 500 tags não podem disparar
      // 500 getCommit simultâneos.
      const commitsByOid = await loadCommitsForTags(repo, tags);
      if (myToken !== renderToken) return;

      render(tags, commitsByOid);
    } catch (err) {
      if (myToken !== renderToken) return;
      console.error("[TagsTile] listTags falhou:", err);
      tile.setBadge(null);
      countEl.textContent = "erro";
      listEl.innerHTML = "";
      listEl.appendChild(renderCommitEmpty("Não foi possível carregar as tags."));
    }
  }

  function render(
    tags: TagInfo[],
    commitsByOid: Map<string, CommitInfo>,
  ): void {
    listEl.innerHTML = "";
    countEl.textContent = tags.length === 0
      ? "nenhuma"
      : `${tags.length} tag${tags.length > 1 ? "s" : ""}`;
    tile.setBadge(tags.length ? String(tags.length) : null);

    if (tags.length === 0) {
      listEl.appendChild(renderCommitEmpty("Nenhuma tag neste repositório."));
      return;
    }

    // Ordena por data do commit alvo (mais recente primeiro); tags
    // órfãs (commit não carregado) vão pro fim em ordem alfabética.
    const sorted = [...tags].sort((a, b) => {
      const ca = commitsByOid.get(a.oid);
      const cb = commitsByOid.get(b.oid);
      if (ca && cb) return cb.author.timestamp - ca.author.timestamp;
      if (ca) return -1;
      if (cb) return 1;
      return a.name.localeCompare(b.name);
    });

    for (const tag of sorted) {
      listEl.appendChild(renderTagItem(tag, commitsByOid.get(tag.oid)));
    }
  }

  function renderTagItem(
    tag: TagInfo,
    commit: CommitInfo | undefined,
  ): HTMLLIElement {
    const li = document.createElement("li");
    li.className = "gl-tags-item";

    const icon = document.createElement("span");
    icon.className = "gl-tags-item__icon";
    icon.innerHTML = ICON_TAG;
    icon.setAttribute("aria-hidden", "true");

    const body = document.createElement("div");
    body.className = "gl-tags-item__body";

    const name = document.createElement("div");
    name.className = "gl-tags-item__name";
    name.textContent = tag.name;

    const meta = document.createElement("div");
    meta.className = "gl-tags-item__meta";
    if (commit) {
      const msg = commit.message.split("\n")[0];
      meta.textContent = `${tag.oid.slice(0, 7)} · ${msg} · ${formatRelativeTime(commit.author.timestamp)}`;
      meta.title = `${commit.author.name} <${commit.author.email}>\n${commit.message}`;
    } else {
      meta.textContent = tag.oid.slice(0, 7);
      meta.title = "Commit alvo não pôde ser carregado";
    }

    body.append(name, meta);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "gl-tags-item__action gl-tags-item__action--delete";
    delBtn.title = `Deletar tag "${tag.name}"`;
    delBtn.setAttribute("aria-label", `Deletar tag ${tag.name}`);
    delBtn.innerHTML = ICON_TRASH;
    delBtn.addEventListener("click", () => void handleDelete(tag, li, delBtn));

    li.append(icon, body, delBtn);
    return li;
  }

  async function handleDelete(
    tag: TagInfo,
    li: HTMLLIElement,
    btn: HTMLButtonElement,
  ): Promise<void> {
    // Acode expõe `window.confirm` nativo, mas ele bloqueia a UI thread
    // e é feio. Por ora usamos confirm() mesmo — refatorar pra um modal
    // próprio fica pra quando tivermos mais ações destrutivas (discard
    // de tags, delete de branch) que justifiquem o componente.
    const ok = window.confirm(`Deletar a tag "${tag.name}"?`);
    if (!ok) return;

    li.classList.add("gl-tags-item--busy");
    btn.disabled = true;

    try {
      await repo.deleteTag(tag.name);
      notifySuccess(`Tag "${tag.name}" deletada.`);
      await reload();
    } catch (err) {
      li.classList.remove("gl-tags-item--busy");
      btn.disabled = false;
      console.error("[TagsTile] deleteTag falhou:", err);
      notifyGitError(err, `Não foi possível deletar "${tag.name}".`);
    }
  }

  // Carrega inicial
  void reload();

  return {
  unsubscribe: () => {
    // Invalida qualquer reload() em voo. Sem isso, um listTags() do
    // repo antigo que resolve após o teardown renderiza num DOM já
    // desconectado e polui o console se cair no catch.
    renderToken++;
  },
  reload,
};
}

// ==========================================================
// Helper: carrega commits alvo das tags com paralelismo limitado
// ==========================================================

const COMMIT_FETCH_CONCURRENCY = 4;

async function loadCommitsForTags(
  repo: GitRepo,
  tags: TagInfo[],
): Promise<Map<string, CommitInfo>> {
  const result = new Map<string, CommitInfo>();
  const uniqueOids = [...new Set(tags.map((t) => t.oid))];

  // Pool simples: N workers pegando do array de OIDs.
  // O `cursor++` é atômico entre awaits (JS single-threaded), então
  // não precisa de lock — mas não insira nenhum `await` entre ler e
  // incrementar, senão dois workers pegam o mesmo índice.
  let cursor = 0;
  async function worker(): Promise<void> {
    while (cursor < uniqueOids.length) {
      const idx = cursor++;
      const oid = uniqueOids[idx];
      try {
        const [commit] = await repo.log({ ref: oid, depth: 1 });
        if (commit) result.set(oid, commit);
      } catch (err) {
        console.warn(`[TagsTile] falha ao ler commit ${oid}:`, err);
      }
    }
  }

  await Promise.all(
    Array.from(
      { length: Math.min(COMMIT_FETCH_CONCURRENCY, uniqueOids.length) },
      () => worker(),
    ),
  );

  return result;
}