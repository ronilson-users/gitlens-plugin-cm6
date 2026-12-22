// ui/StatusBar.ts
//
// Barra fixa no rodapé da sidebar: mensagem do estado do repo ou, com o
// repo pronto, a branch atual e a sincronização com o upstream.
// Ver docs/plano-statusbar.md. O Sidebar só monta; a UI é construída aqui.

import type { SyncState } from "../core/git/syncState";
import { ICON_BRANCH } from "./icons";

export type StatusVariant = "info" | "warning" | "error" | "success" | "accent";

export interface StatusBarHandle {
  element: HTMLElement;
  setStatus: (message: string, variant?: StatusVariant) => void;
  showSync: (state: SyncState) => void;
}

const VARIANT_COLORS: Record<StatusVariant, string> = {
  info: "var(--primary-text-color, #ccc)",
  warning: "var(--git-modified, #e2b93d)",
  error: "var(--error-text-color, #f44)",
  success: "var(--git-added, #3c3)",
  accent: "#fafafa",
};

const ICON_PUBLISH =
  '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a5 5 0 0 1-1-9.9A6 6 0 0 1 17.7 9 4.5 4.5 0 0 1 17 18"/><path d="M12 20v-8m-3 3 3-3 3 3"/></svg>';

function item(label: string, icon?: string, title?: string): HTMLElement {
  const el = document.createElement("span");
  el.className = "gl-statusbar__item";
  if (icon) {
    const iconEl = document.createElement("span");
    iconEl.className = "gl-statusbar__icon";
    iconEl.innerHTML = icon;
    el.appendChild(iconEl);
  }
  if (label) el.appendChild(document.createTextNode(label));
  if (title) {
    el.title = title;
    el.setAttribute("aria-label", title);
  }
  return el;
}

function syncItem(sync: SyncState["sync"]): HTMLElement | null {
  if (!sync || sync.kind === "none") return null;
  if (sync.kind === "publish") {
    return item("", ICON_PUBLISH, "Branch não publicada");
  }
  if (sync.kind === "unknown") {
    return item("↕", undefined, "Não foi possível comparar com o upstream");
  }
  const parts: string[] = [];
  if (sync.ahead) parts.push(`↑${sync.ahead}`);
  if (sync.behind) parts.push(`↓${sync.behind}`);
  return parts.length ? item(parts.join(" ")) : null;
}

export function mountStatusBar(): StatusBarHandle {
  const bar = document.createElement("div");
  bar.className = "gl-statusbar";
  bar.setAttribute("role", "status");
  bar.setAttribute("aria-live", "polite");

  const text = document.createElement("span");
  text.className = "gl-statusbar__text";
  bar.appendChild(text);

  function setStatus(message: string, variant: StatusVariant = "info"): void {
    text.textContent = message;
    text.style.color = VARIANT_COLORS[variant] ?? VARIANT_COLORS.info;
  }

  function showSync(state: SyncState): void {
    text.style.color = VARIANT_COLORS.info;
    text.replaceChildren(item(state.label, ICON_BRANCH));
    const sync = syncItem(state.sync);
    if (sync) text.appendChild(sync);
  }

  return { element: bar, setStatus, showSync };
}
