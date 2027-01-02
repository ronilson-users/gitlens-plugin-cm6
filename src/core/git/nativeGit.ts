/**
 * TODO 
 * CLAUDE  TEXTOS PARA O USUáRIO DEIXAR EM INGLÊS
 */

// core/git/nativeGit.ts — usa o Git real nas pastas do terminal do Acode.
// Nas demais pastas, o GitRepo segue com o isomorphic-git.
import type { CommitInfo, GitAuthor, RawFileStatus } from "./gitRepo";

const TERMINAL = /com\.foxdebug\.acode(?:free)?\/files(\/public(?:\/.*?)?)\/?$/;

// Os comandos em segundo plano podem não ter Git (ex.: Acode grátis).
let gitMissing = false;
let probe: Promise<void> | null = null;

function checkGit(): Promise<void> {
  return (probe ??= (async () => {
    const executor = (window as any).Executor;
    const output = await executor.execute("sh -c 'command -v git || true'", true);
    gitMissing = !String(output ?? "").trim();
  })().catch(() => {
    gitMissing = true;
    probe = null; // o terminal pode ser instalado depois
  }));
}

export function terminalPath(dir: string): string | null {
  const match = gitMissing ? null : dir.match(TERMINAL);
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
  UU: [1, 2, 1], AA: [0, 2, 1], DU: [1, 2, 1], UD: [1, 2, 1],
  AU: [0, 2, 1], UA: [0, 2, 1], DD: [1, 0, 1],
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
      // Em conflito (U, AA, DD) nada está em stage.
      const conflict = /^(U.|.U|AA|DD)$/.test(line.slice(0, 2));
      return {
        filepath: line.slice(3).replace(/^"|"$/g, ""),
        head,
        workdir,
        stage,
        key: `${head}-${workdir}-${stage}`,
        staged: !conflict && x !== " " && x !== "?",
        unstaged: line[1] !== " ",
        isIgnored: false,
      };
    });
}

// Com conflito, os marcadores ficam nos arquivos e o stash é mantido.
async function restoreStash(dir: string, op: "apply" | "pop", index: number): Promise<void> {
  const output = await sh(
    dir,
    `git stash ${op} -q ${q(`stash@{${Number(index)}}`)} >/dev/null 2>&1 || ` +
      `echo "FALHOU:$(git diff --name-only --diff-filter=U | tr '\\n' ' ')"`,
  );
  const result = output.trim();
  if (!result.startsWith("FALHOU")) return;
  const files = result.slice("FALHOU:".length).trim();
  if (!files) throw new Error("Git could not apply the stash. The stash was kept.");
  throw Object.assign(new Error("Merge conflict"), {
    code: "MergeConflictError",
    detail: `Stash conflict in ${files}. The stash was kept.`,
  });
}

const identity = (a: GitAuthor) => `-c user.name=${q(a.name)} -c user.email=${q(a.email)}`;

// Cherry-pick e rebase: com conflito, desfaz tudo para não deixar a pasta pela metade.
async function runOrAbort(dir: string, a: GitAuthor, op: "cherry-pick" | "rebase" | "revert", args: string) {
  const output = await sh(
    dir,
    `git ${identity(a)} ${op} ${args} >/dev/null 2>&1 || ` +
      `{ files=$(git diff --name-only --diff-filter=U | tr '\\n' ' '); ` +
      `git ${op} --abort >/dev/null 2>&1; echo "FALHOU:$files"; }`,
  );
  const result = output.trim();
  if (!result.startsWith("FALHOU")) return;
  const files = result.slice("FALHOU:".length).trim();
  if (!files) throw new Error(`Git refused the ${op}. Nothing was changed.`);
  throw Object.assign(new Error("Merge conflict"), {
    code: "MergeConflictError",
    detail: `Conflict in ${files}. Nothing was changed.`,
  });
}

async function onBranch(dir: string): Promise<void> {
  if (!(await native.currentBranch(dir))) throw new Error("Detached HEAD: switch to a branch.");
}

