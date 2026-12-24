// ui/CommitGraph/commitLink.ts

const REMOTE =
  /^(?:(?:https?|ssh|git):\/\/(?:[^@/]+@)?|[^@/:]+@)(github\.com|gitlab\.com|bitbucket\.org)(?::\d+\/|[:/])(.+?)(?:\.git)?\/?$/;

/**
 * Link web do commit a partir da URL do remote; null se o host não for conhecido.
 * Usuário e token da URL nunca entram no link.
 */
export function commitUrl(remoteUrl: string, oid: string): string | null {
  const match = remoteUrl.trim().match(REMOTE);
  if (!match) return null;
  const [, host, path] = match;
  const segment =
    host === "gitlab.com" ? "-/commit" : host === "bitbucket.org" ? "commits" : "commit";
  return `https://${host}/${path}/${segment}/${oid}`;
}
