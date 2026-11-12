// ui/StartGuideTile.ts
//
// "Start Guide": checklist de boas práticas pra um repositório recém
// criado (.gitignore, .gitattributes, README, autor, remoto) + dicas
// curtas. Cada item mostra se já está feito e, quando dá, oferece um
// botão pra criar.
//
// REGRAS DE SEGURANÇA / PERFORMANCE (aprendidas no Line History):
//   - NUNCA sobrescreve arquivo existente. Se não deu pra verificar se o
//     arquivo existe (erro que não é ENOENT), o item vira "não consegui
//     verificar" e fica sem botão.
//   - NÃO faz polling. As verificações (poucas IPCs via SAF) rodam só
//     quando o tile fica VISÍVEL pela primeira vez e quando o usuário
//     toca em atualizar.
//   - Pré-requisito: o `_stat` do PromiseFs não deve engolir timeout como
//     "não existe" — senão uma falha de leitura poderia oferecer criar um
//     arquivo que já existe.

import { Tile } from "./Tile";
import { GitRepo } from "../core/git/gitRepo";
import { createLoading } from "./Loading";
import { notifyError } from "./notify";
import { ICON_REFRESH } from "./icons";

/** Ícone próprio (livro aberto) — evita mexer em icons.ts. */
export const ICON_START_GUIDE =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/></svg>';

// ---------------------------------------------------------------------
// Templates
// ---------------------------------------------------------------------

/** Bloco comum a todo projeto: segredos, logs, sistema e editores. */
const COMMON_IGNORE = `# Segredos — nunca versione
.env
.env.*
!.env.example
*.pem
*.key

# Logs
*.log

# Sistema / editores
.DS_Store
Thumbs.db
.idea/
.vscode/
*.swp
`;

interface GitignoreTemplate {
  id: string;
  label: string;
  content: string;
}

const GITIGNORE_TEMPLATES: GitignoreTemplate[] = [
  {
    id: "node",
    label: "Node / JS / TS",
    content: `# Dependências
node_modules/

# Build (gerado — não versione)
dist/
build/
out/
.parcel-cache/

# Testes / cache
coverage/
.eslintcache
.cache/

${COMMON_IGNORE}`,
  },
  {
    id: "acode-plugin",
    label: "Plugin Acode",
    content: `# Dependências
node_modules/

# plugin.zip é gerado pelo pack — não versione.
# dist/ fica versionado de propósito: o Acode carrega o plugin dele.
plugin.zip

${COMMON_IGNORE}`,
  },
  {
    id: "python",
    label: "Python",
    content: `__pycache__/
*.py[cod]
.venv/
venv/
*.egg-info/
.pytest_cache/
dist/
build/

${COMMON_IGNORE}`,
  },
  {
    id: "basic",
    label: "Básico (qualquer projeto)",
    content: COMMON_IGNORE,
  },
];

/**
 * Observação: quem lê .gitattributes é o git do Termux; o isomorphic-git
 * ignora. Mesmo assim vale ter — evita diffs falsos de fim de linha e
 * marca imagens/binários como binários quando o repo também é usado lá.
 */
const GITATTRIBUTES = `# Normaliza fim de linha (Termux, Windows e plugin)
* text=auto eol=lf

# Binários: sem diff/merge de texto
*.png binary
*.jpg binary
*.jpeg binary
*.gif binary
*.webp binary
*.pdf binary
*.zip binary
*.mp4 binary
`;

function readmeTemplate(repoDir: string): string {
  const name = repoDir.split("/").filter(Boolean).pop() ?? "projeto";
  return `# ${name}\n\nDescrição curta do projeto.\n\n## Como rodar\n\n\n## Como contribuir\n\n`;
}

const TIPS: { title: string; text: string }[] = [
  {
    title: "Commits pequenos e frequentes",
    text: "Um commit por ideia. Mensagem curta no imperativo, de preferência com prefixo: feat:, fix:, docs:, chore:.",
  },
  {
    title: "Uma branch por tarefa",
    text: "Mantenha a main sempre funcionando e trabalhe em branches como feat/nome ou fix/nome.",
  },
  {
    title: "Segredos nunca entram",
    text: "Tokens e .env ficam no .gitignore. Se um segredo já foi commitado, revogue-o: apagar depois não limpa o histórico.",
  },
  {
    title: ".gitignore depois do fato",
    text: "Ele não afeta arquivos que já estão rastreados. Para parar de rastrear sem apagar do disco, use git rm --cached <arquivo> no Termux.",
  },
  {
    title: "Revise antes de commitar",
    text: "Confira o Changes, faça stage só do que pertence ao commit e leia o resumo antes de confirmar.",
  },
  {
    title: "Binários grandes",
    text: "Evite versionar imagens e vídeos pesados: o repositório só cresce. Para isso existe Git LFS (disponível só no Termux).",
  },
  {
    title: "Termux e plugin juntos",
    text: "Se o Termux mostrar 'mode change' em tudo, o modo dos arquivos divergiu. Use git config core.fileMode false ou normalize com update-index --chmod.",
  },
  {
    title: "Pull antes do push",
    text: "Traga as mudanças do remoto antes de enviar as suas, para evitar conflito na hora errada.",
  },
];

