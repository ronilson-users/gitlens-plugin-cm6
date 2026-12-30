// // ui/RepositoriesTile.ts
// //
// // Pastas abertas no Acode; tocar em uma a torna o repositório ativo.

// import { Tile } from "./Tile";
// import { getActiveFolder, setActiveFolder } from "../core/watchers/activeFolder";
// import { watchFolders } from "./folderEvents";
// import { notifyWarning } from "./notify";
// import { isBusy } from "../core/git/busy";

// export function mountRepositoriesTile(tile: Tile): { unsubscribe: () => void } {
//   const root = document.createElement("div");
//   tile.setContent(root);

//   function render(): void {
//     const folders = window.addedFolder ?? [];
//     const active = getActiveFolder()?.url;
//     tile.setBadge(folders.length > 1 ? String(folders.length) : null);

//     root.replaceChildren(
//       ...folders.map((folder) => {
//         const selected = folder.url === active;
//         const row = document.createElement("button");
//         row.type = "button";
//         row.setAttribute("aria-pressed", String(selected));
//         row.style.cssText =
//           "display:flex;gap:8px;width:100%;padding:10px 12px;border:none;text-align:left;" +
//           "background:transparent;color:var(--text-primary);" +
//           (selected ? "font-weight:600;" : "opacity:0.7;");
//         const mark = document.createElement("span");
//         mark.textContent = selected ? "●" : "○";
//         mark.style.color = selected ? "#3ccb7f" : "";
//         const name = document.createElement("span");
//         name.textContent = folder.title || folder.url;
//         row.append(mark, name);
//         row.addEventListener("click", () => {
//           if (selected) return;
//           if (isBusy()) {
//             notifyWarning("Espere a operação terminar para trocar de projeto.");
//             return;
//           }
//           setActiveFolder(folder.url);
//           render();
//         });
//         return row;
//       }),
//     );
//     if (folders.length === 0) root.textContent = "Nenhuma pasta aberta.";
//   }

//   render();
//   return { unsubscribe: watchFolders(render) };
// }


// ui/RepositoriesTile.ts
//
// Folders opened in Acode; tap one to make it the active repository.

import { Tile } from "./Tile";
import { getActiveFolder, setActiveFolder } from "../core/watchers/activeFolder";
import { watchFolders } from "./folderEvents";
import { notifyWarning } from "./notify";
import { isBusy } from "../core/git/busy";
import { ICON_REPO, ICON_CHECK, ICON_BRANCH, ICON_FOLDER } from "./icons";

function iconSpan(svg: string, className: string): HTMLElement {
  const span = document.createElement("span");
  span.className = className;
  span.innerHTML = svg;
  return span;
}

export function mountRepositoriesTile(tile: Tile): { unsubscribe: () => void } {
  const root = document.createElement("div");
  root.className = "gl-repos";
  tile.setContent(root);

  function render(): void {
    const folders = window.addedFolder ?? [];
    const active = getActiveFolder()?.url;
    tile.setBadge(folders.length > 1 ? String(folders.length) : null);

    const header = document.createElement("div");
    header.className = "gl-repos__header";

    const chevron = iconSpan(ICON_FOLDER, "gl-repos__icon gl-repos__icon--header");
    const title = document.createElement("span");
    title.className = "gl-repos__title";
    title.textContent = `REPOSITORIES (${folders.length})`;

    header.append(chevron, title);

    const list = document.createElement("ul");
    list.className = "gl-repos__list";

    for (const folder of folders) {
      const selected = folder.url === active;
      const li = document.createElement("li");
      li.className = "gl-repos__item";
      if (selected) li.dataset.active = "true";

      const row = document.createElement("button");
      row.type = "button";
      row.className = "gl-repos__row";
      row.setAttribute("aria-pressed", String(selected));

      const icon = iconSpan(
        selected ? ICON_CHECK : ICON_BRANCH,
        "gl-repos__icon",
      );
      const name = document.createElement("span");
      name.className = "gl-repos__name";
      name.textContent = folder.title || folder.url;

      row.append(icon, name);

      row.addEventListener("click", () => {
        if (selected) return;
        if (isBusy()) {
          notifyWarning("Wait for the current operation to finish before switching projects.");
          return;
        }
        setActiveFolder(folder.url);
        render();
      });

      li.append(row);
      list.append(li);
    }

    root.replaceChildren(header, list);

    if (folders.length === 0) {
      const empty = document.createElement("div");
      empty.className = "gl-repos__hint";
      empty.textContent = "No folder open.";
      root.append(empty);
    }
  }

  render();
  return { unsubscribe: watchFolders(render) };
}