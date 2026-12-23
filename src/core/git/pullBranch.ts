// core/git/pullBranch.ts
//
// Pull só fast-forward: fetch e avanço da branch atual.
// Ver docs/plano-fetch-pull-push.md.

import { fetchBranch } from "./fetchBranch";
import type { GitRepo } from "./gitRepo";

/** Devolve quantos commits entraram. Lança Error com mensagem para a tela. */
export async function pullBranch(repo: GitRepo): Promise<number> {
  // Antes da rede: com mudanças locais nem vale buscar.
  if (await repo.hasUncommittedChanges()) {
    throw new Error("Há mudanças não commitadas. Faça commit ou stash antes.");
  }
  await fetchBranch(repo);

  const { sync } = await repo.syncState();
  if (sync?.kind === "publish") throw new Error("Branch não publicada.");
  if (sync?.kind !== "tracking") {
    throw new Error("Não foi possível comparar. Use o terminal.");
  }
  if (sync.behind === 0) return 0;
  if (sync.ahead > 0) {
    throw new Error("As branches divergiram. Resolva o merge no terminal.");
  }

  const upstream = await repo.upstream();
  const [latest] = await repo.log({ ref: upstream!.ref, depth: 1 });
  await repo.fastForward(latest.oid);
  return sync.behind;
}
