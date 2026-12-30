// core/git/syncState.ts
//
// Branch atual e quanto ela está à frente/atrás do upstream (somente
// leitura, sem fetch). Ver docs/plano-statusbar.md.

/**
 * TODO 
 * CLAUDE  TEXTOS PARA O USUáRIO DEIXAR EM INGLÊS
 *
 *  LIMIT  [ cabe ter uma config para que o usuario possa aumentar ou diminuir deixando claro que interfere no desempenho ]
 */


/** Máximo de commits contados de cada lado. */
const LIMIT = 200;
/** Teto de leituras, para o histórico em comum não virar milhares de IPCs. */
const MAX_READS = LIMIT * 3;

const LOCAL = 1;
const REMOTE = 2;
const BOTH = LOCAL | REMOTE;

export interface CommitNode {
  parents: string[];
  timestamp: number;
}

export interface SyncSource {
  currentBranch(): Promise<string | null>;
  /** "" quando o repositório não tem commits. */
  headOid(): Promise<string>;
  getConfig(path: string): Promise<string | undefined>;
  resolveRef(ref: string): Promise<string>;
  readCommit(oid: string): Promise<CommitNode>;
}

export type Sync =
  | { kind: "none" }
  | { kind: "publish" }
  | {
      kind: "tracking";
      ahead: number;
      behind: number;
      /** Commits só no local (para enviar). */
      aheadOids: string[];
      /** Commits só no upstream (para receber). */
      behindOids: string[];
    }
  | { kind: "unknown" };

export interface SyncState {
  /** Nome da branch, ou hash curto com HEAD solto. */
  label: string;
  detached: boolean;
  /** null quando a leitura falhou: mostrar só a branch. */
  sync: Sync | null;
}

export interface Upstream {
  /** Nome curto, ex.: "origin/main". */
  name: string;
  /** Ref completo, para resolver ou ler o log. */
  ref: string;
}

/** null quando a branch não tem upstream configurado. */
export async function readUpstream(
  getConfig: SyncSource["getConfig"],
  branch: string,
): Promise<Upstream | null> {
  const remote = await getConfig(`branch.${branch}.remote`);
  const merge = await getConfig(`branch.${branch}.merge`);
  if (!remote || !merge) return null;

  const short = merge.replace(/^refs\/heads\//, "");
  // remote "." = o upstream é uma branch local.
  return remote === "."
    ? { name: short, ref: merge }
    : { name: `${remote}/${short}`, ref: `refs/remotes/${remote}/${short}` };
}

export async function readSyncState(source: SyncSource): Promise<SyncState> {
  const branch = await source.currentBranch();
  const head = await source.headOid();

  if (branch === null) {
    return { label: head.slice(0, 7), detached: true, sync: { kind: "none" } };
  }

  const state = { label: branch, detached: false };
  if (!head) return { ...state, sync: { kind: "none" } };

  try {
    return { ...state, sync: await readSync(source, branch, head) };
  } catch (err) {
    console.warn("[Git Scope Lens] syncState:", err);
    return { ...state, sync: null };
  }
}

async function readSync(
  source: SyncSource,
  branch: string,
  head: string,
): Promise<Sync> {
  const tracked = await readUpstream((path) => source.getConfig(path), branch);
  if (!tracked) return { kind: "publish" };

  try {
    const upstream = await source.resolveRef(tracked.ref);
    return await countAheadBehind(source, head, upstream);
  } catch (err) {
    console.warn("[Git Scope Lens] syncState: upstream ilegível:", err);
    return { kind: "unknown" };
  }
}

/**
 * Percorre os dois lados do commit mais novo para o mais antigo, marcando
 * de onde cada um é alcançável, até só restar histórico em comum.
 */
async function countAheadBehind(
  source: SyncSource,
  head: string,
  upstream: string,
): Promise<Sync> {
  if (head === upstream) {
    return { kind: "tracking", ahead: 0, behind: 0, aheadOids: [], behindOids: [] };
  }

  const flags = new Map<string, number>();
  const nodes = new Map<string, CommitNode>();
  const queue = new Set<string>();

  async function mark(oid: string, flag: number): Promise<void> {
    const before = flags.get(oid) ?? 0;
    const after = before | flag;
    if (after === before) return;
    flags.set(oid, after);
    if (!nodes.has(oid)) nodes.set(oid, await source.readCommit(oid));
    queue.add(oid);
  }

  await mark(head, LOCAL);
  await mark(upstream, REMOTE);

  while ([...queue].some((oid) => flags.get(oid) !== BOTH)) {
    if (nodes.size > MAX_READS) return { kind: "unknown" };

    let newest = "";
    for (const oid of queue) {
      if (!newest || nodes.get(oid)!.timestamp > nodes.get(newest)!.timestamp) {
        newest = oid;
      }
    }
    queue.delete(newest);
    for (const parent of nodes.get(newest)!.parents) {
      await mark(parent, flags.get(newest)!);
    }
  }

  const aheadOids: string[] = [];
  const behindOids: string[] = [];
  for (const [oid, flag] of flags) {
    if (flag === LOCAL) aheadOids.push(oid);
    else if (flag === REMOTE) behindOids.push(oid);
  }
  const ahead = aheadOids.length;
  const behind = behindOids.length;
  if (ahead > LIMIT || behind > LIMIT) return { kind: "unknown" };

  return { kind: "tracking", ahead, behind, aheadOids, behindOids };
}
