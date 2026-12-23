import { beforeEach, describe, expect, it, vi } from "vitest";
import * as git from "isomorphic-git";
import type { GitRepo } from "../gitRepo";
import { pushBranch } from "../pushBranch";

vi.mock("isomorphic-git", () => ({
  getConfig: vi.fn(),
  setConfig: vi.fn(),
  push: vi.fn(),
}));
const target = vi.hoisted(() => ({ configured: "origin" as string | undefined }));
vi.mock("../fetchBranch", () => ({
  exclusive: (run: () => unknown) => run(),
  describeNetworkError: () => new Error("recusado"),
  networkTarget: async () => ({
    base: {},
    network: {},
    branch: "main",
    remote: "origin",
    configured: target.configured,
  }),
}));

const repo = (sync: object) =>
  ({ syncState: async () => ({ sync }) }) as unknown as GitRepo;
const tracking = (ahead: number, behind: number) =>
  repo({ kind: "tracking", ahead, behind });

describe("pushBranch", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    target.configured = "origin";
    vi.mocked(git.getConfig).mockResolvedValue("refs/heads/main");
  });

  it("envia depois de confirmar, sem force", async () => {
    const confirm = vi.fn(() => true);
    expect(await pushBranch(tracking(2, 0), confirm)).toBe(true);
    expect(confirm).toHaveBeenCalledWith(expect.stringContaining("2 commit(s)"));
    expect(vi.mocked(git.push).mock.calls[0][0]).not.toHaveProperty("force");
    expect(git.setConfig).not.toHaveBeenCalled();
  });

  it("cancelado não envia", async () => {
    expect(await pushBranch(tracking(1, 0), () => false)).toBe(false);
    expect(git.push).not.toHaveBeenCalled();
  });

  it.each([
    [0, 0, "Nada para enviar"],
    [1, 1, "pull antes"],
  ])("ahead %i behind %i não envia", async (ahead, behind, message) => {
    await expect(pushBranch(tracking(ahead, behind), () => true)).rejects.toThrow(message);
    expect(git.push).not.toHaveBeenCalled();
  });

  it("publica e grava o upstream", async () => {
    target.configured = undefined;
    vi.mocked(git.getConfig).mockResolvedValue(undefined);
    await pushBranch(repo({ kind: "publish" }), () => true);
    expect(git.setConfig).toHaveBeenCalledTimes(2);
  });

  it("push recusado não grava upstream", async () => {
    target.configured = undefined;
    vi.mocked(git.getConfig).mockResolvedValue(undefined);
    vi.mocked(git.push).mockRejectedValueOnce(new Error("x"));
    await expect(pushBranch(repo({ kind: "publish" }), () => true)).rejects.toThrow("recusado");
    expect(git.setConfig).not.toHaveBeenCalled();
  });
});
