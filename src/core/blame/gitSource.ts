// core/blame/gitSource.ts
//
// BlameSource sobre o isomorphic-git, otimizada para fs LENTO (SAF do Android,
// onde cada leitura de arquivo é uma chamada IPC).
//
// Por que não usar git.log({ filepath }): ele relê commits e árvores a cada
// chamada (~60 leituras por arquivo num repo de 12 commits). Aqui:
//  - cada commit e cada árvore é lido UMA vez e fica em memória (objetos do git
//    são imutáveis, então o cache nunca fica velho);
//  - o histórico do arquivo é achado comparando o oid do blob entre cada commit
//    e o pai (primeiro pai, como `git blame --first-parent`);
//  - o conteúdo do blob só é lido quando o oid muda, e é reaproveitado.
// Resultado: o segundo arquivo do mesmo repo quase não custa leitura.

import type { BlameSource, CommitInfo } from "./types";

const MAX_WALK = 5000; // trava de segurança contra históricos gigantes
const MAX_BLOBS = 128;

function isNotFound(e: unknown): boolean {
  const err = e as { code?: string; name?: string } | null;
  return err?.code === "NotFoundError" || err?.name === "NotFoundError";
}

interface TreeEntry {
  path: string;
  oid: string;
  type: string;
}

export interface GitSourceArgs {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  git: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fs: any;
  dir: string;
  ref?: string;
  /** chamado a cada leitura de objeto (útil para medir/depurar) */
  onRead?: (kind: "commit" | "tree" | "blob") => void;
}

export function createCachedGitSource(args: GitSourceArgs): BlameSource {
  const { git, fs, dir, onRead } = args;
  const ref = args.ref ?? "HEAD";
  const cache = {}; // cache interno do isomorphic-git (packfiles/index)

  const commits = new Map<string, Promise<CommitInfo>>();
  const trees = new Map<string, Promise<TreeEntry[]>>();
  const blobs = new Map<string, Promise<Uint8Array>>();

  function memo<T>(
    map: Map<string, Promise<T>>,
    key: string,
    load: () => Promise<T>,
  ): Promise<T> {
    let p = map.get(key);
    if (!p) {
      p = load().catch((e) => {
        map.delete(key); // não guarda falha
        throw e;
      });
      map.set(key, p);
    }
    return p;
  }

  const readCommit = (oid: string): Promise<CommitInfo> =>
    memo(commits, oid, async () => {
      onRead?.("commit");
      const r = await git.readCommit({ fs, dir, oid, cache });
      return { oid: r.oid, commit: r.commit } as CommitInfo;
    });

  const readTree = (oid: string): Promise<TreeEntry[]> =>
    memo(trees, oid, async () => {
      onRead?.("tree");
      const r = await git.readTree({ fs, dir, oid, cache });
      return r.tree as TreeEntry[];
    });

  const readBlob = (oid: string): Promise<Uint8Array> =>
    memo(blobs, oid, async () => {
      onRead?.("blob");
      const r = await git.readBlob({ fs, dir, oid, cache });
      while (blobs.size >= MAX_BLOBS) {
        const oldest = blobs.keys().next().value;
        if (oldest === undefined) break;
        blobs.delete(oldest);
      }
      return r.blob as Uint8Array;
    });

  /** oid do blob de `filepath` naquele commit; null se não existir lá. */
  async function blobOidAt(
    commitOid: string,
    filepath: string,
  ): Promise<string | null> {
    let treeOid: string;
    try {
      treeOid = (await readCommit(commitOid)).commit.tree as string;
    } catch (e) {
      if (isNotFound(e)) return null; // commit ausente (clone raso): fronteira
      throw e;
    }
    const parts = filepath.split("/");
    for (let i = 0; i < parts.length; i++) {
      const entries = await readTree(treeOid);
      const entry = entries.find((t) => t.path === parts[i]);
      if (!entry) return null;
      if (i === parts.length - 1) return entry.type === "blob" ? entry.oid : null;
      if (entry.type !== "tree") return null;
      treeOid = entry.oid;
    }
    return null;
  }

  return {
    resolveHead: () => git.resolveRef({ fs, dir, ref }),

    log: async (filepath, depth) => {
      let tip: string;
      try {
        tip = await git.resolveRef({ fs, dir, ref });
      } catch (e) {
        if (isNotFound(e)) return [];
        throw e;
      }

      let curOid = tip;
      let curBlob = await blobOidAt(tip, filepath);
      if (curBlob === null) return []; // untracked / não existe no HEAD

      const out: CommitInfo[] = [];
      // por que o laço parou: "end" = achou a criação do arquivo,
      // "depth" = atingiu `depth` commits, "limit" = estourou MAX_WALK
      let stop: "end" | "depth" | "limit" = "limit";

      for (let walked = 0; walked < MAX_WALK; walked++) {
        const c = await readCommit(curOid);
        const parentOid = c.commit.parent[0];
        const parentBlob = parentOid ? await blobOidAt(parentOid, filepath) : null;

        // o commit mudou o arquivo (ou o criou) se o blob difere do pai
        if (parentBlob !== curBlob) {
          out.push(c);
          if (out.length >= depth) {
            stop = "depth";
            break;
          }
        }
        if (!parentOid || parentBlob === null) {
          stop = "end"; // chegou à criação
          break;
        }
        curOid = parentOid;
        curBlob = parentBlob;
      }

      // Estourou MAX_WALK sem achar nenhuma mudança (ou sem chegar à criação):
      // o arquivo é idêntico desde `curOid`. Usa esse commit como fronteira em
      // vez de devolver [] (que seria confundido com "arquivo untracked").
      if (stop === "limit" && out[out.length - 1]?.oid !== curOid) {
        const boundary = await readCommit(curOid);
        out.push({ ...boundary, boundary: true });
      }
      return out;
    },

    readFileAt: async (oid, filepath) => {
      try {
        const b = await blobOidAt(oid, filepath);
        if (!b) return null;
        return await readBlob(b);
      } catch (e) {
        if (isNotFound(e)) return null;
        throw e;
      }
    },
  };
}
