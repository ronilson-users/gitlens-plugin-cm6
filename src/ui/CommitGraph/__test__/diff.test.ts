import { describe, expect, it } from "vitest";
import { collapseContext, diffLines } from "../diff";

const show = (lines: { type: string; text: string }[] | null) =>
  lines!.map((l) => l.type + l.text);

describe("diffLines", () => {
  it("marca linhas removidas e adicionadas", () => {
    expect(show(diffLines("a\nb\nc\n", "a\nB\nc\nd\n"))).toEqual([" a", "-b", "+B", " c", "+d"]);
  });

  it("trata arquivo novo e apagado", () => {
    expect(show(diffLines("", "a\n"))).toEqual(["+a"]);
    expect(show(diffLines("a\n", ""))).toEqual(["-a"]);
  });

  it("esconde trechos sem mudança", () => {
    const lines = diffLines("1\n2\n3\n4\n5\n6", "1\n2\n3\n4\n5\nX")!;
    expect(show(collapseContext(lines, 1))).toEqual(["gap⋯", " 5", "-6", "+X"]);
  });
});
