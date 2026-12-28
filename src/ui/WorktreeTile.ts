// // ui/WorktreeTile.ts
// //
// // Lista (somente leitura) das worktrees. Ver docs/plano-worktree.md.
// // Carrega quando a tile fica visível; sem polling.

// /**
//  * TODO CLAUDE Infomações para usuario em inglês
//  * 
//  *
//  *  git worktree add ../pasta -b branch" deixar em destaque , se  possivel clicar para copiar
//  *
//  *
//  *
//  * 
//  */


// import { Tile } from "./Tile";
// import { GitRepo } from "../core/git/gitRepo";
// import { listWorktrees, type WorktreeFs, type WorktreeInfo } from "../core/git/worktrees";
// import { createLoading } from "./Loading";

// function line(className: string, text: string): HTMLElement {
//   const el = document.createElement("div");
//   el.className = className;
//   el.textContent = text;
//   return el;
// }

// /**
//  * TODO 
//  *
//  */



// function renderItem(wt: WorktreeInfo): HTMLElement {
//   const li = document.createElement("li");
//   li.className = "gl-worktree__item";

//   const title = line("gl-worktree__name", wt.name);
//   if (wt.isMain) {
//     const current = document.createElement("span");
//     current.className = "gl-worktree__current";
//     current.textContent = "✓";
//     title.appendChild(current);
//   }
//   li.appendChild(title);

//   if (wt.broken) {
//     li.appendChild(line("gl-worktree__meta", "Não foi possível ler."));
//     return li;
//   }

//   li.append(
//     line("gl-worktree__meta", wt.detached ? `HEAD solto em ${wt.ref}` : wt.ref),
//     line("gl-worktree__meta", wt.path),
//   );
//   return li;
// }

// export function mountWorktreeTile(
//   tile: Tile,
//   repo: GitRepo,
// ): { unsubscribe: () => void } {
//   const root = document.createElement("div");
//   root.className = "gl-worktree";
//   tile.setContent(root);

//   let disposed = false;
//   let token = 0;

//   async function reload(): Promise<void> {
//     const mine = ++token;
//     root.replaceChildren(createLoading("Carregando worktrees..."));
//     try {
//       const items = await listWorktrees(
//         window.fs.promises as unknown as WorktreeFs,
//         repo.dir,
//       );
//       if (disposed || mine !== token) return;

//       const list = document.createElement("ul");
//       list.className = "gl-worktree__list";
//       list.append(...items.map(renderItem));
//       root.replaceChildren(list);

//       if (items.length === 1) {
//         root.appendChild(
//           line(
//             "gl-worktree__hint",
//             "Nenhuma worktree ligada. No Termux: git worktree add ../pasta -b branch",
//           ),
//         );
//       }
//     } catch (err) {
//       if (disposed || mine !== token) return;
//       console.warn("[Git Scope Lens] worktrees:", err);
//       const message = err instanceof Error ? err.message : String(err);
//       root.replaceChildren(
//         line("gl-worktree__hint", `Erro ao ler as worktrees: ${message}`),
//       );
//     }
//   }

//   // Recarrega cada vez que a tile é aberta: pega o que mudou no Termux.
//   let observer: IntersectionObserver | null = null;
//   if (typeof IntersectionObserver === "undefined") {
//     void reload();
//   } else {
//     let wasVisible = false;
//     observer = new IntersectionObserver((entries) => {
//       const visible = entries[entries.length - 1]?.isIntersecting ?? false;
//       if (visible && !wasVisible) void reload();
//       wasVisible = visible;
//     });
//     observer.observe(root);
//   }

//   return {
//     unsubscribe: () => {
//       disposed = true;
//       observer?.disconnect();
//     },
//   };
// }

// ui/WorktreeTile.ts
//
// Read-only worktree list. See docs/plano-worktree.md.
// Loads when the tile becomes visible; no polling.

import { Tile } from "./Tile";
import { GitRepo } from "../core/git/gitRepo";
import { listWorktrees, type WorktreeFs, type WorktreeInfo } from "../core/git/worktrees";
import { createLoading } from "./Loading";

const ADD_COMMAND = "git worktree add ../pasta -b branch";

function line(className: string, text: string): HTMLElement {
  const el = document.createElement("div");
  el.className = className;
  el.textContent = text;
  return el;
}

function iconButton(label: string, glyph: string, onClick: () => void): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "gl-worktree__action";
  btn.setAttribute("aria-label", label);
  btn.title = label;
  btn.textContent = glyph;
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    onClick();
  });
  return btn;
}

function renderHeader(count: number, onToggle: () => void, onReload: () => void): HTMLElement {
  const header = document.createElement("div");
  header.className = "gl-worktree__header";

  const chevron = iconButton("Collapse worktrees", "⌄", onToggle);
  chevron.classList.add("gl-worktree__section-chevron");

  const title = line("gl-worktree__title", `WORKTREES (${count})`);

  const actions = document.createElement("div");
  actions.className = "gl-worktree__actions";
  actions.append(
    iconButton("Add worktree", "+", () => {
      void navigator.clipboard?.writeText(ADD_COMMAND);
    }),
    iconButton("Refresh", "↻", onReload),
    iconButton("Open in new window", "❐", () => {
      /* hook into your tile/window manager */
    }),
    iconButton("More actions", "…", () => {
      /* open context menu */
      // TODO nao sei se o Acode permit abrir outra
    }),
  );

  header.append(chevron, title, actions);
  return header;
}

