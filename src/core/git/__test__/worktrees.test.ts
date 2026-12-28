import { describe, expect, it, vi } from "vitest";
import { listWorktrees, type WorktreeFs } from "../worktrees";

const OID = "0123456789abcdef0123456789abcdef01234567";

function fakeFs(files: Record<string, string>): WorktreeFs {
  const enoent = () => Object.assign(new Error("ENOENT"), { code: "ENOENT" });
  const children = (path: string) => [
    ...new Set(
      Object.keys(files)
        .filter((file) => file.startsWith(`${path}/`))
        .map((file) => file.slice(path.length + 1).split("/")[0]),
    ),
  ];
  return {
    stat: async (path) => {
      if (!(path in files) && !children(path).length) throw enoent();
      return {};
    },
    readdir: async (path) => children(path),
    readFile: async (path) => {
      if (!(path in files)) throw enoent();
      return files[path];
    },
  };
}

const main = { "/repo/.git/HEAD": "ref: refs/heads/main\n" };

describe("listWorktrees", () => {
  it("sem .git/worktrees devolve só a principal", async () => {
    const list = await listWorktrees(fakeFs(main), "/repo");
    expect(list).toEqual([
      {
        name: "repo",
        branch: "main",
        path: "/repo",
        ref: "main",
        detached: false,
        isMain: true,
        broken: false,
      },
    ]);
  });

  it("lê branch com barra e HEAD solto", async () => {
    const list = await listWorktrees(
      fakeFs({
        ...main,
        "/repo/.git/worktrees/a/gitdir": "/home/wt-a/.git\n",
        "/repo/.git/worktrees/a/HEAD": "ref: refs/heads/feat/x\n",
        "/repo/.git/worktrees/b/gitdir": "/home/wt-b/.git\n",
        "/repo/.git/worktrees/b/HEAD": `${OID}\n`,
      }),
      "/repo",
    );
    expect(list[1]).toMatchObject({ path: "/home/wt-a", ref: "feat/x" });
    expect(list[2]).toMatchObject({ ref: "0123456", detached: true });
  });

  it("marca só a entrada quebrada", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const list = await listWorktrees(
      fakeFs({ ...main, "/repo/.git/worktrees/ruim/HEAD": "lixo" }),
      "/repo",
    );
    expect(list).toHaveLength(2);
    expect(list[1]).toMatchObject({ name: "ruim", broken: true });
  });

  it("propaga erro que não é ENOENT", async () => {
    const fs = fakeFs(main);
    fs.stat = async () => {
      throw new Error("timeout");
    };
    await expect(listWorktrees(fs, "/repo")).rejects.toThrow("timeout");
  });
});
