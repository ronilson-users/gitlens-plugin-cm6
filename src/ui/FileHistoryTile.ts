// ui/FileHistoryTile.ts
//
// Histórico de commits do arquivo ATIVO no editor. Reage à troca de
// arquivo via ActiveFileWatcher — quando o usuário muda de aba, este
// tile troca de conteúdo sozinho, sem refresh manual.
//
// Sobre o `filepath`: o isomorphic-git espera o caminho relativo DENTRO
// do repo (ex.: "src/foo.ts"). Isso NÃO é o `location` do ActiveFileInfo
// (que é a pasta do arquivo, não o path relativo ao repo) — calculamos
// via computeRepoRelativePath(), usando a URI real do arquivo convertida
// pelo mesmo pathUtil.uriToPath() usado no resto do plugin, cortando o
// prefixo de repo.dir. Se o arquivo ativo não estiver dentro do repo
// atual, mostramos uma mensagem clara em vez de mandar um filepath errado
// pro isomorphic-git.


import { Tile } from "./Tile";
import { GitRepo, type CommitInfo } from "../core/git/gitRepo";
import { classifyGitError } from "../core/git/gitErrors";
import {
  ActiveFileWatcher,
  type ActiveFileInfo,
} from "../core/watchers/ActiveFileWatcher";
import { createLoading } from "./Loading";
import pathUtil from "../Fs/path";
import { renderCommitItem, renderCommitEmpty } from "./commitItem";


/**
 * Calcula o path relativo ao repo (o que o isomorphic-git espera em
 * `filepath`, ex: "src/foo.ts") a partir do arquivo ativo no editor.
 *
 * `file.location` (API do Acode) não é confiável pra isso — é a pasta
 * onde o arquivo está, não o path relativo à raiz do repo git. Usamos
 * `file.uri` (a URI SAF real, ex: content://...) convertida com o MESMO
 * pathUtil.uriToPath() que o resto do plugin já usa pra tudo — e daí
 * cortamos o prefixo de `repo.dir` pra sobrar só o relativo.
 *
 * Se o arquivo não estiver dentro da pasta do repo atual (repo.dir não é
 * prefixo do path absoluto), retorna null — não tem filepath relativo
 * válido pra calcular, e usar `file.filename` sozinho como fallback só
 * daria um path errado pro isomorphic-git (que exige relativo à raiz do
 * repo, não só o nome do arquivo).
 */


export function computeRepoRelativePath(
  file: ActiveFileInfo,
  repoDir: string,
): string | null {
  // Arquivo novo, ainda não salvo (untitled.txt), não tem URI.
  if (!file.uri) return null;

  let absolutePath: string;
  try {
    absolutePath = pathUtil.uriToPath(file.uri);
  } catch (err) {
    console.warn("[FileHistoryTile] uriToPath falhou pra file.uri:", file.uri, err);
    return null;
  }

  const normalizedRepoDir = repoDir.endsWith("/") ? repoDir : `${repoDir}/`;
  if (!absolutePath.startsWith(normalizedRepoDir)) {
    return null;
  }

  const relative = absolutePath.slice(normalizedRepoDir.length);
  return relative || null;
}

const DEPTH = 30;

export interface FileHistoryTileHandle {
  unsubscribe: () => void;
}

export function mountFileHistoryTile(
  tile: Tile,
  repo: GitRepo,
  activeFileWatcher: ActiveFileWatcher,
): FileHistoryTileHandle {
  const listEl = document.createElement("ul");
  listEl.className = "gl-commit-list";
  tile.setContent(listEl);

  // Token de cancelamento: se o usuário troca de arquivo antes do
  // log({filepath}) do anterior resolver, o resultado antigo não pode
  // sobrescrever o novo. Cada renderFor incrementa; render que resolve
  // com token velho se descarta silenciosamente.
  let renderToken = 0;

  async function renderFor(file: ActiveFileInfo | null): Promise<void> {
    const myToken = ++renderToken;

    if (!file) {
      tile.setBadge(null);
      renderEmpty("No file open.");
      return;
    }

    const filepath = computeRepoRelativePath(file, repo.dir);
    if (!filepath) {
      tile.setBadge(null);
      renderEmpty("This file is not within the current repository.");
      return;
    }

    listEl.innerHTML = "";
    listEl.appendChild(createLoading("Carregando histórico..."));

    try {
      const commits = await repo.log({ filepath, depth: DEPTH });
      if (myToken !== renderToken) return; // resposta obsoleta
      render(commits);
    } catch (err) {
      if (myToken !== renderToken) return; // resposta obsoleta

      // Arquivo nunca commitado (ex.: "U"/Untracked no Changes) faz o
      // isomorphic-git rejeitar log({filepath}) com NotFoundError — isso
      // não é uma falha de verdade, é só "sem histórico ainda", o mesmo
      // caso do commits.length === 0 em render(). Só o que sobra aqui
      // (código desconhecido, erro de fs/rede) é falha de verdade.
      if (classifyGitError(err).code === "NotFoundError") {
        tile.setBadge(null);
        renderEmpty("No commit has touched this file yet.");
        return;
      }

      console.error("[FileHistoryTile] log falhou:", err, { filepath });
      tile.setBadge(null);
      renderEmpty("Unable to load the history for this file.");
    }
  }

  function render(commits: CommitInfo[]): void {
    listEl.innerHTML = "";
    tile.setBadge(commits.length ? String(commits.length) : null);

    if (commits.length === 0) {
      renderEmpty("No commit has touched this file yet.");
      return;
    }
    for (const c of commits) listEl.appendChild(renderCommitItem(c));
  }

  function renderEmpty(message: string): void {
    listEl.innerHTML = "";
    listEl.appendChild(renderCommitEmpty(message));
  }

  // Render inicial com o estado atual (pode já ter arquivo ativo no
  // momento em que o Sidebar constrói o tile).
  void renderFor(activeFileWatcher.get());

  const unsubscribe = activeFileWatcher.subscribe((file) => {
    void renderFor(file);
  });

  return {
  unsubscribe: () => {
    // Invalida qualquer renderFor() em voo. Sem isso, um log() do
    // arquivo antigo que resolve após o teardown sobrescreveria o
    // DOM do tile já desmontado (inofensivo visualmente, mas polui
    // o console se cair no catch).
    renderToken++;
    unsubscribe();
  },
}

}