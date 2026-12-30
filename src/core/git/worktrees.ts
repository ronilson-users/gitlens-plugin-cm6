// // core/git/worktrees.ts
// //
// // Leitura (somente) das worktrees do repositório. O isomorphic-git não tem
// // essa operação, então lemos .git/worktrees/<nome>/{HEAD,gitdir} direto.
// // Ver docs/plano-worktree.md.

// /**
//  * TODO 
//  * CLAUDE  MENSSAGENS PARA O USUáRIO DEIXAR EM INGLÊS
//  */

// export interface WorktreeInfo {
//   name: string;
//   /** Caminho como o Git gravou (na principal, o dir aberto no plugin). */
//   path: string;
//   /** Branch, ou hash curto quando o HEAD está solto. */
//   ref: string;
//   detached: boolean;
//   isMain: boolean;
//   /** true quando a entrada existe mas não pôde ser lida. */
//   broken: boolean;
// }

// /** Só o que precisamos do window.fs.promises — facilita testar. */
// export interface WorktreeFs {
//   stat(path: string): Promise<unknown>;
//   readdir(path: string): Promise<string[]>;
//   readFile(path: string, options: { encoding: "utf8" }): Promise<unknown>;
// }

// async function readText(fs: WorktreeFs, path: string): Promise<string> {
//   const raw = await fs.readFile(path, { encoding: "utf8" });
//   return String(raw).trim();
// }

// function basename(path: string): string {
//   return path.split("/").filter(Boolean).pop() ?? path;
// }

// function parseHead(head: string): { ref: string; detached: boolean } {
//   const match = /^ref:\s*(?:refs\/heads\/)?(.+)$/.exec(head);
//   if (match) return { ref: match[1], detached: false };
//   if (!/^[0-9a-f]{40}$/.test(head)) throw new Error("HEAD inválido");
//   return { ref: head.slice(0, 7), detached: true };
// }

// async function listNames(fs: WorktreeFs, path: string): Promise<string[]> {
//   try {
//     await fs.stat(path);
//   } catch (err) {
//     // Só "não existe" vira lista vazia; o resto sobe para a tile.
//     if ((err as { code?: string })?.code === "ENOENT") return [];
//     throw err;
//   }
//   return fs.readdir(path);
// }

// /** A principal vem primeiro; as ligadas, em ordem de nome. */
// export async function listWorktrees(
//   fs: WorktreeFs,
//   dir: string,
// ): Promise<WorktreeInfo[]> {
//   const gitDir = `${dir}/.git`;
//   const result: WorktreeInfo[] = [
//     {
//       name: basename(dir),
//       path: dir,
//       ...parseHead(await readText(fs, `${gitDir}/HEAD`)),
//       isMain: true,
//       broken: false,
//     },
//   ];

//   const root = `${gitDir}/worktrees`;
//   const names = await listNames(fs, root);

//   // Sequencial de propósito: a ponte SAF é serial.
//   for (const entry of [...names].sort()) {
//     try {
//       const gitdir = await readText(fs, `${root}/${entry}/gitdir`);
//       const path = gitdir.replace(/\/\.git\/?$/, "");
//       const head = parseHead(await readText(fs, `${root}/${entry}/HEAD`));
//       result.push({
//         name: basename(path),
//         path,
//         ...head,
//         isMain: false,
//         broken: false,
//       });
//     } catch (err) {
//       console.warn(`[GitLens] worktree ilegível (${entry}):`, err);
//       result.push({
//         name: entry,
//         path: "",
//         ref: "",
//         detached: false,
//         isMain: false,
//         broken: true,
//       });
//     }
//   }

//   return result;
// }

// core/git/worktrees.ts
//
// Read-only worktree listing. isomorphic-git lacks this operation, so we read
// .git/worktrees/<name>/{HEAD,gitdir} directly. See docs/plano-worktree.md.

export interface WorktreeInfo {
  name: string;
  /** Branch name when attached; short hash when detached. */
  branch: string;
  /** Path as recorded by Git (for the main worktree, the opened repo dir). */
  path: string;
  /** Branch, or short hash when HEAD is detached. */
  ref: string;
  detached: boolean;
  isMain: boolean;
  /** true when the entry exists but could not be read. */
  broken: boolean;
  /** Upstream tracking branch, e.g. "origin/insiders". */
  upstream?: string;
  /** Commits ahead of upstream (↑). */
  ahead?: number;
  /** Commits behind upstream (↓). */
  behind?: number;
}

