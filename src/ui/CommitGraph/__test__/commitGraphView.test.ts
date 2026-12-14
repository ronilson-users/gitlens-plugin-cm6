// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { createCommitGraphView, loadGraph, type GraphSource } from "../commitGraphView";

const c = (oid: string, timestamp: number, ...parent: string[]) => ({
  oid,
  parent,
  message: `commit ${oid}`,
  author: { name: "dev", email: "dev@x", timestamp },
});

const a = c("a", 1);
const b = c("b", 2, "a");
const f = c("f", 3, "a");

const repo: GraphSource = {
  listBranches: async () => ["main", "feature"],
  log: async (options) => (options?.ref === "feature" ? [f, a] : [b, a]),
};

describe("commitGraphView", () => {
  it("junta as branches sem repetir commits e marca as pontas", async () => {
    const { rows, refs, hasMore } = await loadGraph(repo, 50);
    expect(rows.map((r) => r.commit.oid)).toEqual(["f", "b", "a"]);
    expect(refs.get("b")).toEqual(["main"]);
    expect(refs.get("f")).toEqual(["feature"]);
    expect(hasMore).toBe(false);
  });

  it("desenha uma linha por commit", async () => {
    const container = document.createElement("div");
    await createCommitGraphView(container).load(repo);
    expect(container.querySelectorAll("svg")).toHaveLength(3);
    expect(container.textContent).toContain("commit f");
  });
});
