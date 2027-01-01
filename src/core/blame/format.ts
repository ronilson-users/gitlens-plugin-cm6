import type { BlameBlock } from "./types";

/** 0 = recente, 1 = antigo (satura em `maxAgeDays`, padrão 1 ano). */
export function ageRatio(
  timestampSec: number,
  nowSec: number = Date.now() / 1000,
  maxAgeDays = 365,
): number {
  const ageDays = Math.max(0, nowSec - timestampSec) / 86400;
  return Math.min(1, ageDays / maxAgeDays);
}

/** Âmbar (recente) -> azul frio (antigo), como no Git Blame Lens. */
export function ageColor(ratio: number): string {
  const hue = Math.round(40 + (215 - 40) * Math.min(1, Math.max(0, ratio)));
  return `hsl(${hue} 70% 55%)`;
}

/** Cor das linhas ainda não commitadas (edições locais). */
export const UNCOMMITTED_COLOR = "hsl(40 95% 55%)";

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

/** "agora", "há 5 min", "há 3 h", "há 2 dias", "há 1 mês"... (pt-BR) */
export function relativeTime(
  timestampSec: number,
  nowSec: number = Date.now() / 1000,
): string {
  const s = Math.max(0, nowSec - timestampSec);
  if (s < 60) return "agora";
  const min = Math.floor(s / 60);
  if (min < 60) return `${min} min ago`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${plural(d, "day", "days")} ago`;
  if (d < 30) return `${plural(Math.floor(d / 7), "week", "weeks")} ago`;
  if (d < 365) return `${plural(Math.floor(d / 30), "month", "months")} ago`;
  return `${plural(Math.floor(d / 365), "year", "years")} ago`;
}

/** Índice do bloco que contém `line` (busca binária); -1 se fora do arquivo. */
export function blockIndexAt(blocks: BlameBlock[], line: number): number {
  let lo = 0;
  let hi = blocks.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const b = blocks[mid];
    if (line < b.start) hi = mid - 1;
    else if (line >= b.end) lo = mid + 1;
    else return mid;
  }
  return -1;
}

export function blockAt(blocks: BlameBlock[], line: number): BlameBlock | null {
  const i = blockIndexAt(blocks, line);
  return i < 0 ? null : blocks[i];
}

/** Bloco seguinte (dir = 1) ou anterior (dir = -1) ao da linha; null se não houver. */
export function neighborBlock(
  blocks: BlameBlock[],
  line: number,
  dir: 1 | -1,
): BlameBlock | null {
  const i = blockIndexAt(blocks, line);
  if (i < 0) return null;
  return blocks[i + dir] ?? null;
}
