// ui/CommitGraph/commitGraphView.ts
//
// Tela do commit graph: junta o log() de todas as branches locais,
// calcula o layout (graphLayout.ts) e desenha uma linha por commit.

import type { CommitInfo, GitRepo } from "../../core/git/gitRepo";
import { layoutGraph, sortCommits, type GraphRow } from "./graphLayout";

export type GraphSource = Pick<GitRepo, "listBranches" | "log">;

const PAGE_SIZE = 50;
const ROW_H = 44;
const LANE_W = 14;
const COLORS = ["#4a9eff", "#f06c8a", "#3ccb7f", "#e2b93d", "#b07cff", "#ff8c42"];
const SVG_NS = "http://www.w3.org/2000/svg";

const colorOf = (i: number): string => COLORS[i % COLORS.length];

export async function loadGraph(repo: GraphSource, depth: number) {
  const branches = await repo.listBranches();
  // "HEAD" cobre o caso de detached HEAD.
  const names = ["HEAD", ...branches];
  const logs = await Promise.all(
    names.map((ref) => repo.log({ ref, depth }).catch(() => [] as CommitInfo[])),
  );

  // O primeiro commit do log de cada branch é a ponta dela.
  const refs = new Map<string, string[]>();
  names.forEach((name, i) => {
    const tip = logs[i][0];
    if (i === 0 || !tip) return;
    refs.set(tip.oid, [...(refs.get(tip.oid) ?? []), name]);
  });

  return {
    rows: layoutGraph(sortCommits(logs.flat())),
    refs,
    hasMore: logs.some((l) => l.length === depth),
  };
}

function el(tagName: string, style: string, text?: string): HTMLElement {
  const node = document.createElement(tagName);
  node.style.cssText = style;
  if (text !== undefined) node.textContent = text;
  return node;
}

function drawGraph(row: GraphRow<CommitInfo>, width: number): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("width", String(width * LANE_W));
  svg.setAttribute("height", String(ROW_H));
  svg.style.flexShrink = "0";

  const x = (lane: number) => lane * LANE_W + LANE_W / 2;
  const mid = ROW_H / 2;

  for (const s of row.segments) {
    const [y1, y2] = s.half === "top" ? [0, mid] : [mid, ROW_H];
    const ym = (y1 + y2) / 2;
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", `M ${x(s.from)} ${y1} C ${x(s.from)} ${ym} ${x(s.to)} ${ym} ${x(s.to)} ${y2}`);
    path.setAttribute("stroke", colorOf(s.color));
    path.setAttribute("stroke-width", "2");
    path.setAttribute("fill", "none");
    svg.appendChild(path);
  }

  const dot = document.createElementNS(SVG_NS, "circle");
  dot.setAttribute("cx", String(x(row.lane)));
  dot.setAttribute("cy", String(mid));
  dot.setAttribute("r", "4");
  dot.setAttribute("fill", colorOf(row.color));
  svg.appendChild(dot);

  return svg;
}

function renderRow(row: GraphRow<CommitInfo>, width: number, refs: string[]): HTMLElement {
  const { commit } = row;
  const line = el("div", `display:flex;align-items:center;gap:6px;height:${ROW_H}px;padding:0 8px;`);
  line.appendChild(drawGraph(row, width));

  const info = el("div", "flex:1;min-width:0;");
  const title = el("div", "display:flex;gap:4px;align-items:center;white-space:nowrap;font-size:13px;");
  for (const name of refs) {
    title.appendChild(
      el("span", `border:1px solid ${colorOf(row.color)};border-radius:8px;padding:0 6px;font-size:10px;`, name),
    );
  }
  title.appendChild(el("span", "overflow:hidden;text-overflow:ellipsis;", commit.message.split("\n")[0]));

  const date = new Date(commit.author.timestamp * 1000).toLocaleDateString();
  const meta = el(
    "div",
    "font-size:11px;opacity:0.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",
    `${commit.oid.slice(0, 7)} · ${commit.author.name} · ${date}`,
  );

  info.append(title, meta);
  line.appendChild(info);
  return line;
}

export function createCommitGraphView(container: HTMLElement) {
  let token = 0;

  async function load(repo: GraphSource | null, depth = PAGE_SIZE): Promise<void> {
    const myToken = ++token;
    const message = (text: string) =>
      container.replaceChildren(el("p", "padding:16px;text-align:center;", text));

    if (!repo) {
      message("Nenhum repositório ativo. Abra a aba Git Lens e tente de novo.");
      return;
    }
    // No "carregar mais", mantém a lista atual na tela.
    if (depth === PAGE_SIZE) message("Carregando histórico...");

    try {
      const { rows, refs, hasMore } = await loadGraph(repo, depth);
      if (myToken !== token) return; // resposta antiga
      if (rows.length === 0) {
        message("Nenhum commit ainda.");
        return;
      }

      const width = Math.max(...rows.map((r) => r.width));
      const list = document.createDocumentFragment();
      for (const row of rows) {
        list.appendChild(renderRow(row, width, refs.get(row.commit.oid) ?? []));
      }

      if (hasMore) {
        const more = el("button", "display:block;margin:12px auto;padding:8px 16px;", "Carregar mais");
        more.addEventListener("click", () => void load(repo, depth + PAGE_SIZE));
        list.appendChild(more);
      }
      container.replaceChildren(list);
    } catch (err) {
      if (myToken !== token) return;
      console.error("[CommitGraph] falha ao carregar:", err);
      message("Não foi possível carregar o histórico.");
    }
  }

  return { load };
}
