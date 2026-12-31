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
  /** Ícone depois do nome: a branch também está no remoto. */
  trailingIcon?: IconName;
  /** Commits a enviar ou receber, como "↑2". */
  count?: string;
}

export function createBadge(options: BadgeOptions): HTMLElement {
  const { label, color, icon, filled, dashed, trailingIcon, count } = options;
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.title = label;
  badge.style.borderColor = color;
  // Sem color-mix: o alfa vai no próprio hex (webview antigo).
  badge.style.backgroundColor = filled ? color : `${color}22`;
  if (filled) badge.style.color = "#fff";
  if (dashed) badge.style.borderStyle = "dashed";

  const addIcon = (name?: IconName) => {
    const svg = name && getIcon(name);
    if (!svg) return;
    const mark = document.createElement("span");
    mark.className = "badge__icon";
    mark.setAttribute("aria-hidden", "true");
    if (!filled) mark.style.color = color;
    // Só os SVGs fixos de icons.ts entram como HTML.
    mark.innerHTML = svg;
    badge.appendChild(mark);
  };

  addIcon(icon);

  const text = document.createElement("span");
  text.className = "badge__label";
  text.textContent = label;
  badge.appendChild(text);

  addIcon(trailingIcon);
  if (count) {
    const extra = document.createElement("span");
    extra.className = "badge__count";
    extra.textContent = count;
    badge.appendChild(extra);
  }
  return badge;
}
