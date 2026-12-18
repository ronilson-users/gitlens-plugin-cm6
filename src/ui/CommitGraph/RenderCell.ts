// ui/CommitGraph/renderCell.ts
//
// Cada caractere vira um <svg> pequeno (W×H) com segmentos retos.
// Sem Q, sem curva — só L e M. Fácil de trocar por <div> com border
// se preferir (ver comentário no final).

const W = 16; // largura de uma lane em px
const H = 28; // altura de uma linha em px
const R = 4; // raio do círculo do commit

export function renderCell(
  char: string,
  laneIndex: number,
  color: string,
): SVGElement {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", String(W));
  svg.setAttribute("height", String(H));
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

  const cx = W / 2;
  const cy = H / 2;

  const line = (x1: number, y1: number, x2: number, y2: number) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "line");
    el.setAttribute("x1", String(x1));
    el.setAttribute("y1", String(y1));
    el.setAttribute("x2", String(x2));
    el.setAttribute("y2", String(y2));
    el.setAttribute("stroke", color);
    el.setAttribute("stroke-width", "2");
    el.setAttribute("stroke-linecap", "round");
    svg.appendChild(el);
  };

  const path = (d: string) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
    el.setAttribute("d", d);
    el.setAttribute("stroke", color);
    el.setAttribute("stroke-width", "2");
    el.setAttribute("fill", "none");
    el.setAttribute("stroke-linecap", "round");
    el.setAttribute("stroke-linejoin", "round");
    svg.appendChild(el);
  };

  const circle = (fill: string) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    el.setAttribute("cx", String(cx));
    el.setAttribute("cy", String(cy));
    el.setAttribute("r", String(R));
    el.setAttribute("fill", fill);
    el.setAttribute("stroke", "var(--gl-row-bg, #1e1e1e)");
    el.setAttribute("stroke-width", "2");
    svg.appendChild(el);
  };

  switch (char) {
    case "●":
      circle(color);
      break;

    case "│":
      // passagem reta
      line(cx, 0, cx, H);
      break;

    case "─":
      // horizontal no meio
      line(0, cy, W, cy);
      break;

    case "┐":
      // commit sai pra direita e desce
      // topo → meio (desce), meio → direita (sai)
      path(`M ${cx} 0 L ${cx} ${cy} L ${W} ${cy}`);
      break;

    case "┌":
      // lane entra da esquerda e desce
      path(`M 0 ${cy} L ${cx} ${cy} L ${cx} ${H}`);
      break;

    case "┘":
      // lane vem da esquerda e sobe
      path(`M 0 ${cy} L ${cx} ${cy} L ${cx} 0`);
      break;

    case "└":
      // lane vem da direita e sobe
      path(`M ${W} ${cy} L ${cx} ${cy} L ${cx} 0`);
      break;

    case "┬":
      // T pra baixo: entra por cima, sai por baixo, sai pra direita
      line(cx, 0, cx, H);
      line(cx, cy, W, cy);
      break;

    case "┴":
      // T pra cima: entra por baixo, sai por cima, vem da direita
      line(cx, 0, cx, H);
      line(0, cy, cx, cy);
      break;

    case "├":
      // T pra direita: vertical completa + sai pra direita
      line(cx, 0, cx, H);
      line(cx, cy, W, cy);
      break;

    case "┤":
      // T pra esquerda
      line(cx, 0, cx, H);
      line(0, cy, cx, cy);
      break;

    default:
      // espaço / desconhecido: célula vazia
      break;
  }

  return svg;

  // eslint-disable-next-line eol-last
}