// ---------------------------------------------------------------------
// Verificações
// ---------------------------------------------------------------------

/** true/false quando deu pra saber; null quando a checagem falhou. */
type Check = boolean | null;

async function fileExists(path: string): Promise<boolean> {
  try {
    await window.fs.promises.stat(path);
    return true;
  } catch (err) {
    if ((err as { code?: string })?.code === "ENOENT") return false;
    throw err; // erro real (timeout, SAF…): quem chama decide
  }
}

async function safeCheck(fn: () => Promise<boolean>): Promise<Check> {
  try {
    return await fn();
  } catch (err) {
    console.warn("[StartGuide] verificação falhou:", err);
    return null;
  }
}

/** Cria o arquivo só se ele realmente não existir. */
async function createIfMissing(path: string, content: string): Promise<void> {
  if (await fileExists(path)) return; // nunca sobrescreve
  await window.fs.promises.writeFile(path, content);
}

interface GuideState {
  gitignore: Check;
  gitattributes: Check;
  readme: Check;
  author: Check;
  remote: Check;
}

async function runChecks(repo: GitRepo): Promise<GuideState> {
  const base = repo.dir;
  // Sequencial de propósito: a ponte SAF é serial, então paralelizar só
  // empilha chamadas.
  const gitignore = await safeCheck(() => fileExists(`${base}/.gitignore`));
  const gitattributes = await safeCheck(() => fileExists(`${base}/.gitattributes`));
  const readme = await safeCheck(() => fileExists(`${base}/README.md`));
  const author = await safeCheck(async () => (await repo.getAuthor()) !== null);
  const remote = await safeCheck(async () => (await repo.listRemotes()).length > 0);
  return { gitignore, gitattributes, readme, author, remote };
}

// ---------------------------------------------------------------------
// Tile
// ---------------------------------------------------------------------

export interface StartGuideTileHandle {
  unsubscribe: () => void;
  reload: () => Promise<void>;
}

