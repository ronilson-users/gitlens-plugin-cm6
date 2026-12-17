import { describe, expect, it } from "vitest";
import {
  computeScanPaths,
  parseExcludedDirs,
  topLevelNames,
} from "../scanScope";

describe("parseExcludedDirs", () => {
  it("aceita só nomes simples da raiz", () => {
    expect(
      parseExcludedDirs(" node_modules, dist/ ,./build,.git, a/b, *.log ,;"),
    ).toEqual(["node_modules", "dist", "build"]);
  });

  it("tolera vazio e valores estranhos", () => {
    expect(parseExcludedDirs("")).toEqual([]);
    expect(parseExcludedDirs(undefined as unknown as string)).toEqual([]);
  });

  it("remove duplicados", () => {
    expect(parseExcludedDirs("dist,dist, dist")).toEqual(["dist"]);
  });
});

describe("topLevelNames", () => {
  it("pega o primeiro segmento sem repetir", () => {
    expect(topLevelNames(["src/a.ts", "src/b/c.ts", "README.md"]).sort()).toEqual([
      "README.md",
      "src",
    ]);
  });
});

describe("computeScanPaths", () => {
  const base = {
    rootEntries: ["README.md", "dist", "node_modules", "src"],
    indexTop: ["README.md", "dist", "src"],
    headTop: ["README.md", "dist", "src"],
    excluded: ["node_modules", "dist"],
  };

  it("poda a pasta excluída que não tem nada rastreado", () => {
    const out = computeScanPaths(base)!;
    expect(out).not.toContain("node_modules");
  });

  it("NUNCA poda pasta com arquivo rastreado (dist/main.js modificado não pode sumir)", () => {
    expect(computeScanPaths(base)).toContain("dist");
  });

  it("mantém o que só existe no HEAD (remoção staged / arquivo apagado)", () => {
    const out = computeScanPaths({
      ...base,
      rootEntries: ["node_modules", "src"], // README.md e dist sumiram do disco
      indexTop: ["src"], // e saíram do index
      headTop: ["README.md", "dist", "src"], // mas ainda estão no HEAD
    })!;
    expect(out).toEqual(expect.arrayContaining(["README.md", "dist", "src"]));
    expect(out).not.toContain("node_modules");
  });

  it("devolve undefined quando não há o que podar (scan normal)", () => {
    expect(
      computeScanPaths({ ...base, rootEntries: ["README.md", "src"] }),
    ).toBeUndefined();
    expect(computeScanPaths({ ...base, excluded: [] })).toBeUndefined();
  });

  it("não poda se a pasta excluída é rastreada (ex.: node_modules commitado)", () => {
    expect(
      computeScanPaths({
        ...base,
        indexTop: [...base.indexTop, "node_modules"],
        excluded: ["node_modules"],
      }),
    ).toBeUndefined();
  });

  it("nunca inclui .git", () => {
    const out = computeScanPaths({ ...base, indexTop: [...base.indexTop, ".git"] })!;
    expect(out).not.toContain(".git");
  });
});
