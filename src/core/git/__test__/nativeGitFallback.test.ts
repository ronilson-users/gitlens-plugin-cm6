import { describe, expect, it } from "vitest";
import { installNativeGit, terminalPath } from "../nativeGit";

describe("sem Git no terminal", () => {
  it("usa o isomorphic-git", async () => {
    (globalThis as any).window = { Executor: { execute: async () => "" } };
    class Repo {
      dir = "/data/com.foxdebug.acodefree/files/public/html";
      async currentBranch() {
        return "isomorphic";
      }
    }
    installNativeGit(Repo);
    const repo = new Repo();
    expect(await repo.currentBranch()).toBe("isomorphic");
    expect(terminalPath(repo.dir)).toBeNull();
  });
});
