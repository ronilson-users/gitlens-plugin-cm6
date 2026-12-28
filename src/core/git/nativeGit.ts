/**
 * TODO 
 * CLAUDE  TEXTOS PARA O USUáRIO DEIXAR EM INGLÊS
 */

// core/git/nativeGit.ts — usa o Git real nas pastas do terminal do Acode.
// Nas demais pastas, o GitRepo segue com o isomorphic-git.
import type { CommitInfo, GitAuthor, RawFileStatus } from "./gitRepo";

const TERMINAL = /com\.foxdebug\.acode\/files(\/public(?:\/.*?)?)\/?$/;

export function terminalPath(dir: string): string | null {
  const match = dir.match(TERMINAL);
  return match ? decodeURIComponent(match[1]) : null;
}

const q = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;

async function sh(dir: string, command: string): Promise<string> {
  const executor = (window as any).Executor;
  // O Executor usa "exec": cd só funciona dentro de um shell.
  const script = `cd ${q(terminalPath(dir)!)} && ${command}`;
  const output = await executor.execute(`sh -c ${q(script)}`, true);
  return String(output ?? "");
}

// XY do "git status --porcelain" → head, workdir, stage (como no statusMatrix)
const CODES: Record<string, [number, number, number]> = {
  "??": [0, 2, 0], "A ": [0, 2, 2], AM: [0, 2, 3], AD: [0, 0, 3],
  "M ": [1, 2, 2], " M": [1, 2, 1], MM: [1, 2, 3],
  "D ": [1, 0, 0], " D": [1, 0, 1], MD: [1, 0, 3],
};

async function status(dir: string, filepath?: string): Promise<RawFileStatus[]> {
  // "echo ." protege o espaço inicial da primeira linha caso a saída seja aparada.
  const output = await sh(
    dir,
    `echo . && git -c core.quotePath=false status --porcelain --no-renames -uall` +
      (filepath ? ` -- ${q(filepath)}` : ""),
  );
  return output
    .split("\n")
    .slice(1)
    .filter((line) => line.length > 3)
    .map((line) => {
      const [head, workdir, stage] = CODES[line.slice(0, 2)] ?? [1, 2, 3];
      const x = line[0];
      return {
        filepath: line.slice(3).replace(/^"|"$/g, ""),
        head,
        workdir,
        stage,
        key: `${head}-${workdir}-${stage}`,
        staged: x !== " " && x !== "?",
        unstaged: line[1] !== " ",
        isIgnored: false,
      };
    });
}

