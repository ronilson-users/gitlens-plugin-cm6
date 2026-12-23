import { beforeEach, describe, expect, it, vi } from "vitest";
import type { GitRepo } from "../gitRepo";
import { pullBranch } from "../pullBranch";

vi.mock("../fetchBranch", () => ({ fetchBranch: vi.fn(async () => {}) }));

function repo(ahead: number, behind: number, dirty = false) {
  return {
    hasUncommittedChanges: vi.fn(async () => dirty),
    syncState: async () => ({ sync: { kind: "tracking", ahead, behind } }),
    upstream: async () => ({ ref: "refs/remotes/origin/main" }),
    log: async () => [{ oid: "novo" }],
    fastForward: vi.fn(async () => {}),
  };
}

const pull = (r: ReturnType<typeof repo>) => pullBranch(r as unknown as GitRepo);

describe("pullBranch", () => {
  beforeEach(() => vi.clearAllMocks());

  it("avança até o upstream", async () => {
    const r = repo(0, 2);
    expect(await pull(r)).toBe(2);
    expect(r.fastForward).toHaveBeenCalledWith("novo");
  });

  it("já atualizado não mexe em nada", async () => {
    const r = repo(1, 0);
    expect(await pull(r)).toBe(0);
    expect(r.fastForward).not.toHaveBeenCalled();
  });

  it.each([
    ["mudanças locais", repo(0, 1, true), "uncommitted changes"],
    ["divergência", repo(1, 1), "diverged"],
  ])("para com %s", async (_, r, message) => {
    await expect(pull(r)).rejects.toThrow(message);
    expect(r.fastForward).not.toHaveBeenCalled();
  });
});
