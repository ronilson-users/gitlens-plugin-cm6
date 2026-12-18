// ui/CommitGraph/prototypeView.ts
//
// Container simples que monta MOCK_MERGE ou MOCK_LINEAR.
// Usado só pra validar a "cara" — depois substituído pelo
// CommitGraph real que consome graphLayout.

import { renderRow } from "./renderRow";
import { MOCK_MERGE, type MockRow } from "./prototype";

// eslint-disable-next-line no-warning-comments
/** TODO
 * NOTE CLAUDE verificar se tem uso
 *
 */

const LANE_COLORS = [
  "var(--gl-lane-0, #4a9eff)", // azul
  "var(--gl-lane-1, #3ccb7f)", // verde
  "var(--gl-lane-2, #e2b93d)", // amarelo
  "var(--gl-lane-3, #f06c8a)", // rosa
  "var(--gl-lane-4, #b07cff)", // roxo
  "var(--gl-lane-5, #ff8c42)", // laranja
];

export function mountPrototype(container: HTMLElement, rows: MockRow[] = MOCK_MERGE): void {
  container.innerHTML = "";
  container.style.background = "var(--gl-bg, #1e1e1e)";
  container.style.color = "var(--gl-fg, #ddd)";
  container.style.padding = "8px";

  rows.forEach((row, i) => {
    const el = renderRow(
      {
        commit: row.commit,
        cells: row.cells,
        lane: row.lane,
        refs: row.refs,
        hash: `a${i}c${i}f`,
        author: "dev",
        time: `${i + 1}d`,
      },
      LANE_COLORS,
    );
    // zebra pra visualizar as linhas
    el.style.background = i % 2 ? "var(--gl-row-odd, #252525)" : "var(--gl-row-even, #1e1e1e)";
    container.appendChild(el);
  });
}