const isAncestor = (dir: string, ancestor: string, of: string) =>
  sh(dir, `git merge-base --is-ancestor ${q(ancestor)} ${q(of)}`).then(
    () => true,
    () => false,
  );

// A tela reconhece AlreadyExistsError (ver gitErrors.ts).
async function failIfExists(dir: string, check: string, name: string): Promise<void> {
  const exists = await sh(dir, check).then(() => true, () => false);
  if (exists) {
    throw Object.assign(new Error(`"${name}" already exists.`), { code: "AlreadyExistsError" });
  }
}

const hasRef = (ref: string) => `git show-ref -q --verify ${q(ref)}`;

// "nome oid [oid do commit]" por linha; o 3º campo só existe em tag anotada.
async function tags(dir: string, peel: boolean) {
  const output = await sh(
    dir,
    "git for-each-ref --format='%(refname:lstrip=2) %(objectname) %(*objectname)' refs/tags",
  );
  return output
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [name, oid, target] = line.split(" ");
      return { name, oid: peel && target ? target : oid };
    });
}

// Continua ou pula um commit do rebase; pode parar de novo em outro conflito.
async function rebaseStep(dir: string, a: GitAuthor, flag: "--continue" | "--skip") {
  const output = await sh(
    dir,
    `GIT_EDITOR=true git ${identity(a)} rebase ${flag} >/dev/null 2>&1 || echo FALHOU`,
  );
  const state = (await native.mergeState(dir)) as { conflicts: string[] } | null;
  if (output.trim() === "FALHOU") {
    if (state?.conflicts.length) return "conflicts";
    throw new Error(state ? "Nothing to commit here. Use Skip." : "Git could not continue the rebase.");
  }
  return state ? "conflicts" : native.readHeadOid(dir);
}

