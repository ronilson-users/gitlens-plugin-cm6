import { describe, expect, it } from "vitest";
import { placePill } from "../pillPlacement";
import type { PillInput } from "../pillPlacement";

// documento começa na tela em y=100; host em (10, 50), 400 de largura; linhas de 20px
const base = (over: Partial<PillInput> = {}): PillInput => ({
  block: { top: 360, bottom: 380 }, // linha 19 (0-based 18): tela 460..480
  documentTop: 100,
  hostLeft: 10,
  hostTop: 50,
  hostWidth: 400,
  coords: { right: 200, top: 460, bottom: 480 },
  contentLeft: 60,
  lineEmpty: false,
  lineHeight: 20,
  ...over,
});

describe("placePill", () => {
  it("linha com código: usa as coordenadas do CM6 (fim do texto + folga)", () => {
    expect(placePill(base())).toEqual({
      left: 200 - 10 + 24,
      top: 460 - 50,
      height: 20,
      maxWidth: 400 - (200 - 10 + 24) - 28,
    });
  });

  it("REGRESSÃO do vídeo: linha vazia cujas coordenadas caem na linha de BAIXO", () => {
    // o CM6 devolveu a posição da linha seguinte (tela 480..500, bem à direita)
    const p = placePill(
      base({ lineEmpty: true, coords: { right: 396, top: 480, bottom: 500 } }),
    )!;
    expect(p.top).toBe(460 - 50); // na própria linha, não uma abaixo
    expect(p.left).toBe(60 - 10 + 24); // junto ao começo do texto, não em x=396
    expect(p.height).toBe(20);
  });

  it("linha vazia sem coordenadas: usa o começo do texto", () => {
    const p = placePill(base({ lineEmpty: true, coords: null }))!;
    expect(p.top).toBe(410);
    expect(p.left).toBe(74);
  });

  it("linha NÃO vazia com coordenadas fora do bloco: não desenha (nunca desenha errado)", () => {
    expect(placePill(base({ coords: { right: 396, top: 480, bottom: 500 } }))).toBeNull();
    expect(placePill(base({ coords: null }))).toBeNull();
  });

  it("linha quebrada em 3 linhas visuais: usa a última (as coordenadas estão dentro do bloco)", () => {
    const p = placePill(
      base({
        block: { top: 360, bottom: 420 }, // 3 linhas visuais, tela 460..520
        coords: { right: 150, top: 500, bottom: 520 },
      }),
    )!;
    expect(p.top).toBe(500 - 50);
    expect(p.left).toBe(150 - 10 + 24);
  });

  it("linha vazia dentro de bloco alto: usa a última linha visual do bloco", () => {
    const p = placePill(
      base({ block: { top: 360, bottom: 420 }, lineEmpty: true, coords: null }),
    )!;
    expect(p.top).toBe(520 - 20 - 50);
  });

  it("sem espaço à direita: não desenha", () => {
    expect(placePill(base({ coords: { right: 380, top: 460, bottom: 480 } }))).toBeNull();
  });

  it("tolera 1px de diferença de arredondamento nas coordenadas", () => {
    const p = placePill(base({ coords: { right: 200, top: 459.4, bottom: 480.6 } }));
    expect(p).not.toBeNull();
  });
});
