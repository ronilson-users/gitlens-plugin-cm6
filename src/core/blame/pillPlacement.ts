// core/blame/pillPlacement.ts
//
// Onde desenhar o texto do blame (autor • tempo • mensagem) no fim da linha do
// cursor. Lógica pura, para poder ser testada sem editor.
//
// Por que existe: view.coordsAtPos(fimDaLinha) NÃO é confiável em linha vazia —
// o CM6 pode devolver a posição da linha SEGUINTE, e o texto aparecia uma linha
// abaixo e bem mais à direita. A altura agora vem do bloco da própria linha
// (view.lineBlockAt), que é estável; as coordenadas do CM6 só valem se caírem
// dentro desse bloco.

export interface PillInput {
  /** bloco da linha em coordenadas do documento (view.lineBlockAt) */
  block: { top: number; bottom: number };
  /** view.documentTop (coordenada de tela do topo do documento) */
  documentTop: number;
  /** retângulo do host em coordenadas de tela */
  hostLeft: number;
  hostTop: number;
  hostWidth: number;
  /** view.coordsAtPos(fim da linha, -1), em coordenadas de tela, ou null */
  coords: { right: number; top: number; bottom: number } | null;
  /** onde o texto começa (tela); usado quando a linha está vazia */
  contentLeft: number;
  lineEmpty: boolean;
  lineHeight: number;
  /** distância entre o fim do texto e o blame (px) */
  gap?: number;
  /** folga à direita para as abas laterais de outros plugins (px) */
  rightSafe?: number;
  /** largura mínima útil; abaixo disso não desenha (px) */
  minWidth?: number;
}

export interface PillPlacement {
  left: number;
  top: number;
  height: number;
  maxWidth: number;
}

export function placePill(i: PillInput): PillPlacement | null {
  const gap = i.gap ?? 24;
  const rightSafe = i.rightSafe ?? 28;
  const minWidth = i.minWidth ?? 60;

  const blockTop = i.documentTop + i.block.top;
  const blockBottom = i.documentTop + i.block.bottom;

  // As coordenadas do CM6 só valem se estiverem dentro do bloco desta linha.
  const tol = 1;
  const inside =
    i.coords !== null &&
    i.coords.top >= blockTop - tol &&
    i.coords.bottom <= blockBottom + tol;

  let right: number;
  let top: number;
  let height: number;
  if (inside && i.coords) {
    right = i.coords.right;
    top = i.coords.top;
    height = i.coords.bottom - i.coords.top;
  } else if (i.lineEmpty) {
    // linha vazia: o "fim do texto" é o começo do texto
    right = i.contentLeft;
    height = Math.min(i.lineHeight, Math.max(1, blockBottom - blockTop));
    top = Math.max(blockTop, blockBottom - height); // última linha visual do bloco
  } else {
    return null; // sem posição confiável: melhor não desenhar do que desenhar errado
  }

  const left = right - i.hostLeft + gap;
  const maxWidth = i.hostWidth - left - rightSafe;
  if (maxWidth < minWidth) return null;
  return { left, top: top - i.hostTop, height, maxWidth };
}
