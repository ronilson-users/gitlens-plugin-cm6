// ui/CommitGraph/graphFilter.ts
//
// Busca e filtro de autor do Commits Graph. Funções puras: só olham os
// commits já carregados. Ver docs/plano-commits-graph.md.

import type { CommitInfo } from "../../core/git/gitRepo";

export interface GraphFilter {
  query: string;
  /** E-mail em minúsculas; "" = todos os autores. */
  author: string;
}

/** Nomes por oid da ponta, no mesmo formato que o loadGraph devolve. */
export interface CommitRefs {
  refs: Map<string, string[]>;
  tags: Map<string, string[]>;
}

export function isFiltering(filter: GraphFilter): boolean {
  return filter.query.trim() !== "" || filter.author !== "";
}

export function matchesCommit(
  commit: CommitInfo,
  filter: GraphFilter,
  { refs, tags }: CommitRefs,
): boolean {
  const email = commit.author.email.trim().toLowerCase();
  if (filter.author && email !== filter.author) return false;

  const query = filter.query.trim().toLowerCase();
  if (!query) return true;

  // Hash só pelo começo: "ab" no meio do oid casaria com quase tudo.
  if (commit.oid.startsWith(query)) return true;

  return [
    commit.message,
    commit.author.name,
    email,
    ...(refs.get(commit.oid) ?? []),
    ...(tags.get(commit.oid) ?? []),
  ].some((text) => text.toLowerCase().includes(query));
}
