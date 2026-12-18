// src/core/blame/diff.ts
/**
 * Diff de linhas (Myers, O(ND)) que devolve, para cada linha de `b` (nova),
 * o índice da linha correspondente em `a` (antiga) ou -1 se a linha é nova.
 *
 * Otimizações para celular:
 *  - linhas são internadas em inteiros (comparação barata);
 *  - prefixo e sufixo comuns são cortados antes do Myers;
 *  - o custo de memória do trace é limitado por `maxEditDistance`; se o
 *    número de edições passar disso, o miolo é tratado como todo novo
 *    (resultado conservador, nunca quebra).
 */

export interface MatchOptions {
  ignoreWhitespace?: boolean;
  /** limite de edições (D) do Myers; padrão 1000 (~4 MB no pior caso) */
  maxEditDistance?: number;
}

export function matchLines(
  a: string[],
  b: string[],
  opts: MatchOptions = {},
): Int32Array {
  const ids = new Map<string, number>();
  const intern = (s: string): number => {
    const key = opts.ignoreWhitespace ? s.replace(/\s+/g, "") : s;
    let id = ids.get(key);
    if (id === undefined) {
      id = ids.size;
      ids.set(key, id);
    }
    return id;
  };

  const A = Int32Array.from(a, (s) => intern(s));
  const B = Int32Array.from(b, (s) => intern(s));
  const result = new Int32Array(B.length).fill(-1);

  const minLen = Math.min(A.length, B.length);
  let prefix = 0;
  while (prefix < minLen && A[prefix] === B[prefix]) {
    result[prefix] = prefix;
    prefix++;
  }
  let suffix = 0;
  while (
    suffix < minLen - prefix &&
    A[A.length - 1 - suffix] === B[B.length - 1 - suffix]
  ) {
    result[B.length - 1 - suffix] = A.length - 1 - suffix;
    suffix++;
  }

  const n = A.length - prefix - suffix;
  const m = B.length - prefix - suffix;
  if (n === 0 || m === 0) return result;

  const mid = myers(A, prefix, n, B, prefix, m, opts.maxEditDistance ?? 1000);
  for (let j = 0; j < m; j++) {
    const r = mid[j];
    if (r >= 0) result[prefix + j] = prefix + r;
  }
  return result;
}

/** Myers sobre A[aOff..aOff+N) e B[bOff..bOff+M). Índices devolvidos são relativos a aOff. */
function myers(
  A: Int32Array,
  aOff: number,
  N: number,
  B: Int32Array,
  bOff: number,
  M: number,
  maxEditDistance: number,
): Int32Array {
  const out = new Int32Array(M).fill(-1);
  const max = Math.min(N + M, maxEditDistance);
  const off = max + 1;
  const v = new Int32Array(2 * max + 3);
  // trace[d] guarda v (estado antes do passo d) só para k em [-d, d+1]
  const trace: Int32Array[] = [];
  let found = -1;

  for (let d = 0; d <= max && found < 0; d++) {
    trace.push(v.slice(off - d, off + d + 2));
    for (let k = -d; k <= d; k += 2) {
      let x =
        k === -d || (k !== d && v[off + k - 1] < v[off + k + 1])
          ? v[off + k + 1]
          : v[off + k - 1] + 1;
      let y = x - k;
      while (x < N && y < M && A[aOff + x] === B[bOff + y]) {
        x++;
        y++;
      }
      v[off + k] = x;
      if (x >= N && y >= M) {
        found = d;
        break;
      }
    }
  }

  if (found < 0) return out; // passou do limite: tudo "novo"

  let x = N;
  let y = M;
  for (let d = found; d > 0; d--) {
    const t = trace[d];
    const k = x - y;
    const down = k === -d || (k !== d && t[k - 1 + d] < t[k + 1 + d]);
    const prevK = down ? k + 1 : k - 1;
    const prevX = t[prevK + d];
    const prevY = prevX - prevK;
    while (x > prevX && y > prevY) {
      x--;
      y--;
      out[y] = x;
    }
    x = prevX;
    y = prevY;
  }
  while (x > 0 && y > 0) {
    x--;
    y--;
    out[y] = x;
  }
  return out;
}
