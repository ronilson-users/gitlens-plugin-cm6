// core/diffmarks/baseSource.ts
//
// Lê, do git, as duas bases possíveis para as marcas de mudança de UM arquivo:
//   - index (stage): "o que eu ainda não dei +"  → avaliar antes do stage;
//   - HEAD: "tudo que ainda não foi commitado".
//
// Só devolve OIDs (barato: não lê conteúdo). O conteúdo vem do leitor de blobs,
// que guarda em memória por OID (objetos do git são imutáveis, nunca fica velho).
// A "impressão digital" (HEAD + .git/index) permite saber, com poucas leituras,
// se as bases mudaram (stage, commit, checkout) sem refazer o walk toda hora.

export interface BaseOids {
  head: string | null;
  index: string | null;
}

interface GitCtx {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  git: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fs: any;
  dir: string;
}

function isNotFound(e: unknown): boolean {
  const err = e as { code?: string; name?: string } | null;
  return err?.code === "NotFoundError" || err?.name === "NotFoundError";
}

/** OIDs do arquivo no HEAD e no index. null = não existe naquele lado. */
export async function readBaseOids(
  args: GitCtx & { filepath: string },
): Promise<BaseOids> {
  const { git, fs, dir, filepath } = args;

  const run = async (withHead: boolean): Promise<BaseOids> => {
    const trees = withHead ? [git.TREE({ ref: "HEAD" }), git.STAGE()] : [git.STAGE()];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const oidOf = async (e: any): Promise<string | null> =>
      e && (await e.type()) === "blob" ? ((await e.oid()) as string) : null;

    const res = await git.walk({
      fs,
      dir,
      trees,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      map: async (fp: string, entries: any[]) => {
        if (fp === ".") return undefined; // desce
        if (fp === filepath) {
          const h = withHead ? entries[0] : null;
          const s = withHead ? entries[1] : entries[0];
          return { head: await oidOf(h), index: await oidOf(s) } as BaseOids;
        }
        // só desce nas pastas que levam ao arquivo; o resto é podado
        return filepath.startsWith(fp + "/") ? undefined : null;
      },
    });
    return (res as BaseOids[])[0] ?? { head: null, index: null };
  };

  try {
    return await run(true);
  } catch (e) {
    if (isNotFound(e)) return run(false); // repo sem commits: só existe o index
    throw e;
  }
}

/**
 * Muda quando o HEAD muda (commit/checkout) ou o .git/index é reescrito
 * (stage/unstage). Custa ~3 leituras. Se o SAF não informar a data do index,
 * o PromiseFs inventa um valor que nunca se repete: aí a impressão digital
 * muda sempre (recalcula à toa, mas nunca deixa a base velha).
 */
export async function baseFingerprint(args: GitCtx): Promise<string> {
  const { git, fs, dir } = args;
  let head = "-";
  try {
    head = (await git.resolveRef({ fs, dir, ref: "HEAD" })) as string;
  } catch {
    /* repo sem commits */
  }
  let idx = "noindex";
  try {
    const st = await fs.promises.stat(`${dir}/.git/index`);
    idx = `${st.size}:${st.mtimeMs}`;
  } catch {
    /* sem index ainda */
  }
  return `${head}|${idx}`;
}

/** Leitor de blobs com memória por OID (limitado, para não crescer sem fim). */
export function createBlobReader(args: GitCtx, max = 64): (oid: string) => Promise<Uint8Array> {
  const { git, fs, dir } = args;
  const memo = new Map<string, Promise<Uint8Array>>();
  return (oid: string) => {
    let p = memo.get(oid);
    if (!p) {
      while (memo.size >= max) {
        const oldest = memo.keys().next().value;
        if (oldest === undefined) break;
        memo.delete(oldest);
      }
      p = (git.readBlob({ fs, dir, oid }) as Promise<{ blob: Uint8Array }>)
        .then((r) => r.blob)
        .catch((e: unknown) => {
          memo.delete(oid);
          throw e;
        });
      memo.set(oid, p);
    }
    return p;
  };
}
