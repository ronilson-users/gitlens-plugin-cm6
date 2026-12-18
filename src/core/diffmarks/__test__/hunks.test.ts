import { describe, expect, it } from "vitest";
import {
  applyEdit,
  computeHunks,
  hunkContaining,
  looksBinary,
  nextHunk,
  prevHunk,
  revertEdit,
  splitLines,
} from "../hunks";

const L = (s: string): string[] => (s === "" ? [""] : s.split("|"));

describe("computeHunks", () => {
  it("sem diferença não gera trechos", () => {
    expect(computeHunks(L("a|b|c"), L("a|b|c"))).toEqual([]);
  });

  it("linha nova no meio é 'added'", () => {
    expect(computeHunks(L("a|c"), L("a|b|c"))).toEqual([
      { kind: "added", start: 1, end: 2, oldStart: 1, oldEnd: 1 },
    ]);
  });

  it("linha trocada é 'modified' e guarda o intervalo antigo", () => {
    expect(computeHunks(L("a|b|c"), L("a|X|c"))).toEqual([
      { kind: "modified", start: 1, end: 2, oldStart: 1, oldEnd: 2 },
    ]);
  });

  it("linha apagada no meio é 'removed' marcada na linha seguinte", () => {
    expect(computeHunks(L("a|b|c"), L("a|c"))).toEqual([
      { kind: "removed", start: 1, end: 1, oldStart: 1, oldEnd: 2 },
    ]);
  });

  it("apagar no fim marca no total de linhas", () => {
    expect(computeHunks(L("a|b|c"), L("a|b"))).toEqual([
      { kind: "removed", start: 2, end: 2, oldStart: 2, oldEnd: 3 },
    ]);
  });

  it("apagar no começo", () => {
    expect(computeHunks(L("a|b|c"), L("b|c"))).toEqual([
      { kind: "removed", start: 0, end: 0, oldStart: 0, oldEnd: 1 },
    ]);
  });

  it("trocar várias linhas por menos linhas continua sendo uma troca só", () => {
    const h = computeHunks(L("a|b|c|d"), L("a|X|d"));
    expect(h).toEqual([{ kind: "modified", start: 1, end: 2, oldStart: 1, oldEnd: 3 }]);
  });

  it("dois trechos separados", () => {
    const h = computeHunks(L("a|b|c|d|e"), L("a|B|c|d|e|f"));
    expect(h.map((x) => x.kind)).toEqual(["modified", "added"]);
  });

  it("tudo novo quando a base não tem nada em comum", () => {
    const h = computeHunks(L("a|b"), L("x|y|z"));
    expect(h).toEqual([{ kind: "modified", start: 0, end: 3, oldStart: 0, oldEnd: 2 }]);
  });
});

describe("navegação entre trechos", () => {
  const hunks = computeHunks(L("a|b|c|d|e|f|g"), L("a|B|c|d|e|F|F2|g|h"));
  // modified 1..2, modified 5..7, added 8..9

  it("hunkContaining acha o trecho da linha", () => {
    expect(hunkContaining(hunks, 1)?.start).toBe(1);
    expect(hunkContaining(hunks, 6)?.start).toBe(5);
    expect(hunkContaining(hunks, 3)).toBeNull();
  });

  it("nextHunk pula para o próximo e sai do trecho atual", () => {
    expect(nextHunk(hunks, 0)?.start).toBe(1);
    expect(nextHunk(hunks, 1)?.start).toBe(5);
    expect(nextHunk(hunks, 5)?.start).toBe(8); // não fica preso nas linhas do mesmo trecho
    expect(nextHunk(hunks, 6)?.start).toBe(8);
    expect(nextHunk(hunks, 8)).toBeNull();
  });

  it("prevHunk volta ao começo do trecho atual antes de ir ao anterior", () => {
    expect(prevHunk(hunks, 6)?.start).toBe(5); // no meio => começo do próprio trecho
    expect(prevHunk(hunks, 5)?.start).toBe(1); // já no começo => trecho de trás
    expect(prevHunk(hunks, 1)).toBeNull();
    expect(prevHunk(hunks, 4)?.start).toBe(1);
  });
});

