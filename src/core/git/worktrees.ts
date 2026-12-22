// core/git/worktrees.ts
//
// Leitura (somente) das worktrees do repositório. O isomorphic-git não tem
// essa operação, então lemos .git/worktrees/<nome>/{HEAD,gitdir} direto.
// Ver docs/plano-worktree.md.

export interface WorktreeInfo {
  name: string;
  /** Caminho como o Git gravou (na principal, o dir aberto no plugin). */
  path: string;
  /** Branch, ou hash curto quando o HEAD está solto. */
  ref: string;
  detached: boolean;
  isMain: boolean;
  /** true quando a entrada existe mas não pôde ser lida. */
  broken: boolean;
}

/** Só o que precisamos do window.fs.promises — facilita testar. */
export interface WorktreeFs {
  stat(path: string): Promise<unknown>;
  readdir(path: string): Promise<string[]>;
  readFile(path: string, options: { encoding: "utf8" }): Promise<unknown>;
}

async function readText(fs: WorktreeFs, path: string): Promise<string> {
  const raw = await fs.readFile(path, { encoding: "utf8" });
  return String(raw).trim();
}

function basename(path: string): string {
  return path.split("/").filter(Boolean).pop() ?? path;
}

function parseHead(head: string): { ref: string; detached: boolean } {
  const match = /^ref:\s*(?:refs\/heads\/)?(.+)$/.exec(head);
  if (match) return { ref: match[1], detached: false };
  if (!/^[0-9a-f]{40}$/.test(head)) throw new Error("HEAD inválido");
  return { ref: head.slice(0, 7), detached: true };
}

async function listNames(fs: WorktreeFs, path: string): Promise<string[]> {
  try {
    await fs.stat(path);
  } catch (err) {
    // Só "não existe" vira lista vazia; o resto sobe para a tile.
    if ((err as { code?: string })?.code === "ENOENT") return [];
    throw err;
  }
  return fs.readdir(path);
}

/** A principal vem primeiro; as ligadas, em ordem de nome. */
export async function listWorktrees(
  fs: WorktreeFs,
  dir: string,
): Promise<WorktreeInfo[]> {
  const gitDir = `${dir}/.git`;
  const result: WorktreeInfo[] = [
    {
      name: basename(dir),
      path: dir,
      ...parseHead(await readText(fs, `${gitDir}/HEAD`)),
      isMain: true,
      broken: false,
    },
  ];

  const root = `${gitDir}/worktrees`;
  const names = await listNames(fs, root);

  // Sequencial de propósito: a ponte SAF é serial.
  for (const entry of [...names].sort()) {
    try {
      const gitdir = await readText(fs, `${root}/${entry}/gitdir`);
      const path = gitdir.replace(/\/\.git\/?$/, "");
      const head = parseHead(await readText(fs, `${root}/${entry}/HEAD`));
      result.push({
        name: basename(path),
        path,
        ...head,
        isMain: false,
        broken: false,
      });
    } catch (err) {
      console.warn(`[GitLens] worktree ilegível (${entry}):`, err);
      result.push({
        name: entry,
        path: "",
        ref: "",
        detached: false,
        isMain: false,
        broken: true,
      });
    }
  }

  return result;
}
