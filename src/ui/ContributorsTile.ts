// ui/ContributorsTile.ts
//
// Quem contribuiu nos últimos commits (somente leitura).
// Ver docs/plano-contributors.md. Carrega quando a tile fica visível.

import { Tile } from "./Tile";
import { GitRepo } from "../core/git/gitRepo";
import { groupContributors, type Contributor } from "../core/git/contributors";
import { createAvatar } from "./avatar";
import { formatRelativeTime } from "./commitItem";
import { createLoading } from "./Loading";

const DEPTH = 200;

function line(className: string, text: string): HTMLElement {
  const el = document.createElement("div");
  el.className = className;
  el.textContent = text;
  return el;
}

function plural(total: number): string {
  return total === 1 ? "1 commit" : `${total} commits`;
}

function renderItem(person: Contributor): HTMLElement {
  const li = document.createElement("li");
  li.className = "gl-contributors__item";

  const text = document.createElement("div");
  text.className = "gl-contributors__text";
  text.append(
    line("gl-contributors__name", person.name),
    line(
      "gl-contributors__meta",
      `${plural(person.commits)} · último: ${formatRelativeTime(person.lastTimestamp)}`,
    ),
  );

  li.append(createAvatar(person.name, person.email, 32), text);
  return li;
}

export function mountContributorsTile(
  tile: Tile,
  repo: GitRepo,
): { unsubscribe: () => void } {
  const root = document.createElement("div");
  root.className = "gl-contributors";
  tile.setContent(root);

  let disposed = false;
  let token = 0;

  const showHint = (text: string): void => {
    root.replaceChildren(line("gl-contributors__hint", text));
  };

  async function reload(): Promise<void> {
    const mine = ++token;
    root.replaceChildren(createLoading("Carregando contribuidores..."));
    try {
      const log = await repo.log({ depth: DEPTH });
      if (disposed || mine !== token) return;

      if (log.length === 0) {
        showHint("Nenhum commit ainda.");
        return;
      }

      const people = groupContributors(log.map(({ author }) => ({ commit: { author } })));
      const list = document.createElement("ul");
      list.className = "gl-contributors__list";
      list.append(...people.map(renderItem));
      const scope = log.length === 1 ? "no último commit" : `nos últimos ${log.length} commits`;
      root.replaceChildren(line("gl-contributors__hint", scope), list);
    } catch (err) {
      // Repo sem commits: o HEAD aponta para uma branch que ainda não existe.
      const noCommits =
        (err as { code?: string }).code === "NotFoundError" &&
        (await repo.readHeadOid()) === "";
      if (disposed || mine !== token) return;

      if (noCommits) {
        showHint("Nenhum commit ainda.");
        return;
      }
      console.warn("[GitLens] contributors:", err);
      const message = err instanceof Error ? err.message : String(err);
      showHint(`Erro ao ler o histórico: ${message}`);
    }
  }

  // Recarrega cada vez que a tile é aberta: pega commits feitos no Termux.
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