export function mountStartGuideTile(
  tile: Tile,
  repo: GitRepo,
  options: { onFilesChanged?: () => void } = {},
): StartGuideTileHandle {
  const root = document.createElement("div");
  root.className = "gl-guide";
  tile.setContent(root);

  let disposed = false;
  let loadedOnce = false;
  let renderToken = 0;
  let selectedTemplate = GITIGNORE_TEMPLATES[0].id;

  // --- helpers de DOM --------------------------------------------------

  function button(label: string, onClick: () => void): HTMLButtonElement {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "gl-btn gl-btn--secondary gl-guide__btn";
    b.textContent = label;
    b.addEventListener("click", onClick);
    return b;
  }

  function item(opts: {
    state: Check;
    title: string;
    doneHint: string;
    todoHint: string;
    actions?: HTMLElement[];
  }): HTMLElement {
    const el = document.createElement("div");
    el.className = "gl-guide__item";

    const mark = document.createElement("span");
    mark.className = "gl-guide__mark";
    if (opts.state === true) {
      mark.textContent = "✓";
      mark.classList.add("is-done");
    } else if (opts.state === null) {
      mark.textContent = "?";
      mark.classList.add("is-unknown");
    } else {
      mark.textContent = "○";
    }

    const body = document.createElement("div");
    body.className = "gl-guide__body";

    const title = document.createElement("div");
    title.className = "gl-guide__title";
    title.textContent = opts.title;

    const hint = document.createElement("div");
    hint.className = "gl-guide__hint";
    hint.textContent =
      opts.state === null
        ? "Não consegui verificar agora. Toque em atualizar."
        : opts.state
          ? opts.doneHint
          : opts.todoHint;

    body.append(title, hint);

    // Só oferece ação quando sabemos com certeza que o item NÃO está feito.
    if (opts.state === false && opts.actions?.length) {
      const row = document.createElement("div");
      row.className = "gl-guide__actions";
      row.append(...opts.actions);
      body.appendChild(row);
    }

    el.append(mark, body);
    return el;
  }

  async function runAction(label: string, fn: () => Promise<void>): Promise<void> {
    try {
      await fn();
      options.onFilesChanged?.();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      notifyError(`${label}: ${message}`);
    } finally {
      if (!disposed) void reload();
    }
  }

  // --- render ----------------------------------------------------------

  function render(state: GuideState): void {
    root.innerHTML = "";

    const checks = Object.values(state);
    const pending = checks.filter((c) => c === false).length;
    tile.setBadge(pending > 0 ? String(pending) : null);

    // Cabeçalho com progresso + atualizar
    const header = document.createElement("div");
    header.className = "gl-guide__header";
    const done = checks.filter((c) => c === true).length;
    const progress = document.createElement("span");
    progress.className = "gl-guide__progress";
    progress.textContent = `${done}/${checks.length} concluídos`;
    const refresh = document.createElement("button");
    refresh.type = "button";
    refresh.className = "gl-btn gl-guide__refresh";
    refresh.setAttribute("aria-label", "Atualizar");
    refresh.innerHTML = ICON_REFRESH;
    refresh.addEventListener("click", () => void reload());
    header.append(progress, refresh);
    root.appendChild(header);

    // .gitignore (com escolha de template)
    const select = document.createElement("select");
    select.className = "gl-guide__select";
    for (const t of GITIGNORE_TEMPLATES) {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.label;
      opt.selected = t.id === selectedTemplate;
      select.appendChild(opt);
    }
    select.addEventListener("change", () => {
      selectedTemplate = select.value;
    });

    root.appendChild(
      item({
        state: state.gitignore,
        title: ".gitignore",
        doneHint: "Existe. Confira se cobre dependências, builds e segredos.",
        todoHint: "Define o que o Git ignora: dependências, builds e segredos.",
        actions: [
          select,
          button("Criar .gitignore", () =>
            void runAction("Erro ao criar .gitignore", async () => {
              const tpl = GITIGNORE_TEMPLATES.find((t) => t.id === selectedTemplate)!;
              await createIfMissing(`${repo.dir}/.gitignore`, tpl.content);
            }),
          ),
        ],
      }),
    );

    root.appendChild(
      item({
        state: state.gitattributes,
        title: ".gitattributes",
        doneHint: "Existe.",
        todoHint: "Normaliza fim de linha e marca imagens/binários.",
        actions: [
          button("Criar .gitattributes", () =>
            void runAction("Erro ao criar .gitattributes", () =>
              createIfMissing(`${repo.dir}/.gitattributes`, GITATTRIBUTES),
            ),
          ),
        ],
      }),
    );
    const attrNote = document.createElement("div");
    attrNote.className = "gl-guide__hint gl-guide__note";
    attrNote.textContent = "O .gitattributes vale para o git do Termux; o plugin o ignora.";
    if (state.gitattributes === false) root.appendChild(attrNote);

    root.appendChild(
      item({
        state: state.readme,
        title: "README.md",
        doneHint: "Existe.",
        todoHint: "Explica o que o projeto faz e como rodar.",
        actions: [
          button("Criar README.md", () =>
            void runAction("Erro ao criar README.md", () =>
              createIfMissing(`${repo.dir}/README.md`, readmeTemplate(repo.dir)),
            ),
          ),
        ],
      }),
    );

    root.appendChild(
      item({
        state: state.author,
        title: "Autor (nome e e-mail)",
        doneHint: "Configurado.",
        todoHint: "Vai em todos os seus commits. Defina no tile Author.",
      }),
    );

    root.appendChild(
      item({
        state: state.remote,
        title: "Remoto (backup)",
        doneHint: "Há um remoto configurado.",
        todoHint: "Cópia fora do celular. Adicione no tile Remote.",
      }),
    );

    // Dicas
    const tips = document.createElement("details");
    tips.className = "gl-guide__tips";
    const summary = document.createElement("summary");
    summary.textContent = "Dicas de boas práticas";
    tips.appendChild(summary);
    const list = document.createElement("ul");
    for (const tip of TIPS) {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = tip.title;
      li.append(strong, document.createTextNode(` — ${tip.text}`));
      list.appendChild(li);
    }
    tips.appendChild(list);
    root.appendChild(tips);
  }

  // --- carga -----------------------------------------------------------

  async function reload(): Promise<void> {
    if (disposed) return;
    const myToken = ++renderToken;
    root.innerHTML = "";
    root.appendChild(createLoading("Verificando repositório..."));
    const state = await runChecks(repo);
    if (disposed || myToken !== renderToken) return;
    render(state);
  }

  // Primeira carga só quando o tile fica visível (aberto + sidebar
  // aberta). Sem IntersectionObserver, carrega na hora.
  let observer: IntersectionObserver | null = null;
  if (typeof IntersectionObserver === "undefined") {
    loadedOnce = true;
    void reload();
  } else {
    observer = new IntersectionObserver((entries) => {
      const visible = entries[entries.length - 1]?.isIntersecting ?? false;
      if (visible && !loadedOnce) {
        loadedOnce = true;
        void reload();
      }
    });
    observer.observe(root);
  }

  return {
    unsubscribe: () => {
      disposed = true;
      renderToken++;
      observer?.disconnect();
    },
    reload,
  };
}
