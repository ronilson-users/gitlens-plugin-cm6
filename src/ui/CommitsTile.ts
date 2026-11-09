// ui/CommitsTile.ts
//
// Lista os commits recentes (repo.log() sem filepath = histórico
// geral do repo). Recarrega via reload() explícito — o Sidebar liga
// isso no onCommit do CommitTile. Não escuta nada sozinho.
//
// TOKEN DE CANCELAMENTO: mesmo padrão de FileHistoryTile/TagsTile.
//   reload() captura um token no início; se ao resolver o token já
//   mudou (novo reload, ou unsubscribe do teardown), descarta a
//   resposta. Evita render em DOM morto e log espúrio de log()
//   contra repo antigo depois de troca de pasta.


import { Tile } from "./Tile";
import { GitRepo, type CommitInfo } from "../core/git/gitRepo";
import { ICON_HISTORY } from "./icons";
import { createLoading } from "./Loading";
import { renderCommitItem, renderCommitEmpty } from "./commitItem";

const DEPTH = 30;

export interface CommitsTileHandle {
  unsubscribe: () => void;
  reload: () => Promise<void>;
}

export function mountCommitsTile(
  tile: Tile,
  repo: GitRepo,
): CommitsTileHandle {
  const listEl = document.createElement("ul");
  listEl.className = "gl-commit-list";
  tile.setContent(listEl);

    // Token de cancelamento: se o usuário troca de pasta (Sidebar remonta
  // este tile) ou dispara reload() 2x rápido, a resposta antiga não pode
  // sobrescrever a nova. Mesmo padrão de FileHistoryTile/TagsTile/...
  
  let renderToken = 0;

  async function reload(): Promise<void> {
    const myToken = ++renderToken;

    listEl.innerHTML = "";
    listEl.appendChild(createLoading("Carregando histórico..."));

    try {
      const [commits, tags] = await Promise.all([
        repo.log({ depth: DEPTH }),
        repo.listTags().catch(() => []),
      ]);
      // Resposta obsoleta: o tile já foi remontado ou um reload novo
      // começou. Descarta sem render.
      if (myToken !== renderToken) return;
      render(commits, tags);
    } catch (err) {
      if (myToken !== renderToken) return;
      console.error("[CommitsTile] log falhou:", err);
      listEl.innerHTML = "";
      listEl.appendChild(renderCommitEmpty("Não foi possível carregar o histórico."));
      tile.setBadge(null);
    }
  }

  function render(commits: CommitInfo[], tags: Awaited<ReturnType<GitRepo["listTags"]>>): void {
    listEl.innerHTML = "";
    tile.setBadge(commits.length ? String(commits.length) : null);

    if (commits.length === 0) {
      listEl.appendChild(renderCommitEmpty("Nenhum commit ainda."));
      return;
    }
    for (const c of commits) {
      listEl.appendChild(renderCommitItem(c, { tags }));
    }
  }

  void reload();

  return {
    unsubscribe: () => {
      // Invalida qualquer reload em voo. Sem isso, um log() do repo
      // antigo que resolve após o teardown chamaria render() num
      // listEl já desconectado — inofensivo no DOM, mas polui o
      // console se cair no catch.
      renderToken++;
    },
    reload,
  };
}