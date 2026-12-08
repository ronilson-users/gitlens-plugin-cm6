
// ui/StartGuideTile.ts
//
// Guia de início: checklist de boas práticas para um repositório recém-criado
// (.gitignore, .gitattributes, readme, autor, remoto) + dicas curtas.
// Cada item mostra se já está feito e, quando possível, oferece um botão
// para criá-lo.
//
// REGRAS DE SEGURANÇA / PERFORMANCE (aprendidas no Line History):
//   - NUNCA sobrescrever um arquivo existente. Se não der para verificar se
//     o arquivo existe (erro diferente de ENOENT), o item vira
//     "não consegui verificar" e fica sem botão.
//   - SEM polling. As verificações (algumas chamadas IPC via SAF) rodam
//     só quando o tile fica VISÍVEL pela primeira vez e quando o usuário
//     toca em atualizar.
//   - Pré-condição: o `_stat` do PromiseFs não pode engolir timeouts como
//     "não existe" — senão uma falha de leitura poderia oferecer criar um
//     arquivo que já existe.
//
// HOW TO ADD A NEW CHECKLIST ITEM:
//   1. Add a field to `GuideState` (Check = boolean | null).
//   2. Add a `safeCheck("<label>", () => ...)` call in `runChecks`.
//   3. Add an `item({...})` call in `render`.
//   4. If it should be creatable, call `createIfMissing(...)` inside
//      the action's `runAction`. Never write without the existence
//      check.
//
// HOW TO ADD A GITIGNORE TEMPLATE:
//   Add an entry to `GITIGNORE_TEMPLATES`. Keep `COMMON_IGNORE` at the
//   tail of each template so secrets/logs/editor files are always
//   covered.
//
// HOW TO ADD A TIP:
//   Append to `TIPS`. Keep it short (one sentence of title + one of
//   body). Tips are informational only — no side effects.

