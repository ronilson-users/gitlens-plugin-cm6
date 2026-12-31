// Testa o nativeGit com o Git real: o Executor do Acode é trocado por um shell local.
// Pull e push ficam para uma próxima etapa.
import { exec, execSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { installNativeGit } from "../nativeGit";

const root = mkdtempSync(join(tmpdir(), "native-git-"));
const env = { ...process.env, GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1" };

(globalThis as any).window = {
  Executor: {
    execute: (command: string) =>
      new Promise((resolve, reject) => {
        exec(command.split("/public/").join(`${root}/public/`), { env }, (err, stdout, stderr) =>
          err ? reject(new Error(stderr || err.message)) : resolve(stdout),
        );
      }),
  },
};

class Repo {
  constructor(public dir: string) {}
}
installNativeGit(Repo);

const author = { name: "Teste O'Brien", email: "teste@example.com" };
let count = 0;
let path = "";
let repo: any;

const run = (command: string) => execSync(command, { cwd: path, env }).toString().trim();
const write = (file: string, text: string) => writeFileSync(join(path, file), text);
const commitFile = async (file: string, text: string, message = file) => {
  write(file, text);
  await repo.add(file);
  return repo.commit(message, author);
};

beforeEach(async () => {
  const name = `repo${++count}`;
  path = join(root, "public", name);
  mkdirSync(path, { recursive: true });
  run("git init -q && git symbolic-ref HEAD refs/heads/main");
  repo = new Repo(`/data/com.foxdebug.acode/files/public/${name}`);
  await commitFile("base.txt", "base\n", "inicial");
});

afterAll(() => rmSync(root, { recursive: true, force: true }));

describe("status, stage e unstage", () => {
  it("arquivo novo com espaço, acento e aspas", async () => {
    const file = "ação d'água.txt";
    write(file, "x\n");
    expect(await repo.statusOne(file)).toMatchObject({ filepath: file, key: "0-2-0", staged: false, unstaged: true });
    await repo.add(file);
    expect(await repo.statusOne(file)).toMatchObject({ filepath: file, staged: true, unstaged: false });
    await repo.unstage(file);
    expect(await repo.statusOne(file)).toMatchObject({ key: "0-2-0", staged: false });
  });

  it("arquivo apagado", async () => {
    unlinkSync(join(path, "base.txt"));
    expect(await repo.statusOne("base.txt")).toMatchObject({ key: "1-0-1", staged: false, unstaged: true });
    await repo.add("base.txt");
    expect(await repo.statusOne("base.txt")).toMatchObject({ key: "1-0-0", staged: true, unstaged: false });
    await repo.unstage("base.txt");
    expect(await repo.statusOne("base.txt")).toMatchObject({ key: "1-0-1", staged: false });
  });

  it("pasta limpa", async () => {
    expect(await repo.status()).toEqual([]);
    expect(await repo.statusOne("base.txt")).toBeNull();
  });
});

describe("branches", () => {
  it("cria com e sem checkout, e a partir de um commit", async () => {
    const first = await repo.readHeadOid();
    await commitFile("b.txt", "b\n");
    await repo.createBranch("sem-checkout", false);
    expect(await repo.currentBranch()).toBe("main");
    await repo.createBranch("antiga", true, first);
    expect(await repo.currentBranch()).toBe("antiga");
    expect(existsSync(join(path, "b.txt"))).toBe(false);
    expect((await repo.listBranches()).sort()).toEqual(["antiga", "main", "sem-checkout"]);
  });

  it("apaga branch não mesclada", async () => {
    await repo.createBranch("nova");
    await commitFile("n.txt", "n\n");
    await repo.checkoutBranch("main");
    expect(await repo.isMergedIntoHead("nova")).toBe(false);
    await repo.deleteBranch("nova");
    expect(await repo.listBranches()).toEqual(["main"]);
  });
});

describe("histórico e autor", () => {
  it("log geral, por arquivo, com limite e mensagem de várias linhas", async () => {
    await commitFile("b.txt", "b\n", "título\n\ncorpo do commit");
    const all = await repo.log();
    expect(all).toHaveLength(2);
    expect(all[0].message).toContain("corpo do commit");
    expect(all[0].author.name).toBe(author.name);
    expect(all[0].parent).toEqual([all[1].oid]);
    expect(await repo.log({ filepath: "base.txt" })).toHaveLength(1);
    expect(await repo.log({ depth: 1 })).toHaveLength(1);
  });

  it("grava e lê o autor", async () => {
    expect(await repo.getAuthor()).toBeNull();
    await repo.setAuthor(author);
    expect(await repo.getAuthor()).toEqual(author);
  });

  it("isRepo, HEAD e index", async () => {
    expect(await repo.isRepo()).toBe(true);
    expect(await repo.readHeadRaw()).toBe("ref: refs/heads/main");
    const before = await repo.readIndexSignature();
    write("novo.txt", "conteúdo\n");
    await repo.add("novo.txt");
    expect(await repo.readIndexSignature()).not.toBe(before);
    run("git checkout -q --detach");
    expect(await repo.currentBranch()).toBeNull();
    expect(await repo.readHeadRaw()).toBe(await repo.readHeadOid());
  });
});

describe("stash", () => {
  const read = (file: string) => run(`cat '${file}'`);

  it("guarda, lista, aplica, remove e devolve", async () => {
    write("base.txt", "mudou\n");
    await repo.stashPush("meu teste");
    expect(read("base.txt")).toBe("base");
    const list = await repo.listStashes();
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ index: 0 });
    expect(list[0].label).toContain("meu teste");
    await repo.stashApply(0);
    expect(read("base.txt")).toBe("mudou");
    expect(await repo.listStashes()).toHaveLength(1);
    await repo.stashDrop(0);
    expect(await repo.listStashes()).toEqual([]);
    await repo.stashPush();
    await repo.stashPop(0);
    expect(read("base.txt")).toBe("mudou");
    expect(await repo.listStashes()).toEqual([]);
  });

  it("conflito mantém o stash", async () => {
    write("base.txt", "stash\n");
    await repo.stashPush();
    await commitFile("base.txt", "commit\n");
    await expect(repo.stashPop(0)).rejects.toMatchObject({ code: "MergeConflictError" });
    expect(await repo.listStashes()).toHaveLength(1);
  });
});

