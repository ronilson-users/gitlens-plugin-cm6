// ui/CommitGraph/prototype.ts
//
// Protótipo do GraphCell em T/L reto. NÃO é o layout real ainda —
// é um mock de strings pra validar a "cara" antes de investir no
// graphLayout.ts. Se a cara estiver OK, o layout real só precisa
// produzir essas strings.


// eslint-disable-next-line no-warning-comments
/** TODO
 * NOTE CLAUDE verificar se tem uso
 *
 */

export interface MockRow {
  commit: string;      // mensagem curta
  cells: string;       // "●─┐" etc, uma célula por lane
  lane: number;        // lane do commit (pra colorir o ●)
  refs: string[];      // "main", "v1.0", etc
}

// Exemplo: o merge C4/C3/C2/C1 do plano anterior
export const MOCK_MERGE: MockRow[] = [
  { commit: "C4 merge",   cells: "●─┐", lane: 0, refs: ["main"] },
  { commit: "C3",         cells: "│ ●", lane: 1, refs: [] },
  { commit: "C2",         cells: "● │", lane: 0, refs: ["feature/x"] },
  { commit: "C1 root",    cells: "●─┘", lane: 0, refs: [] },
];

// Exemplo: repo linear (1 lane só)
export const MOCK_LINEAR: MockRow[] = [
  { commit: "commit 5",   cells: "●", lane: 0, refs: ["main"] },
  { commit: "commit 4",   cells: "│", lane: 0, refs: [] },
  { commit: "commit 3",   cells: "│", lane: 0, refs: [] },
  { commit: "commit 2",   cells: "│", lane: 0, refs: [] },
  { commit: "commit 1",   cells: "●", lane: 0, refs: [] },
// eslint-disable-next-line semi
]