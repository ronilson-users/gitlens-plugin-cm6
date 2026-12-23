// core/git/pushBranch.ts
//
// Push só da branch atual, com confirmação e sem force.
// Ver docs/plano-fetch-pull-push.md.

import * as git from "isomorphic-git";
import { describeNetworkError, exclusive, networkTarget } from "./fetchBranch";
import type { GitRepo } from "./gitRepo";

/**
 * false = nada foi enviado porque o usuário cancelou.
 * Lança Error com uma mensagem pronta para a tela.
 */
export async function pushBranch(
  repo: GitRepo,
  confirm: (question: string) => boolean,
): Promise<boolean> {
  return exclusive(async () => {
    const { base, branch, remote, configured, network } = await networkTarget(repo);
    if (configured === ".") throw new Error("O upstream é uma branch local.");

    const { sync } = await repo.syncState();
    let question: string;
    if (sync?.kind === "publish") {
      question = `Publicar a branch "${branch}" em ${remote}?`;
    } else if (sync?.kind === "tracking") {
      if (sync.behind > 0) throw new Error("Há commits para receber. Faça pull antes.");
      if (sync.ahead === 0) throw new Error("Nada para enviar.");
      question = `Enviar ${sync.ahead} commit(s) de "${branch}" para ${remote}?`;
    } else if (sync?.kind === "unknown") {
      question = `Enviar a branch "${branch}" para ${remote}?`;
    } else {
      throw new Error("Nada para enviar.");
    }
    if (!confirm(question)) return false;

    const merge = await git.getConfig({ ...base, path: `branch.${branch}.merge` });
    const remoteRef = merge ?? `refs/heads/${branch}`;
    try {
      await git.push({ ...base, ...network, remote, ref: branch, remoteRef });
    } catch (err) {
      throw describeNetworkError(err, "Falha no push.");
    }

    // Primeira publicação: grava o upstream, como o `push -u`.
    if (!configured || !merge) {
      await git.setConfig({ ...base, path: `branch.${branch}.remote`, value: remote });
      await git.setConfig({ ...base, path: `branch.${branch}.merge`, value: remoteRef });
    }
    return true;
  });
}