function renderSync(wt: WorktreeInfo): HTMLElement | null {
  if (!wt.upstream) return null;
  const parts: string[] = [];
  if (typeof wt.behind === "number") parts.push(`${wt.behind}↓`);
  if (typeof wt.ahead === "number") parts.push(`${wt.ahead}↑`);
  parts.push(`⇄ ${wt.upstream}`);
  return line("gl-worktree__sync", parts.join(" "));
}

function renderItem(wt: WorktreeInfo): HTMLElement {
  const li = document.createElement("li");
  li.className = "gl-worktree__item";
  li.dataset.expanded = "false";
  if (wt.isMain) li.dataset.active = "true";

  const row = document.createElement("div");
  row.className = "gl-worktree__row";
  row.setAttribute("role", "button");
  row.setAttribute("aria-expanded", "false");
  row.tabIndex = 0;

  const chevron = line("gl-worktree__chevron", "›");
  const icon = line("gl-worktree__icon", wt.isMain ? "✓" : "⑂");
  const name = line(
    "gl-worktree__name",
    wt.detached ? wt.ref : (wt.branch || wt.name),
  );

  row.append(chevron, icon, name);

  const sync = renderSync(wt);
  if (sync) row.append(sync);

  const details = document.createElement("div");
  details.className = "gl-worktree__details";

  if (wt.broken) {
    details.append(line("gl-worktree__meta", "Could not read this worktree."));
  } else {
    details.append(
      line("gl-worktree__meta", wt.detached ? `Detached HEAD at ${wt.ref}` : wt.ref),
      line("gl-worktree__meta", wt.path),
    );
  }

  const toggle = () => {
    const open = li.dataset.expanded === "true";
    li.dataset.expanded = String(!open);
    row.setAttribute("aria-expanded", String(!open));
  };

  row.addEventListener("click", toggle);
  row.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
    if (e.key === "Escape") {
      li.dataset.expanded = "false";
      row.setAttribute("aria-expanded", "false");
    }
  });

  li.append(row, details);
  return li;
}

function renderCopyableCommand(): HTMLElement {
  const wrap = document.createElement("div");
  wrap.className = "gl-worktree__hint";

  const label = document.createElement("span");
  label.textContent = "No linked worktrees. In Termux: ";

  const code = document.createElement("code");
  code.className = "gl-worktree__command";
  code.textContent = ADD_COMMAND;
  code.title = "Click to copy";
  code.tabIndex = 0;

  const copy = () => {
    void navigator.clipboard?.writeText(ADD_COMMAND).then(() => {
      const prev = code.textContent;
      code.textContent = "Copied!";
      setTimeout(() => {
        code.textContent = prev;
      }, 1200);
    });
  };

  code.addEventListener("click", copy);
  code.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      copy();
    }
  });

  wrap.append(label, code);
  return wrap;
}

export function mountWorktreeTile(
  tile: Tile,
  repo: GitRepo,
): { unsubscribe: () => void } {
  const root = document.createElement("div");
  root.className = "gl-worktree";
  tile.setContent(root);

  let disposed = false;
  let token = 0;
  let collapsed = false;

  async function reload(): Promise<void> {
    const mine = ++token;
    root.replaceChildren(createLoading("Loading worktrees..."));

    try {
      const items = await listWorktrees(
        window.fs.promises as unknown as WorktreeFs,
        repo.dir,
      );
      if (disposed || mine !== token) return;

      const body = document.createElement("div");
      body.className = "gl-worktree__body";

      const list = document.createElement("ul");
      list.className = "gl-worktree__list";
      list.append(...items.map(renderItem));
      body.append(list);

      if (items.length === 1) {
        body.append(renderCopyableCommand());
      }

      const header = renderHeader(
        items.length,
        () => {
          collapsed = !collapsed;
          body.style.display = collapsed ? "none" : "";
          root.dataset.collapsed = String(collapsed);
        },
        () => void reload(),
      );

      root.replaceChildren(header, body);
    } catch (err) {
      if (disposed || mine !== token) return;
      console.warn("[Git Scope Lens] worktrees:", err);
      const message = err instanceof Error ? err.message : String(err);
      root.replaceChildren(
        line("gl-worktree__hint", `Failed to read worktrees: ${message}`),
      );
    }
  }

  // Reload every time the tile is opened: picks up changes from Termux.
  let observer: IntersectionObserver | null = null;
  if (typeof IntersectionObserver === "undefined") {
    void reload();
  } else {
    let wasVisible = false;
    observer = new IntersectionObserver((entries) => {
      const visible = entries[entries.length - 1]?.isIntersecting ?? false;
      if (visible && !wasVisible) void reload();
      wasVisible = visible;
    });
    observer.observe(root);
  }

  return {
    unsubscribe: () => {
      disposed = true;
      observer?.disconnect();
    },
  };
}