// O grafo manda o OID; a mensagem usa o nome da branch que aponta para ele.
// Devolve "-m ..." ou "" para ficar a mensagem padrão do Git.
async function mergeMessage(dir: string, theirs: string): Promise<string> {
  if (!/^[0-9a-f]{40}$/.test(theirs)) return "";
  const names = await sh(
    dir,
    `git for-each-ref --points-at ${q(theirs)} --format='%(refname:lstrip=2)' refs/heads refs/remotes`,
  );
  const name = names.split("\n").find((n) => n && !n.endsWith("/HEAD"));
  const current = await native.currentBranch(dir);
  return name && current ? `-m ${q(`Merge ${name} into ${current}`)}` : "";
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
  createBranch: async (dir, name: string, checkout = true, start?: string) => {
    await failIfExists(dir, hasRef(`refs/heads/${name}`), name);
    await sh(
      dir,
      (checkout ? `git checkout -q -b ${q(name)}` : `git branch ${q(name)}`) +
        (start ? ` ${q(start)}` : ""),
    );
  },
  listTags: (dir) => tags(dir, false),
  listTagTargets: (dir) => tags(dir, true),
  createTag: async (
    dir,
    o: { name: string; ref?: string; annotated?: boolean; message?: string; tagger?: GitAuthor },
  ) => {
    if (o.annotated && !o.message) throw new Error("Annotated tag requires a message.");
    await failIfExists(dir, hasRef(`refs/tags/${o.name}`), o.name);
    const who = o.tagger ? `${identity(o.tagger)} ` : "";
    const kind = o.annotated ? `-a -m ${q(o.message!)}` : "--no-sign";
    await sh(dir, `git ${who}tag ${kind} -- ${q(o.name)} ${q(o.ref ?? "HEAD")}`);
  },
  deleteTag: (dir, name: string) => sh(dir, `git tag -d -- ${q(name)}`),
  listRemotes: async (dir) =>
    // Sem remotes, o "git config" sai com erro.
    (await sh(dir, "git config --get-regexp '^remote\\..*\\.url$' || true"))
      .split("\n")
      .filter(Boolean)
      .map((line) => {
        const space = line.indexOf(" ");
        return {
          remote: line.slice("remote.".length, space - ".url".length),
          url: line.slice(space + 1),
        };
      }),
  addRemote: async (dir, remote: string, url: string) => {
    await failIfExists(dir, `git config ${q(`remote.${remote}.url`)}`, remote);
    await sh(dir, `git remote add -- ${q(remote)} ${q(url)}`);
  },
  deleteRemote: (dir, remote: string) => sh(dir, `git remote remove -- ${q(remote)}`),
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
    const message = await mergeMessage(dir, theirs);
    // Com conflito, desfaz o merge para não deixar a pasta pela metade.
    const output = await sh(
      dir,
      `if git merge-base --is-ancestor ${t} HEAD; then echo up-to-date; ` +
        `else kind=merged; git merge-base --is-ancestor HEAD ${t} && kind=fast-forward; ` +
        `if git ${who} merge -q --no-edit ${message} ${t} >/dev/null 2>&1; then echo $kind; ` +
        `else files=$(git diff --name-only --diff-filter=U | tr '\\n' ' '); ` +
        `git merge --abort 2>/dev/null; echo "FALHOU:$files"; fi; fi`,
    );
    const result = output.trim();
    if (result.startsWith("FALHOU")) {
      const files = result.slice("FALHOU:".length).trim();
      if (!files) throw new Error("Git refused the merge. Nothing was changed.");
      throw Object.assign(new Error("Merge conflict"), {
        code: "MergeConflictError",
        detail: `Merge conflict in ${files}. Nothing was changed.`,
      });
    }
    return result;
  },
  listStashes: async (dir) =>
    (await sh(dir, "git stash list"))
      .split("\n")
      .filter(Boolean)
      .map((label, index) => ({ index, label })),
  // Como no isomorphic-git, guarda só arquivos rastreados.
  stashPush: (dir, message?: string) =>
    sh(dir, "git stash push -q" + (message ? ` -m ${q(message)}` : "")),
  stashApply: (dir, i: number) => restoreStash(dir, "apply", i),
  stashPop: (dir, i: number) => restoreStash(dir, "pop", i),
  stashDrop: (dir, i: number) => sh(dir, `git stash drop -q ${q(`stash@{${Number(i)}}`)}`),
  // Só mexe na pasta: o que está no stage continua lá.
  discardChanges: (dir, filepath: string, wasNeverCommitted: boolean) =>
    sh(
      dir,
      wasNeverCommitted
        ? `rm -f -- ${q(filepath)}`
        : `git --literal-pathspecs restore --source=HEAD --worktree -- ${q(filepath)}`,
    ),
  // Sem mensagem, mantém a anterior; o autor original é preservado.
  amend: async (dir, message: string, committer: GitAuthor) => {
    await sh(
      dir,
      `git ${identity(committer)} commit -q --amend ${message ? `-m ${q(message)}` : "--no-edit"}`,
    );
    return native.readHeadOid(dir);
  },
  cherryPickCommit: async (dir, oid: string, committer: GitAuthor) => {
    await onBranch(dir);
    if (await isAncestor(dir, oid, "HEAD")) return false;
    await runOrAbort(dir, committer, "cherry-pick", `--keep-redundant-commits ${q(oid)}`);
    return true;
  },
  revertCommit: async (dir, oid: string, committer: GitAuthor) => {
    await onBranch(dir);
    await runOrAbort(dir, committer, "revert", `--no-edit ${q(oid)}`);
  },
  rebaseOnto: async (dir, target: string, committer: GitAuthor) => {
    await onBranch(dir);
    if (await isAncestor(dir, target, "HEAD")) return "up-to-date";
    const forward = await isAncestor(dir, "HEAD", target);
    if (!forward) {
      const merges = await sh(dir, `git rev-list --merges ${q(`${target}..HEAD`)}`);
      if (merges.trim()) throw new Error("Rebasing merge commits is not supported.");
    }
    await runOrAbort(dir, committer, "rebase", q(target));
    return forward ? "fast-forward" : "rebased";
  },
  mergeState: async (dir) => {
    const output = await sh(
      dir,
      "op=; git rev-parse -q --verify MERGE_HEAD >/dev/null && op=MERGING; " +
        "git rev-parse -q --verify CHERRY_PICK_HEAD >/dev/null && op=PICKING; " +
        "{ [ -d \"$(git rev-parse --git-path rebase-merge)\" ] || [ -d \"$(git rev-parse --git-path rebase-apply)\" ]; } && op=REBASING; " +
        "if [ -n \"$op\" ]; then echo $op; " +
        "git -c core.quotePath=false diff --name-only --diff-filter=U; fi",
    );
    const [first, ...conflicts] = output.split("\n").filter(Boolean);
    if (first === "REBASING") return { conflicts, rebase: true };
    if (first === "PICKING") return { conflicts, cherryPick: true };
    return first === "MERGING" ? { conflicts } : null;
  },
  // Como o mergeInto, mas com conflito o merge fica aberto.
  startMerge: async (dir, theirs: string, a: GitAuthor) => {
    if (await native.mergeState(dir)) throw new Error("A merge is already in progress.");
    const dirty = await sh(dir, "git status --porcelain -uno");
    if (dirty.trim()) throw new Error("Commit or stash your changes before merging.");
    if (await isAncestor(dir, theirs, "HEAD")) return "up-to-date";
    const forward = await isAncestor(dir, "HEAD", theirs);
    const message = await mergeMessage(dir, theirs);
    const output = await sh(
      dir,
      `git ${identity(a)} merge -q --no-edit ${message} ${q(theirs)} >/dev/null 2>&1 || echo FALHOU`,
    );
    if (output.trim() !== "FALHOU") return forward ? "fast-forward" : "merged";
    if (await native.mergeState(dir)) return "conflicts";
    throw new Error("Git refused the merge. Nothing was changed.");
  },
  markResolved: async (dir, filepath: string) => {
    const file = q(filepath);
    const output = await sh(
      dir,
      `if [ -f ${file} ] && grep -qE '^(<<<<<<<|>>>>>>>)( |$)' -- ${file}; then echo MARKERS; ` +
        `else git --literal-pathspecs add -A -- ${file}; fi`,
    );
    if (output.trim() === "MARKERS") {
      throw new Error(`"${filepath}" still has conflict markers.`);
    }
  },
  continueMerge: async (dir, a: GitAuthor) => {
    const state = (await native.mergeState(dir)) as { conflicts: string[] } | null;
    if (!state) throw new Error("No merge in progress.");
    if (state.conflicts.length) throw new Error("Resolve all conflicts before continuing.");
    if ((state as { rebase?: boolean }).rebase) return rebaseStep(dir, a, "--continue");
    await sh(dir, `git ${identity(a)} commit -q --no-edit --cleanup=strip`);
    return native.readHeadOid(dir);
  },
  abortMerge: async (dir) => {
    const state = (await native.mergeState(dir)) as { cherryPick?: boolean; rebase?: boolean } | null;
    await sh(dir, `git ${state?.rebase ? "rebase" : state?.cherryPick ? "cherry-pick" : "merge"} --abort`);
  },
  skipRebase: (dir, a: GitAuthor) => rebaseStep(dir, a, "--skip"),
  startRebase: async (dir, target: string, a: GitAuthor) => {
    await onBranch(dir);
    if (await native.mergeState(dir)) throw new Error("Finish the operation in progress first.");
    const dirty = await sh(dir, "git status --porcelain -uno");
    if (dirty.trim()) throw new Error("Commit or stash your changes before rebase.");
    if (await isAncestor(dir, target, "HEAD")) return "up-to-date";
    const forward = await isAncestor(dir, "HEAD", target);
    if (!forward) {
      const merges = await sh(dir, `git rev-list --merges ${q(`${target}..HEAD`)}`);
      if (merges.trim()) throw new Error("Rebasing merge commits is not supported.");
    }
    const output = await sh(
      dir,
      `git ${identity(a)} rebase ${q(target)} >/dev/null 2>&1 || echo FALHOU`,
    );
    if (output.trim() !== "FALHOU") return forward ? "fast-forward" : "rebased";
    if (await native.mergeState(dir)) return "conflicts";
    throw new Error("Git refused the rebase. Nothing was changed.");
  },
  startCherryPick: async (dir, oid: string, a: GitAuthor) => {
    await onBranch(dir);
    if (await native.mergeState(dir)) throw new Error("Finish the operation in progress first.");
    const dirty = await sh(dir, "git status --porcelain -uno");
    if (dirty.trim()) throw new Error("Commit or stash your changes before cherry-pick.");
    if (await isAncestor(dir, oid, "HEAD")) return "contained";
    const output = await sh(
      dir,
      `git ${identity(a)} cherry-pick --keep-redundant-commits ${q(oid)} >/dev/null 2>&1 || echo FALHOU`,
    );
    if (output.trim() !== "FALHOU") return "done";
    if (await native.mergeState(dir)) return "conflicts";
    throw new Error("Git refused the cherry-pick. Nothing was changed.");
  },
  // Usado pelo botão de pull (ver pullBranch.ts): o fetch vem antes.
  fastForward: async (dir, target: string) => {
    await onBranch(dir);
    const output = await sh(
      dir,
      `git merge -q --ff-only ${q(target)} >/dev/null 2>&1 || echo FALHOU`,
    );
    if (output.trim() === "FALHOU") {
      throw new Error("Git could not fast-forward the branch. Nothing was changed.");
    }
  },
  status: (dir) => status(dir),
  statusOne: async (dir, filepath: string) => (await status(dir, filepath))[0] ?? null,
  add: async (dir, filepath: string) => {
    // Em conflito, o stage confere os marcadores antes.
    const unmerged = await sh(dir, `git --literal-pathspecs ls-files -u -- ${q(filepath)}`);
    if (unmerged.trim()) return native.markResolved(dir, filepath);
    return sh(dir, `git add -A -- ${q(filepath)}`);
  },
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

