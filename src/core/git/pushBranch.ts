// core/git/pushBranch.ts
//
// Push só da branch atual, com confirmação e sem force.
// Ver docs/plano-fetch-pull-push.md.

import * as git from "isomorphic-git";
import { describeNetworkError, exclusive, networkTarget } from "./fetchBranch";
import type { GitRepo } from "./gitRepo";
import { setPushStatus } from "./pushStatus";

/**
 * false = nada foi enviado porque o usuário cancelou.
 * Lança Error com uma mensagem pronta para a tela.
 */
export async function pushBranch(
  repo: GitRepo,
  confirm: (question: string) => boolean | Promise<boolean>,
): Promise<boolean> {
  return exclusive(async () => {
    const { base, branch, remote, configured, network } = await networkTarget(repo);
    if (configured === ".") throw new Error("The upstream is a local branch.");

    const { sync } = await repo.syncState();
    let question: string;
    if (sync?.kind === "publish") {
      question = `Publish branch "${branch}" to ${remote}?`;
    } else if (sync?.kind === "tracking") {
      if (sync.behind > 0) throw new Error("There are commits to receive. Pull first.");
      if (sync.ahead === 0) throw new Error("Nothing to push.");
      question = `Push ${sync.ahead} commit(s) from "${branch}" to ${remote}?`;
    } else if (sync?.kind === "unknown") {
      question = `Push branch "${branch}" to ${remote}?`;
    } else {
      throw new Error("Nothing to push.");
    }
    if (!(await confirm(question))) return false;

    const merge = await git.getConfig({ ...base, path: `branch.${branch}.merge` });
    const remoteRef = merge ?? `refs/heads/${branch}`;
    setPushStatus({ state: "sending" });
    try {
      await git.push({
        ...base,
        ...network,
        remote,
        ref: branch,
        remoteRef,
        onProgress: ({ loaded, total }) =>
          setPushStatus({
            state: "sending",
            percent: total ? Math.round((loaded / total) * 100) : undefined,
          }),
      });
    } catch (err) {
      const failure = describeNetworkError(err, "Push failed.");
      setPushStatus({ state: "error", message: failure.message });
      throw failure;
    }
    setPushStatus({ state: "done" });

    // Primeira publicação: grava o upstream, como o `push -u`.
    if (!configured || !merge) {
      await git.setConfig({ ...base, path: `branch.${branch}.remote`, value: remote });
      await git.setConfig({ ...base, path: `branch.${branch}.merge`, value: remoteRef });
    }
    return true;
  });
}
