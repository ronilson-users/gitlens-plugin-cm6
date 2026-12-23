// core/git/remoteAuth.ts
//
// Que token pode ir para qual host. Ver docs/plano-fetch-pull-push.md.

import type { TokenKey } from "../../utils/tokenStore";

const HOSTS: Record<string, { key: TokenKey; username: (token: string) => string; password: (token: string) => string }> = {
  "github.com": {
    key: "githubToken",
    username: () => "x-access-token",
    password: (token) => token,
  },
  "gitlab.com": {
    key: "gitlabToken",
    username: () => "oauth2",
    password: (token) => token,
  },
};

/** null se não for HTTPS (SSH, http puro, caminho local). */
export function httpsHost(url: string): string | null {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.host : null;
  } catch {
    return null;
  }
}

/** Callbacks do isomorphic-git; o token só sai para o host dele. */
export function authFor(loadToken: (key: TokenKey) => Promise<string>) {
  return {
    async onAuth(url: string) {
      const host = httpsHost(url);
      const rule = host ? HOSTS[host] : undefined;
      if (!rule) return { cancel: true };
      const token = await loadToken(rule.key);
      if (!token) return { cancel: true };
      return { username: rule.username(token), password: rule.password(token) };
    },
    // Token recusado: desiste em vez de repetir.
    onAuthFailure: () => ({ cancel: true }),
  };
}
