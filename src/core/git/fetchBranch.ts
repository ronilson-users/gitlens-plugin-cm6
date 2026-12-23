// core/git/fetchBranch.ts
//
// Fetch da branch atual, e o que ele divide com o push: trava de rede e
// escolha do remote. Ver docs/plano-fetch-pull-push.md.

import * as git from "isomorphic-git";
import { loadToken } from "../../utils/tokenStore";
import type { GitRepo } from "./gitRepo";
import { createNativeHttp } from "./nativeHttp";
import { authFor, httpsHost } from "./remoteAuth";

let running = false;

/** Uma operação de rede por vez. */
export async function exclusive<T>(run: () => Promise<T>): Promise<T> {
  if (running) throw new Error("Já há uma operação de rede em andamento.");
  running = true;
  try {
    return await run();
  } finally {
    running = false;
  }
}

/** Branch atual, seu remote HTTPS e o que o isomorphic-git precisa. */
export async function networkTarget(repo: GitRepo) {
  if (!window.fs) throw new Error("window.fs is not defined");
  const base = { fs: window.fs, dir: repo.dir };

  const branch = await repo.currentBranch();
  if (branch === null) throw new Error("HEAD solto: troque para uma branch.");

  const configured = await git.getConfig({
    ...base,
    path: `branch.${branch}.remote`,
  });
  const remote = configured && configured !== "." ? configured : "origin";
  const url = (await repo.listRemotes()).find((r) => r.remote === remote)?.url;
  if (!url) throw new Error(`Remote "${remote}" não configurado.`);
  if (!httpsHost(url)) throw new Error("Só remotes HTTPS são suportados.");

  return {
    base,
    branch,
    remote,
    configured,
    network: { http: createNativeHttp(), ...authFor(loadToken) },
  };
}

/** Lança Error com uma mensagem pronta para a tela. */
export async function fetchBranch(repo: GitRepo): Promise<void> {
  await exclusive(async () => {
    const { base, branch, remote, configured, network } = await networkTarget(repo);
    // Branch ainda não publicada: não há ref remoto dela para pedir.
    const published = configured === remote;

    try {
      await git.fetch({
        ...base,
        ...network,
        remote,
        ...(published ? { ref: branch, singleBranch: true } : {}),
        tags: false,
      });
    } catch (err) {
      throw describeNetworkError(err, "Falha no fetch.");
    }
  });
}

export function describeNetworkError(err: unknown, fallback: string): Error {
  const e = err as { code?: string; data?: { statusCode?: number }; message?: string };
  const status = e.data?.statusCode;
  if (e.code === "UserCanceledError" || status === 401) {
    return new Error("Token ausente ou recusado. Confira nas Configurações.");
  }
  if (status === 403) return new Error("O token não tem permissão para isso.");
  if (status === 404) return new Error("Repositório não encontrado no servidor.");
  if (status && status >= 300 && status < 400) {
    return new Error("O servidor redirecionou. Atualize a URL do remote.");
  }
  if (e.code === "PushRejectedError") {
    return new Error("Push recusado: o remoto tem commits novos. Faça pull antes.");
  }
  return new Error(e.message ?? fallback);
}
