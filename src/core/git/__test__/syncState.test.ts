import { describe, expect, it, vi } from "vitest";
import { readSyncState, type SyncSource } from "../syncState";

/** Grafo: a <- b <- c (linha principal), b <- d (divergente). */
const GRAPH: Record<string, string[]> = {
  a: [],
  b: ["a"],
  c: ["b"],
  d: ["b"],
};
const TIME: Record<string, number> = { a: 1, b: 2, c: 3, d: 4 };

function source(
  head: string,
  upstream?: string,
  branch: string | null = "main",
): SyncSource {
  return {
    currentBranch: async () => branch,
    headOid: async () => head,
    getConfig: async (path) =>
      upstream === undefined
        ? undefined
        : path.endsWith(".remote")
          ? "origin"
          : "refs/heads/main",
    resolveRef: async (ref) => {
      if (ref !== "refs/remotes/origin/main" || !upstream) {
        throw new Error("NotFoundError");
      }
      return upstream;
    },
    readCommit: async (oid) => ({ parents: GRAPH[oid], timestamp: TIME[oid] }),
  };
}

const tracking = (aheadOids: string[], behindOids: string[]) => ({
  kind: "tracking",
  ahead: aheadOids.length,
  behind: behindOids.length,
  aheadOids,
  behindOids,
});

describe("readSyncState", () => {
  it("sem upstream pede publicação", async () => {
    expect((await readSyncState(source("c"))).sync).toEqual({ kind: "publish" });
  });

  it.each([
    ["iguais", "c", "c", [], []],
    ["à frente", "c", "a", ["c", "b"], []],
    ["atrás", "a", "c", [], ["c", "b"]],
    ["divergente", "c", "d", ["c"], ["d"]],
  ])("%s", async (_, head, upstream, ahead, behind) => {
    const state = await readSyncState(source(head, upstream));
    expect(state.sync).toEqual(tracking(ahead, behind));
  });

  it("sem o ref remoto local fica desconhecido", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    expect((await readSyncState(source("c", ""))).sync).toEqual({
      kind: "unknown",
    });
  });

  it("HEAD solto mostra o hash curto", async () => {
    const state = await readSyncState(source("0123456789", undefined, null));
    expect(state).toEqual({
      label: "0123456",
      detached: true,
      sync: { kind: "none" },
    });
  });

  it("sem commits mostra só a branch", async () => {
    expect((await readSyncState(source(""))).sync).toEqual({ kind: "none" });
  });

  it("falha na config omite o indicador", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const broken = source("c");
    broken.getConfig = async () => {
      throw new Error("timeout");
    };
    expect((await readSyncState(broken)).sync).toBeNull();
  });
});
