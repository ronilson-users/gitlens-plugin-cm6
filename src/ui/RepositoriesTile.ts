// ui/RepositoriesTile.ts
//
// Pastas abertas no Acode; tocar em uma a torna o repositório ativo.

import { Tile } from "./Tile";
import { getActiveFolder, setActiveFolder } from "../core/watchers/activeFolder";
import { watchFolders } from "./folderEvents";
import { notifyWarning } from "./notify";
import { isBusy } from "../core/git/busy";

export function mountRepositoriesTile(tile: Tile): { unsubscribe: () => void } {
  const root = document.createElement("div");
  tile.setContent(root);

  function render(): void {
    const folders = window.addedFolder ?? [];
    const active = getActiveFolder()?.url;
    tile.setBadge(folders.length > 1 ? String(folders.length) : null);

    root.replaceChildren(
      ...folders.map((folder) => {
        const selected = folder.url === active;
        const row = document.createElement("button");
        row.type = "button";
        row.setAttribute("aria-pressed", String(selected));
        row.style.cssText =
          "display:flex;gap:8px;width:100%;padding:10px 12px;border:none;text-align:left;" +
          "background:transparent;color:var(--text-primary);" +
          (selected ? "font-weight:600;" : "opacity:0.7;");
        const mark = document.createElement("span");
        mark.textContent = selected ? "●" : "○";
        mark.style.color = selected ? "#3ccb7f" : "";
        const name = document.createElement("span");
        name.textContent = folder.title || folder.url;
        row.append(mark, name);
        row.addEventListener("click", () => {
          if (selected) return;
          if (isBusy()) {
            notifyWarning("Espere a operação terminar para trocar de projeto.");
            return;
          }
          setActiveFolder(folder.url);
          render();
        });
        return row;
      }),
    );
    if (folders.length === 0) root.textContent = "Nenhuma pasta aberta.";
  }

  render();
  return { unsubscribe: watchFolders(render) };
}
