// core/git/contributors.ts
//
// Agrupa commits por autor. Função pura: quem lê o histórico é a tile.
// Ver docs/plano-contributors.md.

/** Formato mínimo de um item de git.log(). */
export interface LogEntry {
  commit: {
    author: { name: string; email: string; timestamp: number };
  };
}

export interface Contributor {
  name: string;
  /** Em minúsculas; é a chave do agrupamento. */
  email: string;
  commits: number;
  /** Segundos desde 1970, como o Git grava. */
  lastTimestamp: number;
}

export function groupContributors(log: LogEntry[]): Contributor[] {
  const byEmail = new Map<string, Contributor>();

  for (const { commit } of log) {
    const { name, email, timestamp } = commit.author;
    const key = email.trim().toLowerCase();
    // Sem e-mail, agrupa pelo nome para não juntar pessoas diferentes.
    const id = key || `nome:${name}`;
    const found = byEmail.get(id);

    if (!found) {
      byEmail.set(id, { name, email: key, commits: 1, lastTimestamp: timestamp });
      continue;
    }
    found.commits += 1;
    // A ordem do log não é garantida pela data do autor (rebase, cherry-pick).
    if (timestamp > found.lastTimestamp) {
      found.lastTimestamp = timestamp;
      found.name = name;
    }
  }

  return [...byEmail.values()].sort(
    (a, b) => b.commits - a.commits || b.lastTimestamp - a.lastTimestamp,
  );
}