describe("discard", () => {
  it("restaura rastreado e apagado, e remove arquivo novo", async () => {
    write("base.txt", "mudou\n");
    await repo.discardChanges("base.txt", false);
    expect(await repo.status()).toEqual([]);
    unlinkSync(join(path, "base.txt"));
    await repo.discardChanges("base.txt", false);
    expect(await repo.status()).toEqual([]);
    write("novo [1].txt", "x\n");
    await repo.discardChanges("novo [1].txt", true);
    expect(existsSync(join(path, "novo [1].txt"))).toBe(false);
  });

  it("não mexe no stage", async () => {
    write("base.txt", "no stage\n");
    await repo.add("base.txt");
    write("base.txt", "depois\n");
    await repo.discardChanges("base.txt", false);
    expect(run("git show :base.txt")).toBe("no stage");
  });
});

describe("amend, cherry-pick e rebase", () => {
  const other = { name: "Outra Pessoa", email: "outra@example.com" };

  // Branch "outra" com um commit próprio; volta para a main.
  const branchWith = async (file: string, text: string) => {
    await repo.createBranch("outra");
    const oid = await commitFile(file, text);
    await repo.checkoutBranch("main");
    return oid;
  };

  it("amend troca ou mantém a mensagem e preserva o autor", async () => {
    await repo.amend("nova mensagem", other);
    await repo.amend("", other);
    const [last] = await repo.log();
    expect(last.message.trim()).toBe("nova mensagem");
    expect(last.author.name).toBe(author.name);
    expect(run("git log -1 --format=%cn")).toBe(other.name);
  });

  it("cherry-pick aplica, e devolve false se o commit já está na branch", async () => {
    const oid = await branchWith("o.txt", "o\n");
    expect(await repo.cherryPickCommit(oid, other)).toBe(true);
    expect(existsSync(join(path, "o.txt"))).toBe(true);
    expect(await repo.cherryPickCommit(await repo.readHeadOid(), other)).toBe(false);
  });

  it("cherry-pick com conflito não altera nada", async () => {
    const oid = await branchWith("base.txt", "outra\n");
    const head = await commitFile("base.txt", "main\n");
    await expect(repo.cherryPickCommit(oid, other)).rejects.toMatchObject({ code: "MergeConflictError" });
    expect(await repo.readHeadOid()).toBe(head);
    expect(await repo.status()).toEqual([]);
  });

  it("rebase: up-to-date, fast-forward e rebased", async () => {
    expect(await repo.rebaseOnto(await repo.readHeadOid(), other)).toBe("up-to-date");
    await branchWith("o.txt", "o\n");
    expect(await repo.rebaseOnto("outra", other)).toBe("fast-forward");
    await repo.createBranch("terceira");
    await commitFile("t.txt", "t\n");
    await repo.checkoutBranch("main");
    await commitFile("m.txt", "m\n");
    expect(await repo.rebaseOnto("terceira", other)).toBe("rebased");
    expect((await repo.log()).map((c: any) => c.message.trim())).toEqual(["m.txt", "t.txt", "o.txt", "inicial"]);
  });

  it("rebase com conflito não altera nada", async () => {
    await branchWith("base.txt", "outra\n");
    const head = await commitFile("base.txt", "main\n");
    await expect(repo.rebaseOnto("outra", other)).rejects.toMatchObject({ code: "MergeConflictError" });
    expect(await repo.currentBranch()).toBe("main");
    expect(await repo.readHeadOid()).toBe(head);
    expect(await repo.status()).toEqual([]);
  });

  it("rebase recusa commits de merge", async () => {
    await branchWith("o.txt", "o\n");
    await repo.createBranch("alvo", false);
    await commitFile("m.txt", "m\n");
    await repo.mergeInto("outra", author);
    await repo.checkoutBranch("alvo");
    await commitFile("a.txt", "a\n");
    await repo.checkoutBranch("main");
    await expect(repo.rebaseOnto("alvo", other)).rejects.toThrow("merge commits");
  });
});

