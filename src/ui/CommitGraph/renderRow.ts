// ui/CommitGraph/renderRow.ts
//
// Monta uma linha: [refs] [células do graph] [mensagem] [meta]
// A coluna do graph é uma faixa de células SVG, uma por lane.

import { renderCell } from "./RenderCell";

export interface GraphRowData {
  commit: string;
  cells: string;
  lane: number;
  refs: string[];
  hash?: string;
  author?: string;
  time?: string;
}

export function renderRow(row: GraphRowData, laneColors: string[]): HTMLElement {
  const el = document.createElement("div");
  el.className = "gl-graph-row";
  el.style.display = "flex";
  el.style.alignItems = "center";
  el.style.height = "28px";
  el.style.gap = "8px";

  // Coluna 1: refs (badges)
  const refsEl = document.createElement("div");
  refsEl.className = "gl-graph-row__refs";
  refsEl.style.display = "flex";
  refsEl.style.gap = "4px";
  refsEl.style.minWidth = "80px";
  for (const r of row.refs) {
    const badge = document.createElement("span");
    badge.className = "gl-ref-badge";
    badge.textContent = r;
    badge.style.background = "var(--gl-ref-bg, #3a5a8a)";
    badge.style.color = "#fff";
    badge.style.padding = "1px 6px";
    badge.style.borderRadius = "8px";
    badge.style.fontSize = "10px";
    refsEl.appendChild(badge);
  }
  el.appendChild(refsEl);

  // Coluna 2: graph (uma célula SVG por lane)
  const graphEl = document.createElement("div");
  graphEl.className = "gl-graph-row__graph";
  graphEl.style.display = "flex";
  graphEl.style.alignItems = "center";

  const chars = row.cells.padEnd(laneColors.length, " ").split("");
  chars.forEach((char, laneIdx) => {
    const color = laneColors[laneIdx % laneColors.length];
    graphEl.appendChild(renderCell(char, laneIdx, color));
  });
  el.appendChild(graphEl);

  // Coluna 3: mensagem
  const msgEl = document.createElement("div");
  msgEl.className = "gl-graph-row__msg";
  msgEl.textContent = row.commit;
  msgEl.style.flex = "1";
  msgEl.style.overflow = "hidden";
  msgEl.style.textOverflow = "ellipsis";
  msgEl.style.whiteSpace = "nowrap";
  msgEl.style.fontSize = "12px";
  el.appendChild(msgEl);

  // Coluna 4: meta (hash + autor + tempo)
  const metaEl = document.createElement("div");
  metaEl.className = "gl-graph-row__meta";
  metaEl.textContent = [row.hash, row.author, row.time].filter(Boolean).join(" · ");
  metaEl.style.fontSize = "11px";
  metaEl.style.color = "var(--gl-meta-color, #999)";
  metaEl.style.whiteSpace = "nowrap";
  el.appendChild(metaEl);

  return el;
// eslint-disable-next-line eol-last
}