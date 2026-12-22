// ui/WorktreeTile.ts
//
// Lista (somente leitura) das worktrees. Ver docs/plano-worktree.md.
// Carrega quando a tile fica visível; sem polling.

import { Tile } from "./Tile";
import { GitRepo } from "../core/git/gitRepo";
import { listWorktrees, type WorktreeFs, type WorktreeInfo } from "../core/git/worktrees";
import { createLoading } from "./Loading";

function line(className: string, text: string): HTMLElement {
  const el = document.createElement("div");
  el.className = className;
  el.textContent = text;
  return el;
}

function renderItem(wt: WorktreeInfo): HTMLElement {
  const li = document.createElement("li");
  li.className = "gl-worktree__item";

  const title = line("gl-worktree__name", wt.name);
  if (wt.isMain) {
    const current = document.createElement("span");
    current.className = "gl-worktree__current";
    current.textContent = "atual";
    title.appendChild(current);
  }
  li.appendChild(title);

  if (wt.broken) {
    li.appendChild(line("gl-worktree__meta", "Não foi possível ler."));
    return li;
  }

  li.append(
    line("gl-worktree__meta", wt.detached ? `HEAD solto em ${wt.ref}` : wt.ref),
    line("gl-worktree__meta", wt.path),
  );
  return li;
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

  async function reload(): Promise<void> {
    const mine = ++token;
    root.replaceChildren(createLoading("Carregando worktrees..."));
    try {
      const items = await listWorktrees(
        window.fs.promises as unknown as WorktreeFs,
        repo.dir,
      );
      if (disposed || mine !== token) return;

      const list = document.createElement("ul");
      list.className = "gl-worktree__list";
      list.append(...items.map(renderItem));
      root.replaceChildren(list);

      if (items.length === 1) {
        root.appendChild(
          line(
            "gl-worktree__hint",
            "Nenhuma worktree ligada. No Termux: git worktree add ../pasta -b branch",
          ),
        );
      }
    } catch (err) {
      if (disposed || mine !== token) return;
      console.warn("[GitLens] worktrees:", err);
      const message = err instanceof Error ? err.message : String(err);
      root.replaceChildren(
        line("gl-worktree__hint", `Erro ao ler as worktrees: ${message}`),
      );
    }
  }

  // Recarrega cada vez que a tile é aberta: pega o que mudou no Termux.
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
