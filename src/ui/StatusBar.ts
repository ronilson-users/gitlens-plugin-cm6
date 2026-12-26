// ui/StatusBar.ts
//
// Barra fixa no rodapé da sidebar: mensagem do estado do repo ou, com o
// repo pronto, a branch atual e a sincronização com o upstream.
// Ver docs/plano-statusbar.md. O Sidebar só monta; a UI é construída aqui.

import type { SyncState } from "../core/git/syncState";
import { ICON_BRANCH } from "./icons";
import { notifyError } from "./notify";
import { setPushStatus, watchPushStatus, type PushStatus } from "../core/git/pushStatus";

export type StatusVariant = "info" | "warning" | "error" | "success" | "accent";

export interface StatusBarHandle {
  element: HTMLElement;
  setStatus: (message: string, variant?: StatusVariant) => void;
  showSync: (state: SyncState) => void;
  setDirty: (dirty: boolean) => void;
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

  // Andamento do push: ocupa o lugar do texto enquanto houver o que mostrar.
  const push = document.createElement("span");
  push.className = "gl-statusbar__text";
  push.style.display = "none";
  bar.appendChild(push);

  let failure: string | null = null;
  let hideTimer: ReturnType<typeof setTimeout> | undefined;

  function showPush(status: PushStatus): void {
    clearTimeout(hideTimer);
    failure = status.state === "error" ? status.message : null;
    const idle = status.state === "idle";
    text.style.display = idle ? "" : "none";
    push.style.display = idle ? "none" : "";
    bar.style.background = status.state === "error" ? "#c62828" : "";
    push.style.color = "#fff";
    push.replaceChildren();
    if (status.state === "sending") {
      const arrow = item("↑");
      arrow.style.display = "inline-block";
      arrow.animate?.(
        [
          { transform: "translateY(4px)", opacity: 0.3 },
          { transform: "translateY(-4px)", opacity: 1 },
        ],
        { duration: 700, iterations: Infinity },
      );
      const percent = status.percent === undefined ? "" : ` ${status.percent}%`;
      push.append(arrow, item(`Enviando…${percent}`));
    } else if (status.state === "done") {
      push.append(item("✓ Enviado"));
      hideTimer = setTimeout(() => setPushStatus({ state: "idle" }), 3000);
    } else if (status.state === "error") {
      push.append(item("✕ Falha no push — toque para ver"));
    }
  }

  // Registrado antes do onclick do Sidebar: o toque no erro não abre Changes.
  bar.addEventListener("click", (event) => {
    if (failure === null) return;
    event.stopImmediatePropagation();
    notifyError(failure);
    setPushStatus({ state: "idle" });
  });
  watchPushStatus(showPush);

  let sync: SyncState | null = null;
  let dirty = false;

  function renderSync(): void {
    if (!sync) return;
    text.style.color = VARIANT_COLORS.info;
    text.replaceChildren(item(`${sync.label}${dirty ? "*" : ""}`, ICON_BRANCH));
    const indicator = syncItem(sync.sync);
    if (indicator) text.appendChild(indicator);
  }

  function setStatus(message: string, variant: StatusVariant = "info"): void {
    // Mensagem de estado substitui a branch; o `*` não pode redesenhar por cima.
    sync = null;
    text.textContent = message;
    text.style.color = VARIANT_COLORS[variant] ?? VARIANT_COLORS.info;
  }

  function showSync(state: SyncState): void {
    sync = state;
    renderSync();
  }

  function setDirty(value: boolean): void {
    dirty = value;
    renderSync();
  }

  return { element: bar, setStatus, showSync, setDirty };
}