describe("revertEdit", () => {
  const revertOne = (base: string[], cur: string[], i: number): string => {
    const h = computeHunks(base, cur)[i];
    return applyEdit(cur.join("\n"), revertEdit(cur, base, h));
  };

  it("desfaz uma troca", () => {
    expect(revertOne(L("a|b|c"), L("a|X|c"), 0)).toBe("a\nb\nc");
  });
  it("desfaz uma linha nova no meio, no fim e no começo", () => {
    expect(revertOne(L("a|c"), L("a|b|c"), 0)).toBe("a\nc");
    expect(revertOne(L("a|b"), L("a|b|z"), 0)).toBe("a\nb");
    expect(revertOne(L("a|b"), L("z|a|b"), 0)).toBe("a\nb");
  });
  it("devolve linhas apagadas no meio, no fim e no começo", () => {
    expect(revertOne(L("a|b|c"), L("a|c"), 0)).toBe("a\nb\nc");
    expect(revertOne(L("a|b|c"), L("a|b"), 0)).toBe("a\nb\nc");
    expect(revertOne(L("a|b|c"), L("b|c"), 0)).toBe("a\nb\nc");
  });
  it("só mexe no trecho escolhido", () => {
    expect(revertOne(L("a|b|c|d|e"), L("a|B|c|d|E"), 1)).toBe("a\nB\nc\nd\ne");
  });
});

describe("propriedade: desfazer todos os trechos devolve exatamente a base", () => {
  // PRNG determinístico (mulberry32) para o teste ser reproduzível
  const rng = (seed: number) => () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const ALPHABET = ["a", "b", "c", "d", "e", "", "x", "y", "  indent", "}"];

  it("1500 casos aleatórios", () => {
    const rand = rng(12345);
    const pick = <T,>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];
    for (let c = 0; c < 1500; c++) {
      const base = Array.from({ length: 1 + Math.floor(rand() * 12) }, () => pick(ALPHABET));
      const cur = base.slice();
      const ops = Math.floor(rand() * 5);
      for (let o = 0; o < ops; o++) {
        const at = Math.floor(rand() * (cur.length + 1));
        const r = rand();
        if (r < 0.34 && cur.length > 1) cur.splice(Math.min(at, cur.length - 1), 1);
        else if (r < 0.67) cur.splice(at, 0, pick(ALPHABET));
        else if (cur.length) cur[Math.min(at, cur.length - 1)] = pick(ALPHABET);
      }
      const hunks = computeHunks(base, cur);

      // trechos ordenados e dentro dos limites
      for (let i = 0; i < hunks.length; i++) {
        const h = hunks[i];
        expect(h.start).toBeGreaterThanOrEqual(0);
        expect(h.end).toBeLessThanOrEqual(cur.length);
        expect(h.oldEnd).toBeLessThanOrEqual(base.length);
        if (i > 0) expect(h.start).toBeGreaterThanOrEqual(hunks[i - 1].end);
      }

      // desfazer todos, do último para o primeiro, volta à base
      let text = cur.join("\n");
      // do último para o primeiro; no empate de `from`, a edição que apaga mais
      // (maior `to`) vem antes da inserção que começa no mesmo ponto
      const edits = hunks
        .map((h) => revertEdit(cur, base, h))
        .sort((a, b) => b.from - a.from || b.to - a.to);
      for (const e of edits) text = applyEdit(text, e);
      expect(text, `base=${JSON.stringify(base)} cur=${JSON.stringify(cur)}`).toBe(base.join("\n"));

      // igual => nenhum trecho
      if (cur.join("\n") === base.join("\n")) expect(hunks).toEqual([]);
    }
  });
});

describe("helpers", () => {
  it("splitLines quebra como o CM6", () => {
    expect(splitLines("a\r\nb\nc\rd")).toEqual(["a", "b", "c", "d"]);
    expect(splitLines("")).toEqual([""]);
  });
  it("looksBinary detecta byte NUL", () => {
    expect(looksBinary(new Uint8Array([104, 105]))).toBe(false);
    expect(looksBinary(new Uint8Array([104, 0, 105]))).toBe(true);
  });
});
