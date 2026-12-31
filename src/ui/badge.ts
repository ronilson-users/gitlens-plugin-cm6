// ui/badge.ts
//
// Badge do commit graph. Cria elementos em vez de montar HTML: nomes de
// branch e tag vêm do repositório e não podem virar marcação.

import { getIcon, type IconName } from "./icons";

export interface BadgeOptions {
  label: string;
  /** Cor da linha do grafo, em #rrggbb. */
  color: string;
  icon?: IconName;
  /** Preenchido: branch atual e HEAD solto. */
  filled?: boolean;
  dashed?: boolean;
}

export function createBadge({ label, color, icon, filled, dashed }: BadgeOptions): HTMLElement {
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.title = label;
  badge.style.borderColor = color;
  // Sem color-mix: o alfa vai no próprio hex (webview antigo).
  badge.style.backgroundColor = filled ? color : `${color}22`;
  if (filled) badge.style.color = "#fff";
  if (dashed) badge.style.borderStyle = "dashed";

  const svg = icon && getIcon(icon);
  if (svg) {
    const mark = document.createElement("span");
    mark.className = "badge__icon";
    mark.setAttribute("aria-hidden", "true");
    if (!filled) mark.style.color = color;
    // Só os SVGs fixos de icons.ts entram como HTML.
    mark.innerHTML = svg;
    badge.appendChild(mark);
  }

  const text = document.createElement("span");
  text.className = "badge__label";
  text.textContent = label;
  badge.appendChild(text);
  return badge;
}