describe("tags e remotes", () => {
  it("cria, lista e apaga tags leves e anotadas", async () => {
    const head = await repo.readHeadOid();
    await repo.createTag({ name: "leve" });
    await repo.createTag({ name: "v1.0.0", annotated: true, message: "versão 1", tagger: author });
    const list = await repo.listTags();
    expect(list.map((t: any) => t.name)).toEqual(["leve", "v1.0.0"]);
    expect(list[1].oid).not.toBe(head);
    expect((await repo.listTagTargets()).map((t: any) => t.oid)).toEqual([head, head]);
    await expect(repo.createTag({ name: "leve" })).rejects.toMatchObject({ code: "AlreadyExistsError" });
    await repo.deleteTag("leve");
    await repo.deleteTag("v1.0.0");
    expect(await repo.listTags()).toEqual([]);
  });

  it("adiciona, lista e remove remotes", async () => {
    expect(await repo.listRemotes()).toEqual([]);
    await repo.addRemote("origin", "https://example.com/a.git");
    expect(await repo.listRemotes()).toEqual([{ remote: "origin", url: "https://example.com/a.git" }]);
    await expect(repo.addRemote("origin", "https://example.com/b.git")).rejects.toMatchObject({
      code: "AlreadyExistsError",
    });
    await repo.deleteRemote("origin");
    expect(await repo.listRemotes()).toEqual([]);
  });

  it("branch repetida devolve AlreadyExistsError", async () => {
    await expect(repo.createBranch("main")).rejects.toMatchObject({ code: "AlreadyExistsError" });
  });
});

describe("fastForward (botão de pull)", () => {
  it("avança a branch e grava os arquivos; divergência não muda nada", async () => {
    await repo.createBranch("remota");
    const tip = await commitFile("r.txt", "r\n");
    await repo.checkoutBranch("main");
    await repo.fastForward(tip);
    expect(await repo.readHeadOid()).toBe(tip);
    expect(existsSync(join(path, "r.txt"))).toBe(true);

    await repo.checkoutBranch("remota");
    const other = await commitFile("x.txt", "x\n");
    await repo.checkoutBranch("main");
    const head = await commitFile("m.txt", "m\n");
    await expect(repo.fastForward(other)).rejects.toThrow("fast-forward");
    expect(await repo.readHeadOid()).toBe(head);
    expect(await repo.status()).toEqual([]);
  });
});

describe("mensagem do merge", () => {
  it("usa o nome da branch quando recebe o OID", async () => {
    await repo.createBranch("outra");
    const tip = await commitFile("o.txt", "o\n");
    await repo.checkoutBranch("main");
    await commitFile("m.txt", "m\n");
    await repo.startMerge(tip, author);
    expect((await repo.log({ depth: 1 }))[0].message.trim()).toBe("Merge outra into main");
  });
});

describe("merge com conflito", () => {
  it("desfaz tudo e deixa a pasta intacta", async () => {
    await repo.createBranch("outra");
    await commitFile("base.txt", "outra\n");
    await repo.checkoutBranch("main");
    const head = await commitFile("base.txt", "main\n");
    await expect(repo.mergeInto("outra", author)).rejects.toMatchObject({ code: "MergeConflictError" });
    expect(await repo.readHeadOid()).toBe(head);
    expect(await repo.status()).toEqual([]);
  });
});

describe("revert", () => {
  it("cria um commit que desfaz o escolhido", async () => {
    const oid = await commitFile("base.txt", "novo\n");
    await repo.revertCommit(oid, author);
    expect(run("cat base.txt")).toBe("base");
    expect(await repo.readHeadOid()).not.toBe(oid);
  });

  it("com conflito não altera nada", async () => {
    const oid = await commitFile("base.txt", "um\n");
    const head = await commitFile("base.txt", "dois\n");
    await expect(repo.revertCommit(oid, author)).rejects.toMatchObject({ code: "MergeConflictError" });
    expect(await repo.readHeadOid()).toBe(head);
    expect(await repo.status()).toEqual([]);
  });
});

