import { describe, expect, it } from "vitest";
import { layoutGraph, sortCommits, type GraphCommit } from "../graphLayout";

const c = (oid: string, timestamp: number, ...parent: string[]): GraphCommit => ({
  oid,
  parent,
  author: { timestamp },
});

describe("sortCommits", () => {
  it("remove repetidos e põe o filho antes do pai, mesmo com data errada", () => {
    const root = c("a", 10);
    const child = c("b", 5, "a"); // relógio atrasado
    expect(sortCommits([root, child, root]).map((x) => x.oid)).toEqual(["b", "a"]);
  });
});

describe("layoutGraph", () => {
  it("mantém histórico linear em uma coluna", () => {
    const rows = layoutGraph([c("c", 3, "b"), c("b", 2, "a"), c("a", 1)]);
    expect(rows.map((r) => r.lane)).toEqual([0, 0, 0]);
    expect(rows.map((r) => r.width)).toEqual([1, 1, 1]);
    expect(rows[2].segments).toEqual([{ half: "top", from: 0, to: 0, color: 0 }]);
  });

  it("abre uma coluna no merge e fecha na bifurcação", () => {
    const rows = layoutGraph([
      c("m", 4, "b", "f"),
      c("f", 3, "a"),
      c("b", 2, "a"),
      c("a", 1),
    ]);
    expect(rows.map((r) => r.lane)).toEqual([0, 1, 0, 0]);
    expect(rows[0].segments).toContainEqual({ half: "bottom", from: 0, to: 1, color: 1 });
    expect(rows[3].segments).toContainEqual({ half: "top", from: 1, to: 0, color: 1 });
    expect(rows[3].segments).toContainEqual({ half: "top", from: 0, to: 0, color: 0 });
  });

  it("mostra duas pontas de branch que ainda não se juntaram", () => {
    const rows = layoutGraph([c("x", 3, "a"), c("y", 2, "a"), c("a", 1)]);
    expect(rows.map((r) => r.lane)).toEqual([0, 1, 0]);
    expect(rows[1].color).toBe(1);
  });
});
