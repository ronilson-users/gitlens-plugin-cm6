// core/git/pullBranch.ts
//
// Pull só fast-forward: fetch e avanço da branch atual.
// Ver docs/plano-fetch-pull-push.md.

import { unsavedFiles } from "../../ui/unsavedGuard";
import { fetchBranch } from "./fetchBranch";
import type { GitRepo } from "./gitRepo";

/** Devolve quantos commits entraram. Lança Error com mensagem para a tela. */
export async function pullBranch(repo: GitRepo): Promise<number> {
  // Antes da rede: com mudanças locais nem vale buscar.
  if (await repo.hasUncommittedChanges()) {
    throw new Error("There are uncommitted changes. Commit or stash them first.");
  }
  await fetchBranch(repo);

  const { sync } = await repo.syncState();
  if (sync?.kind === "publish") throw new Error("Branch not published.");
  if (sync?.kind !== "tracking") {
    throw new Error("Could not compare. Use the terminal.");
  }
  if (sync.behind === 0) return 0;
  if (sync.ahead > 0) {
    throw new Error("The branches have diverged. Use Merge or Rebase in the Commits Graph.");
  }

  const upstream = await repo.upstream();
  const [latest] = await repo.log({ ref: upstream!.ref, depth: 1 });
  // Aqui, e não antes da rede: dá para editar um arquivo enquanto o fetch roda.
  if (unsavedFiles(repo.dir).length) {
    throw new Error("There are unsaved files. Save them and pull again.");
  }
  await repo.fastForward(latest.oid);
  return sync.behind;
}
