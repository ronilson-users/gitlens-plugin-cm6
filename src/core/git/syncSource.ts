// core/git/syncSource.ts
//
// Liga o syncState ao isomorphic-git.

import * as git from "isomorphic-git";
import type { GitRepo } from "./gitRepo";
import type { SyncSource } from "./syncState";

export function createSyncSource(repo: GitRepo): SyncSource {
  const base = () => {
    if (!window.fs) throw new Error("window.fs is not defined");
    return { fs: window.fs, dir: repo.dir };
  };

  return {
    currentBranch: () => repo.currentBranch(),
    headOid: () => repo.readHeadOid(),
    getConfig: (path) => git.getConfig({ ...base(), path }),
    resolveRef: (ref) => git.resolveRef({ ...base(), ref }),
    readCommit: async (oid) => {
      const { commit } = await git.readCommit({ ...base(), oid });
      return { parents: commit.parent, timestamp: commit.committer.timestamp };
    },
  };
}
