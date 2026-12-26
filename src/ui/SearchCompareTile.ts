// ui/SearchCompareTile.ts
//
// Compara duas branches: commits de cada lado, arquivos diferentes e diff.

import { Tile } from "./Tile";
import type { GitRepo, CommitInfo } from "../core/git/gitRepo";
import { renderFile } from "./CommitGraph/commitGraphView";
import { renderCommitItem } from "./commitItem";
import { createLoading } from "./Loading";

const FILES_SHOWN = 50;
const COMMITS_SHOWN = 20;
const MUTED = "opacity:0.6;font-size:12px;";
const BORDER = "1px solid rgba(128,128,128,0.35)";

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  style: string,
  text = "",
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.style.cssText = style;
  node.textContent = text;
  return node;
}

/** Seção recolhível com o total no título. */
function section(title: string, count: number, open: boolean): HTMLDetailsElement {
  const details = el("details", `border-top:${BORDER};margin-top:6px;`);
  details.open = open;
  details.appendChild(
    el("summary", "padding:8px 0;font-weight:600;", `${title} (${count})`),
  );
  return details;
}

function commitList(title: string, commits: CommitInfo[]): HTMLElement {
  const details = section(title, commits.length, commits.length <= 5);
  const list = el("ul", "list-style:none;margin:0;padding:0;");
  list.className = "gl-commit-list";
  for (const commit of commits.slice(0, COMMITS_SHOWN)) {
    list.appendChild(renderCommitItem(commit));
  }
  details.appendChild(list);
  if (commits.length > COMMITS_SHOWN) {
    details.appendChild(el("div", MUTED, `Mostrando os ${COMMITS_SHOWN} mais recentes.`));
  }
  return details;
}

export function mountSearchCompareTile(
  tile: Tile,
  repo: GitRepo,
): { unsubscribe: () => void } {
  const root = el("div", "padding:8px;");
  const bar = el("div", "display:flex;align-items:center;gap:4px;margin-bottom:8px;");
  const selectStyle =
    `flex:1;min-width:0;height:34px;padding:0 6px;border:${BORDER};border-radius:4px;` +
    "background:var(--secondary-color,#2d2f33);color:var(--text-primary);";
  const base = el("select", selectStyle);
  const target = el("select", selectStyle);
  base.setAttribute("aria-label", "Branch base");
  target.setAttribute("aria-label", "Comparar com");

  const swap = el(
    "button",
    "width:34px;height:34px;padding:0;border:none;background:transparent;" +
      "color:var(--text-primary);font-size:18px;",
    "⇄",
  );
  swap.type = "button";
  swap.setAttribute("aria-label", "Inverter branches");

  const button = el("button", "", "Compare");
  button.type = "button";
  button.className = "gl-btn gl-btn--secondary gl-btn--sm";
  const output = el("div", "");

  bar.append(base, swap, target);
  root.append(bar, button, output);
  tile.setContent(root);

  let disposed = false;
  let token = 0;

  function message(text: string): void {
    output.replaceChildren(el("div", `${MUTED}padding-top:8px;`, text));
  }

  async function loadBranches(): Promise<void> {
    try {
      const branches = await repo.listBranches();
      const current = await repo.currentBranch();
      if (disposed) return;

      const fill = (select: HTMLSelectElement, fallback: string | undefined) => {
        const wanted = branches.includes(select.value) ? select.value : fallback;
        select.replaceChildren(...branches.map((name) => new Option(name, name)));
        if (wanted) select.value = wanted;
      };
      fill(base, current ?? branches[0]);
      fill(target, branches.find((name) => name !== base.value));
    } catch (err) {
      console.error("[Compare] branches:", err);
      message("Não foi possível listar as branches.");
    }
  }

  async function compare(): Promise<void> {
    const from = base.value;
    const to = target.value;
    if (!from || !to || from === to) {
      message("Escolha duas branches diferentes.");
      return;
    }

    const mine = ++token;
    button.disabled = true;
    output.replaceChildren(createLoading("Comparando..."));
    try {
      const result = await repo.compare(from, to);
      if (disposed || mine !== token) return;

      // O diff do grafo pede fileVersions; aqui os lados são as duas branches.
      const source = {
        fileVersions: (_oid: string, path: string) =>
          repo.compareVersions(result.baseOid, result.targetOid, path),
      } as unknown as Parameters<typeof renderFile>[0];

      output.replaceChildren();
      const chips = el("div", "display:flex;flex-wrap:wrap;gap:6px;padding-top:8px;");
      const sides = [
        { name: from, commits: result.behind, color: "#4a9eff" },
        { name: to, commits: result.ahead, color: "#3ccb7f" },
      ].filter((side) => side.commits.length > 0);
      for (const side of sides) {
        chips.appendChild(
          el(
            "span",
            `border:1px solid ${side.color};color:${side.color};border-radius:10px;padding:1px 8px;font-size:12px;`,
            `↑${side.commits.length} ${side.name}`,
          ),
        );
      }
      output.appendChild(chips);

      if (sides.length === 0 && result.files.length === 0) {
        message("As duas branches são iguais.");
        return;
      }
      for (const side of sides) {
        output.appendChild(commitList(`Só em ${side.name}`, side.commits));
      }

      const files = section("Arquivos", result.files.length, true);
      for (const file of result.files.slice(0, FILES_SHOWN)) {
        files.appendChild(renderFile(source, result.targetOid, file));
      }
      if (result.files.length > FILES_SHOWN) {
        files.appendChild(el("div", MUTED, `Mostrando os primeiros ${FILES_SHOWN}.`));
      }
      output.appendChild(files);
    } catch (err) {
      console.error("[Compare] failed:", err);
      if (!disposed) message("Não foi possível comparar.");
    } finally {
      button.disabled = false;
    }
  }

  // Um resultado antigo não pode ficar sob outra seleção.
  const reset = () => {
    token++;
    output.replaceChildren();
  };
  base.addEventListener("change", reset);
  target.addEventListener("change", reset);
  swap.addEventListener("click", () => {
    [base.value, target.value] = [target.value, base.value];
    reset();
  });
  button.addEventListener("click", () => void compare());

  // Relê as branches ao abrir a tile.
  const header = tile.element.firstElementChild;
  const onOpen = () => void loadBranches();
  header?.addEventListener("click", onOpen);
  void loadBranches();

  return {
    unsubscribe: () => {
      disposed = true;
      header?.removeEventListener("click", onOpen);
    },
  };
}