const native: Record<string, (dir: string, ...args: any[]) => Promise<unknown>> = {
  getAuthor: async (dir) => {
    const get = (key: string) => sh(dir, `git config ${key}`).then((s) => s.trim(), () => "");
    const name = await get("user.name");
    const email = await get("user.email");
    return name && email ? { name, email } : null;
  },
  setAuthor: (dir, a: GitAuthor) =>
    sh(dir, `git config user.name ${q(a.name)} && git config user.email ${q(a.email)}`),
  isRepo: (dir) => sh(dir, "git rev-parse -q --verify HEAD").then(() => true, () => false),
  currentBranch: async (dir) => (await sh(dir, "git branch --show-current")).trim() || null,
  listBranches: async (dir) =>
    (await sh(dir, "git for-each-ref --format='%(refname:short)' refs/heads"))
      .split("\n")
      .filter(Boolean),
  readHeadOid: (dir) => sh(dir, "git rev-parse -q --verify HEAD").then((s) => s.trim(), () => ""),
  readHeadRaw: (dir) =>
    sh(dir, "git symbolic-ref -q HEAD").then(
      (s) => `ref: ${s.trim()}`,
      () => native.readHeadOid(dir) as Promise<string>,
    ),
  readIndexSignature: (dir) =>
    sh(dir, `stat -c '%y-%s' "$(git rev-parse --git-path index)"`).then((s) => s.trim(), () => ""),
  checkoutBranch: (dir, name: string) => sh(dir, `git checkout -q ${q(name)}`),
  createBranch: (dir, name: string, checkout = true, start?: string) =>
    sh(
      dir,
      (checkout ? `git checkout -q -b ${q(name)}` : `git branch ${q(name)}`) +
        (start ? ` ${q(start)}` : ""),
    ),
  // A tela pede confirmação antes (ver isMergedIntoHead).
  deleteBranch: (dir, name: string) => sh(dir, `git branch -q -D ${q(name)}`),
  isMergedIntoHead: (dir, name: string) =>
    sh(dir, `git merge-base --is-ancestor ${q(`refs/heads/${name}`)} HEAD`).then(
      () => true,
      () => false,
    ),
  mergeInto: async (dir, theirs: string, a: GitAuthor) => {
    const t = q(theirs);
    const who = `-c user.name=${q(a.name)} -c user.email=${q(a.email)}`;
    // Com conflito, desfaz o merge para não deixar a pasta pela metade.
    const output = await sh(
      dir,
      `if git merge-base --is-ancestor ${t} HEAD; then echo up-to-date; ` +
        `else kind=merged; git merge-base --is-ancestor HEAD ${t} && kind=fast-forward; ` +
        `if git ${who} merge -q --no-edit ${t} >/dev/null 2>&1; then echo $kind; ` +
        `else git merge --abort 2>/dev/null; echo FALHOU; fi; fi`,
    );
    const result = output.trim();
    if (result === "FALHOU") {
      throw new Error("Merge com conflito ou falha. Nada foi alterado.");
    }
    return result;
  },
  status: (dir) => status(dir),
  statusOne: async (dir, filepath: string) => (await status(dir, filepath))[0] ?? null,
  add: (dir, filepath: string) => sh(dir, `git add -A -- ${q(filepath)}`),
  unstage: (dir, filepath: string) => sh(dir, `git reset -q -- ${q(filepath)}`),
  commit: async (dir, message: string, author: GitAuthor) => {
    const who = `-c user.name=${q(author.name)} -c user.email=${q(author.email)}`;
    await sh(dir, `git ${who} commit -q -m ${q(message)}`);
    return native.readHeadOid(dir);
  },
  push: (dir, o: { remote?: string; ref?: string }) =>
    sh(dir, `git push -q ${q(o.remote ?? "origin")} ${q(o.ref ?? "HEAD")}`),
  pull: (dir, o: { remote?: string; ref?: string; author: GitAuthor }) =>
    sh(
      dir,
      `git -c user.name=${q(o.author.name)} -c user.email=${q(o.author.email)} ` +
        `pull -q --no-rebase ${q(o.remote ?? "origin")}` +
        (o.ref ? ` ${q(o.ref)}` : ""),
    ),
  log: async (dir, o: { filepath?: string; depth?: number; ref?: string } = {}) => {
    const output = await sh(
      dir,
      `git log --format='%H%x1f%P%x1f%an%x1f%ae%x1f%at%x1f%B%x1e'` +
        (o.depth ? ` -n ${Number(o.depth)}` : "") +
        ` ${q(o.ref ?? "HEAD")} --` +
        (o.filepath ? ` ${q(o.filepath)}` : ""),
    );
    return output
      .split("\x1e")
      .map((record) => record.replace(/^\n/, ""))
      .filter((record) => record.includes("\x1f"))
      .map((record): CommitInfo => {
        const [oid, parents, name, email, time, message] = record.split("\x1f");
        return {
          oid,
          message,
          author: { name, email, timestamp: Number(time) },
          parent: parents ? parents.split(" ") : [],
        };
      });
  },
};

export function installNativeGit(target: { prototype: object }): void {
  const proto = target.prototype as Record<string, any>;
  for (const name of Object.keys(native)) {
    const original = proto[name];
    proto[name] = function (this: { dir: string }, ...args: unknown[]) {
      return terminalPath(this.dir)
        ? native[name](this.dir, ...args)
        : original.apply(this, args);
    };
  }
}