// Posições dos argumentos que o Git recebe como ref.
const REF_ARGS: Record<string, number[]> = {
  checkoutBranch: [0],
  createBranch: [0, 2],
  deleteBranch: [0],
  isMergedIntoHead: [0],
  mergeInto: [0],
  startMerge: [0],
  startRebase: [0],
  rebaseOnto: [0],
  startCherryPick: [0],
  cherryPickCommit: [0],
  revertCommit: [0],
  fastForward: [0],
};

// Um ref começando com "-" seria lido pelo Git como opção (ex.: --output=arquivo).
function assertSafeRefs(name: string, args: unknown[]): void {
  const refs = (REF_ARGS[name] ?? []).map((index) => args[index]);
  for (const arg of args) {
    if (arg && typeof arg === "object") {
      const { ref, remote } = arg as { ref?: unknown; remote?: unknown };
      refs.push(ref, remote);
    }
  }
  const bad = refs.find((value) => typeof value === "string" && value.startsWith("-"));
  if (bad) throw new Error(`Invalid Git reference: "${bad}".`);
}

export function installNativeGit(target: { prototype: object }): void {
  const proto = target.prototype as Record<string, any>;
  for (const name of Object.keys(native)) {
    const original = proto[name];
    proto[name] = async function (this: { dir: string }, ...args: unknown[]) {
      if (TERMINAL.test(this.dir)) await checkGit();
      // Sem Git no terminal, segue o isomorphic-git.
      if (!terminalPath(this.dir)) return original.apply(this, args);
      assertSafeRefs(name, args);
      return native[name](this.dir, ...args);
    };
  }
}