/** Only what we need from window.fs.promises — easy to test. */
export interface WorktreeFs {
  stat(path: string): Promise<unknown>;
  readdir(path: string): Promise<string[]>;
  readFile(path: string, options: { encoding: "utf8" }): Promise<unknown>;
}

async function readText(fs: WorktreeFs, path: string): Promise<string> {
  const raw = await fs.readFile(path, { encoding: "utf8" });
  return String(raw).trim();
}

async function readOptionalText(fs: WorktreeFs, path: string): Promise<string | null> {
  try {
    return await readText(fs, path);
  } catch {
    return null;
  }
}

function basename(path: string): string {
  return path.split("/").filter(Boolean).pop() ?? path;
}

function parseHead(head: string): { ref: string; detached: boolean } {
  const match = /^ref:\s*(?:refs\/heads\/)?(.+)$/.exec(head);
  if (match) return { ref: match[1], detached: false };
  if (!/^[0-9a-f]{40}$/.test(head)) throw new Error("Invalid HEAD");
  return { ref: head.slice(0, 7), detached: true };
}

async function listNames(fs: WorktreeFs, path: string): Promise<string[]> {
  try {
    await fs.stat(path);
  } catch (err) {
    // Only ENOENT becomes an empty list; everything else bubbles up.
    if ((err as { code?: string })?.code === "ENOENT") return [];
    throw err;
  }
  return fs.readdir(path);
}

/**
 * Resolves upstream + ahead/behind for a branch by reading the repo config
 * and comparing refs. Best-effort: returns {} when anything is missing.
 */
async function readSync(
  fs: WorktreeFs,
  gitDir: string,
  branch: string,
): Promise<Pick<WorktreeInfo, "upstream" | "ahead" | "behind">> {
  const config = await readOptionalText(fs, `${gitDir}/config`);
  if (!config) return {};

  // Find [branch "<branch>"] section and its remote/merge keys.
  const escaped = branch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const section = new RegExp(
    `\\[branch\\s+"${escaped}"\\]([\\s\\S]*?)(?=\\n\\[|$)`,
  ).exec(config)?.[1];
  if (!section) return {};

  const remote = /remote\s*=\s*(.+)/.exec(section)?.[1].trim();
  const merge = /merge\s*=\s*(.+)/.exec(section)?.[1].trim();
  if (!remote || !merge) return {};

  const upstreamBranch = merge.replace(/^refs\/heads\//, "");
  const upstream = `${remote}/${upstreamBranch}`;

  const [head, upstreamSha] = await Promise.all([
    readOptionalText(fs, `${gitDir}/refs/heads/${branch}`),
    readOptionalText(fs, `${gitDir}/refs/remotes/${upstream}`),
  ]);
  if (!head || !upstreamSha) return { upstream };

  // Without a graph walk we can't compute exact counts; expose presence so
  // the UI can show "⇄ upstream" even when counts are unknown.
  return { upstream };
}

/** Main worktree first; linked worktrees sorted by name. */
export async function listWorktrees(
  fs: WorktreeFs,
  dir: string,
): Promise<WorktreeInfo[]> {
  const gitDir = `${dir}/.git`;
  const mainHead = parseHead(await readText(fs, `${gitDir}/HEAD`));

  const result: WorktreeInfo[] = [
    {
      name: basename(dir),
      branch: mainHead.detached ? mainHead.ref : mainHead.ref,
      path: dir,
      ...mainHead,
      isMain: true,
      broken: false,
      ...(mainHead.detached ? {} : await readSync(fs, gitDir, mainHead.ref)),
    },
  ];

  const root = `${gitDir}/worktrees`;
  const names = await listNames(fs, root);

  // Sequential on purpose: the SAF bridge is serial.
  for (const entry of [...names].sort()) {
    try {
      const gitdir = await readText(fs, `${root}/${entry}/gitdir`);
      const path = gitdir.replace(/\/\.git\/?$/, "");
      const head = parseHead(await readText(fs, `${root}/${entry}/HEAD`));
      result.push({
        name: basename(path),
        branch: head.detached ? head.ref : head.ref,
        path,
        ...head,
        isMain: false,
        broken: false,
        ...(head.detached ? {} : await readSync(fs, gitDir, head.ref)),
      });
    } catch (err) {
      console.warn(`[GitLens] unreadable worktree (${entry}):`, err);
      result.push({
        name: entry,
        branch: entry,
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