import { Tile } from "./Tile";
import { GitRepo } from "../core/git/gitRepo";
import { createLoading } from "./Loading";
import { notifyError } from "./notify";
import { ICON_REFRESH } from "./icons";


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
dist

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
  // [ALT] Aceita separador "/" e "\", remove sufixo ".git" de repo bare
  // e sanitiza caracteres que quebrariam o Markdown do título.
  const raw = repoDir.split(/[\\/]/).filter(Boolean).pop() ?? "projeto";
  const stripped = raw.replace(/\.git$/, "") || "projeto";
  const name = stripped.replace(/[`#*_[\]<>]/g, "") || "projeto";
  return `# ${name}\n\nDescrição curta do projeto.\n\n## Como rodar\n\n\n## Como contribuir\n\n`;
}

// [ALT] ReadonlyArray: deixa claro que ninguém deve mutar em runtime.
const TIPS: ReadonlyArray<{ title: string; text: string }> = [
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

// [ALT] Anexa o path ao erro real para facilitar debug no console.
async function fileExists(path: string): Promise<boolean> {
  try {
    await window.fs.promises.stat(path);
    return true;
  } catch (err) {
    const code = (err as { code?: string })?.code;
    if (code === "ENOENT") return false;
    // Erro real (timeout, SAF, permissão). Não mascara como "não existe".
    const base = err instanceof Error ? err : new Error(String(err));
    throw Object.assign(base, { path });
  }
}

// [ALT] Recebe `label` para o log dizer QUAL check falhou.
async function safeCheck(
  label: string,
  fn: () => Promise<boolean>,
): Promise<Check> {
  try {
    return await fn();
  } catch (err) {
    console.warn(`[StartGuide] verificação falhou (${label}):`, err);
    return null;
  }
}

/**
 * Cria o arquivo se ele não existir.
 *
 * [ALT] Usa `flag: "wx"` (exclusive create) quando disponível: fecha a
 * janela TOCTOU entre o `stat` e o `writeFile`. Se a API não aceitar a
 * flag, cai no `stat` prévio como antes (risco residual mínimo, aceitável
 * em uso local).
 */
async function createIfMissing(path: string, content: string): Promise<void> {
  try {
    await window.fs.promises.writeFile(path, content, {
      flag: "wx",
    } as unknown as Parameters<typeof window.fs.promises.writeFile>[2]);
    return;
  } catch (err) {
    const code = (err as { code?: string })?.code;
    if (code === "EEXIST") return; // já existe: nada a fazer
    // Se a flag `wx` não for suportada pela ponte (ex.: SAF antigo),
    // cai no caminho defensivo abaixo em vez de propagar o erro.
    if (code !== "EINVAL" && code !== "ENOTSUP") throw err;
  }
  // Fallback: checa e escreve (mantém a garantia de nunca sobrescrever).
  if (await fileExists(path)) return;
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
  const gitignore = await safeCheck(".gitignore", () =>
    fileExists(`${base}/.gitignore`),
  );
  const gitattributes = await safeCheck(".gitattributes", () =>
    fileExists(`${base}/.gitattributes`),
  );
  const readme = await safeCheck("readme.md", () =>
    fileExists(`${base}/readme.md`),
  );
  const author = await safeCheck("author", async () => {
    return (await repo.getAuthor()) !== null;
  });
  const remote = await safeCheck("remote", async () => {
    return (await repo.listRemotes()).length > 0;
  });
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
  // Carrega só na primeira vez que o tile fica visível; depois disso, só
  // via botão de atualizar. Nunca faz polling.
  let loadedOnce = false;
  // Evita corrida entre reloads: se o usuário tocar em atualizar duas
  // vezes, só o último render pode tocar no DOM.
  let renderToken = 0;
  // Guardado fora do render: se ficasse dentro, cada reload voltaria
  // para o primeiro template e o usuário perderia a escolha.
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

    // Três estados visuais:
    //   ✓ (is-done)    → verificado e existe
    //   ? (is-unknown) → não deu pra verificar (erro != ENOENT)
    //   ○              → verificado e NÃO existe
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

  async function runAction(
    label: string,
    fn: () => Promise<void>,
  ): Promise<void> {
    try {
      await fn();
      options.onFilesChanged?.();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      notifyError(`${label}: ${message}`);
    } finally {
      // Recarrega mesmo em erro: o estado real do disco pode ter mudado
      // (ex.: outro tile criou o arquivo) e queremos refletir isso.
      if (!disposed) void reload();
    }
  }

  // --- render ----------------------------------------------------------

  function render(state: GuideState): void {
    root.innerHTML = "";

    const checks = Object.values(state);
    const pending = checks.filter((c) => c === false).length;
    const unknown = checks.filter((c) => c === null).length;
    // `?` no badge sinaliza "tem coisa pra verificar de novo" mesmo
    // quando não há nenhum item comprovadamente pendente.
    tile.setBadge(pending > 0 ? String(pending) : unknown > 0 ? "?" : null);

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
    select.setAttribute("aria-label", "Modelo de .gitignore");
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
              const tpl = GITIGNORE_TEMPLATES.find(
                (t) => t.id === selectedTemplate,
              )!;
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
    // Nota só aparece quando o item está pendente: evita ruído visual
    // quando o arquivo já existe.
    if (state.gitattributes === false) {
      const attrNote = document.createElement("div");
      attrNote.className = "gl-guide__hint gl-guide__note";
      attrNote.textContent =
        "O .gitattributes vale para o git do Termux; o plugin o ignora.";
      root.appendChild(attrNote);
    }

    root.appendChild(
      item({
        state: state.readme,
        title: "readme.md",
        doneHint: "Existe.",
        todoHint: "Explica o que o projeto faz e como rodar.",
        actions: [
          button("Criar readme.md", () =>
            void runAction("Erro ao criar readme.md", () =>
              createIfMissing(`${repo.dir}/readme.md`, readmeTemplate(repo.dir)),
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
    // Observa `root` (não os filhos): innerHTML não invalida o observer.
    observer.observe(root);
  }

  return {
    // Chamado pelo host quando o tile é desmontado. Depois disso, nenhum
    // render ou IPC deve tocar no DOM.
    unsubscribe: () => {
      disposed = true;
      renderToken++;
      observer?.disconnect();
    },
    reload,
  };
}