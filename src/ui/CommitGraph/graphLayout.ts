// ui/CommitGraph/graphLayout.ts
//
// Cálculo puro do layout do commit graph: sem DOM e sem isomorphic-git.
//
// Uso:
//   const rows = layoutGraph(sortCommits([...logMain, ...logDev]));
//
// Cada linha devolve a coluna (lane) do commit e os segmentos a desenhar.
// Um segmento "top" vai do topo da linha até o meio (coluna from → to);
// um segmento "bottom" vai do meio até a base (coluna from → to).

export interface GraphCommit {
  oid: string;
  parent?: string[];
  author: { timestamp: number };
}

export interface Segment {
  half: "top" | "bottom";
  from: number;
  to: number;
  /** Índice sequencial da linha de desenvolvimento; use % paleta.length. */
  color: number;
}

export interface GraphRow<T extends GraphCommit = GraphCommit> {
  commit: T;
  lane: number;
  color: number;
  segments: Segment[];
  /** Quantidade de colunas que esta linha ocupa. */
  width: number;
}

/**
 * Remove repetidos (o mesmo commit aparece no log de várias branches) e
 * ordena para que todo filho venha antes dos pais. Entre os commits
 * liberados, o mais recente vem primeiro.
 */
export function sortCommits<T extends GraphCommit>(commits: T[]): T[] {
  const byOid = new Map<string, T>();
  for (const c of commits) byOid.set(c.oid, c);

  // Quantos filhos de cada commit ainda não foram emitidos.
  const pending = new Map<string, number>();
  for (const c of byOid.values()) {
    for (const p of new Set(c.parent ?? [])) {
      if (byOid.has(p)) pending.set(p, (pending.get(p) ?? 0) + 1);
    }
  }

  const ready = [...byOid.values()].filter((c) => !pending.has(c.oid));
  const result: T[] = [];

  while (ready.length > 0) {
    let newest = 0;
    for (let i = 1; i < ready.length; i++) {
      if (ready[i].author.timestamp > ready[newest].author.timestamp) newest = i;
    }
    const [next] = ready.splice(newest, 1);
    result.push(next);

    for (const p of new Set(next.parent ?? [])) {
      const parent = byOid.get(p);
      if (!parent) continue; // fora do depth carregado
      const left = (pending.get(p) ?? 0) - 1;
      pending.set(p, left);
      if (left === 0) ready.push(parent);
    }
  }

  return result;
}

interface Lane {
  /** Próximo commit esperado nesta coluna. */
  oid: string;
  color: number;
}

function freeIndex(lanes: (Lane | null)[]): number {
  const i = lanes.indexOf(null);
  return i === -1 ? lanes.length : i;
}

/** `commits` precisa estar na ordem devolvida por sortCommits(). */
export function layoutGraph<T extends GraphCommit>(commits: T[]): GraphRow<T>[] {
  const lanes: (Lane | null)[] = [];
  let nextColor = 0;

  return commits.map((commit) => {
    const segments: Segment[] = [];

    const found = lanes.findIndex((l) => l?.oid === commit.oid);
    const lane = found === -1 ? freeIndex(lanes) : found;
    const color = found === -1 ? nextColor++ : lanes[lane]!.color;
    let width = lane + 1;

    // Metade de cima: colunas que chegam neste commit ou passam direto.
    lanes.forEach((l, i) => {
      if (!l) return;
      const to = l.oid === commit.oid ? lane : i;
      segments.push({ half: "top", from: i, to, color: l.color });
      width = Math.max(width, i + 1);
    });

    // Libera as colunas que terminaram aqui.
    lanes.forEach((l, i) => {
      if (l?.oid === commit.oid) lanes[i] = null;
    });

    // Colunas que só atravessam a linha.
    lanes.forEach((l, i) => {
      if (l) segments.push({ half: "bottom", from: i, to: i, color: l.color });
    });

    // Primeiro pai continua na mesma coluna; os demais (merge) reaproveitam
    // a coluna que já espera por eles ou abrem uma nova.
    [...new Set(commit.parent ?? [])].forEach((oid, index) => {
      let to = lane;
      if (index > 0) {
        to = lanes.findIndex((l) => l?.oid === oid);
        if (to === -1) {
          to = freeIndex(lanes);
          lanes[to] = { oid, color: nextColor++ };
        }
      } else {
        lanes[lane] = { oid, color };
      }
      segments.push({ half: "bottom", from: lane, to, color: lanes[to]!.color });
      width = Math.max(width, to + 1);
    });

    // Corta colunas vazias do fim para o graph não alargar à toa.
    while (lanes.length > 0 && !lanes[lanes.length - 1]) lanes.pop();

    return { commit, lane, color, segments, width };
  });
}
