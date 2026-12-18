// core/diffmarks/hunks.ts
//
// Marcas de mudança no editor (estilo "git gutter"): compara a BASE (index ou
// HEAD) com o texto atual do editor e devolve trechos adicionados / modificados
// / removidos. Lógica pura, sem DOM e sem git, para poder ser testada de verdade.
//
// Reaproveita o matchLines do blame (Myers com prefixo/sufixo cortados e limite
// de custo), então tem o mesmo comportamento em arquivos grandes: se a
// comparação passar do limite, o miolo vira "tudo novo" (conservador).

import { matchLines } from "../blame/diff";
import type { MatchOptions } from "../blame/diff";

export type HunkKind = "added" | "modified" | "removed";

export interface Hunk {
  kind: HunkKind;
  /**
   * Primeira linha (0-based) do trecho na versão ATUAL. Em "removed" é a linha
   * logo DEPOIS do que foi apagado (ou o total de linhas, se foi no fim).
   */
  start: number;
  /** Fim exclusivo na versão atual. Igual a `start` em "removed". */
  end: number;
  /** Intervalo [oldStart, oldEnd) nas linhas da BASE. Vazio em "added". */
  oldStart: number;
  oldEnd: number;
}

export interface TextEdit {
  from: number;
  to: number;
  insert: string;
}

/** Mesma quebra de linha que o CM6 usa por padrão. */
export const splitLines = (text: string): string[] => text.split(/\r\n|\n|\r/);

export function computeHunks(
  base: string[],
  current: string[],
  opts: MatchOptions = {},
): Hunk[] {
  const n = current.length;
  const map = matchLines(base, current, opts);
  const hunks: Hunk[] = [];
  let oldPos = 0; // próxima linha da base ainda não explicada

  let i = 0;
  while (i < n) {
    if (map[i] >= 0) {
      // linha igual; se a base "pulou" linhas antes dela, elas foram removidas
      if (map[i] > oldPos) {
        hunks.push({ kind: "removed", start: i, end: i, oldStart: oldPos, oldEnd: map[i] });
      }
      oldPos = map[i] + 1;
      i++;
      continue;
    }
    // sequência de linhas novas [i, j)
    let j = i;
    while (j < n && map[j] < 0) j++;
    // linhas da base que sumiram neste mesmo ponto => é uma troca ("modified")
    const nextOld = j < n ? map[j] : base.length;
    const replaced = nextOld > oldPos;
    hunks.push({
      kind: replaced ? "modified" : "added",
      start: i,
      end: j,
      oldStart: oldPos,
      oldEnd: replaced ? nextOld : oldPos,
    });
    if (replaced) oldPos = nextOld;
    i = j;
  }

  if (oldPos < base.length) {
    hunks.push({ kind: "removed", start: n, end: n, oldStart: oldPos, oldEnd: base.length });
  }
  return hunks;
// eslint-disable-next-line semi
}

/** Trecho que cobre a linha (0-based). "removed" cobre só a linha logo depois da remoção. */
export function hunkContaining(hunks: Hunk[], line0: number): Hunk | null {
  for (const h of hunks) {
    if (h.kind === "removed" ? line0 === h.start : line0 >= h.start && line0 < h.end) return h;
  }
  return null;
}

/** Próximo trecho depois da linha (ou depois do trecho em que o cursor está). */
export function nextHunk(hunks: Hunk[], line0: number): Hunk | null {
  const cur = hunkContaining(hunks, line0);
  const from = cur ? Math.max(cur.start, cur.end - 1) : line0;
  return hunks.find((h) => h.start > from) ?? null;
}

/**
 * Trecho anterior. Se o cursor está no meio de um trecho, o "anterior" é o
 * começo desse mesmo trecho (comportamento do git gutter); só depois vai ao de trás.
 */
export function prevHunk(hunks: Hunk[], line0: number): Hunk | null {
  const cur = hunkContaining(hunks, line0);
  if (cur && line0 > cur.start) return cur;
  const bound = cur ? cur.start : line0;
  for (let i = hunks.length - 1; i >= 0; i--) {
    if (hunks[i].start < bound) return hunks[i];
  }
  return null;
}

/**
 * Edição (em offsets do texto = linhas unidas por "\n", igual ao documento do
 * CM6) que desfaz UM trecho, devolvendo-o ao que está na base.
 * Os offsets valem para o texto ATUAL; ao aplicar vários trechos de uma vez,
 * aplique do último para o primeiro.
 */
export function revertEdit(current: string[], base: string[], h: Hunk): TextEdit {
  const n = current.length;
  const lineStart = (k: number): number => {
    let off = 0;
    for (let x = 0; x < k; x++) off += current[x].length + 1;
    return off;
  // eslint-disable-next-line no-extra-semi
  };
  const total = lineStart(n) - 1; // sem o "\n" imaginário depois da última linha
  const oldText = base.slice(h.oldStart, h.oldEnd).join("\n");

  if (h.kind === "removed") {
    // devolve as linhas apagadas
    return h.start < n
      ? { from: lineStart(h.start), to: lineStart(h.start), insert: oldText + "\n" }
      : { from: total, to: total, insert: "\n" + oldText };
  }
  if (h.kind === "modified") {
    return {
      from: lineStart(h.start),
      to: lineStart(h.end - 1) + current[h.end - 1].length,
      insert: oldText,
    };
  }
  // added: apaga as linhas novas junto com UMA quebra de linha vizinha
  if (h.end < n) return { from: lineStart(h.start), to: lineStart(h.end), insert: "" };
  if (h.start > 0) return { from: lineStart(h.start) - 1, to: total, insert: "" };
  return { from: 0, to: total, insert: "" };
}

export function applyEdit(text: string, e: TextEdit): string {
  return text.slice(0, e.from) + e.insert + text.slice(e.to);
}

/** Arquivo binário (tem byte NUL): não há o que comparar por linha. */
export function looksBinary(bytes: Uint8Array): boolean {
  const len = Math.min(bytes.length, 8000);
  for (let i = 0; i < len; i++) if (bytes[i] === 0) return true;
  return false;
}