describe("merge com resolução manual", () => {
  const conflict = async () => {
    await repo.createBranch("outra");
    await commitFile("base.txt", "outra\n");
    await repo.checkoutBranch("main");
    await commitFile("base.txt", "main\n");
    return repo.startMerge("outra", author);
  };

  it("mantém o conflito, resolve e continua", async () => {
    expect(await conflict()).toBe("conflicts");
    expect(await repo.mergeState()).toEqual({ conflicts: ["base.txt"] });
    await expect(repo.markResolved("base.txt")).rejects.toThrow("conflict markers");
    await expect(repo.continueMerge(author)).rejects.toThrow("Resolve all");

    write("base.txt", "resolvido\n");
    await repo.markResolved("base.txt");
    await repo.continueMerge(author);
    expect(await repo.mergeState()).toBeNull();
    expect(run("git rev-list --parents -n 1 HEAD").split(" ")).toHaveLength(3);
    expect(run("git log -1 --format=%B")).not.toContain("#");
  });

  it("abort volta ao estado anterior", async () => {
    await conflict();
    await repo.abortMerge();
    expect(await repo.mergeState()).toBeNull();
    expect(run("cat base.txt")).toBe("main");
    expect(await repo.status()).toEqual([]);
  });
});

describe("stage durante conflito", () => {
  it("recusa arquivo com marcadores", async () => {
    await repo.createBranch("outra");
    await commitFile("base.txt", "outra\n");
    await repo.checkoutBranch("main");
    await commitFile("base.txt", "main\n");
    await repo.startMerge("outra", author);
    expect(await repo.statusOne("base.txt")).toMatchObject({ staged: false, unstaged: true });
    await expect(repo.add("base.txt")).rejects.toThrow("conflict markers");
    write("base.txt", "ok\n");
    await repo.add("base.txt");
    expect(await repo.mergeState()).toEqual({ conflicts: [] });
  });
});

describe("cherry-pick com resolução manual", () => {
  const conflict = async () => {
    await repo.createBranch("outra");
    const oid = await commitFile("base.txt", "outra\n", "da outra");
    await repo.checkoutBranch("main");
    await commitFile("base.txt", "main\n");
    expect(await repo.startCherryPick(oid, author)).toBe("conflicts");
  };

  it("resolve e continua com um commit só", async () => {
    await conflict();
    expect(await repo.mergeState()).toEqual({ conflicts: ["base.txt"], cherryPick: true });
    write("base.txt", "resolvido\n");
    await repo.markResolved("base.txt");
    await repo.continueMerge(author);
    expect(await repo.mergeState()).toBeNull();
    expect(run("git log -1 --format=%s")).toBe("da outra");
    expect(run("git rev-list --parents -n 1 HEAD").split(" ")).toHaveLength(2);
  });

  it("abort volta ao estado anterior", async () => {
    await conflict();
    await repo.abortMerge();
    expect(await repo.mergeState()).toBeNull();
    expect(run("cat base.txt")).toBe("main");
  });
});

describe("rebase com resolução manual", () => {
  let before = "";
  const conflict = async () => {
    await repo.createBranch("outra");
    await commitFile("base.txt", "outra\n", "um");
    await commitFile("o.txt", "o\n", "dois");
    before = await repo.readHeadOid();
    await repo.checkoutBranch("main");
    await commitFile("base.txt", "main\n");
    await repo.checkoutBranch("outra");
    expect(await repo.startRebase("main", author)).toBe("conflicts");
  };

  it("resolve e continua até o fim", async () => {
    await conflict();
    expect(await repo.mergeState()).toEqual({ conflicts: ["base.txt"], rebase: true });
    write("base.txt", "resolvido\n");
    await repo.markResolved("base.txt");
    await repo.continueMerge(author);
    expect(await repo.mergeState()).toBeNull();
    expect(run("git rev-list --count main..HEAD")).toBe("2");
  });

  it("skip descarta o commit em conflito", async () => {
    await conflict();
    await repo.skipRebase(author);
    expect(await repo.mergeState()).toBeNull();
    expect(run("git log --format=%s main..HEAD")).toBe("dois");
  });

  it("abort volta ao estado anterior", async () => {
    await conflict();
    await repo.abortMerge();
    expect(await repo.mergeState()).toBeNull();
    expect(await repo.readHeadOid()).toBe(before);
  });
});
