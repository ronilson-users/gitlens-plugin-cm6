// ui/Tile.ts - Versão com identidade visual aprimorada

import {
  ICON_CHEVRON_CLOSED,
  ICON_CHEVRON_OPEN
} from "./icons";
import { openFileMenu, type FileMenuItem } from "./fileMenu";

export interface TileOptions {
  title: string;
  defaultOpen?: boolean;
  onToggle?: (isOpen: boolean) => void;
  icon?: string;
  accentColor?: string;
  /** Determina se a tile tem visual destacado quando aberta */
  highlightOpen?: boolean;
  /** Adiciona um badge no header (ex: contador de mudanças) */
  badge?: string;
}

export class Tile {
  readonly element: HTMLElement;

  private headerEl: HTMLButtonElement;
  private chevronEl: HTMLSpanElement;
  private iconEl: HTMLSpanElement;
  private titleEl: HTMLSpanElement;
  private badgeEl: HTMLSpanElement | null = null;
  private bodyEl: HTMLDivElement;
  private isOpen: boolean;
  private onToggle?: (isOpen: boolean) => void;
  private highlightOpen: boolean;
  private menuEl: HTMLButtonElement | null = null;

  constructor(options: TileOptions) {
    this.isOpen = options.defaultOpen ?? true;
    this.onToggle = options.onToggle;
    this.highlightOpen = options.highlightOpen ?? true;

    this.element = document.createElement("div");
    this.element.className = "gl-tile";
    this.element.classList.toggle("gl-tile--open", this.isOpen);

    this.headerEl = document.createElement("button");
    this.headerEl.type = "button";
    this.headerEl.className = "gl-tile__header";
    this.headerEl.setAttribute("aria-expanded", String(this.isOpen));
    // eslint-disable-next-line max-len
    this.headerEl.setAttribute("aria-controls", `gl-tile-body-${Math.random().toString(36).slice(2, 9)}`);

    this.chevronEl = document.createElement("span");
    this.chevronEl.className = "gl-tile__chevron";
    this.chevronEl.innerHTML = this.isOpen ? ICON_CHEVRON_OPEN : ICON_CHEVRON_CLOSED;

    this.iconEl = document.createElement("span");
    this.iconEl.className = "gl-tile__icon";
    if (options.icon) {
      this.iconEl.innerHTML = options.icon;
    } else {
      this.iconEl.style.display = "none";
    }
    if (options.accentColor) {
      this.iconEl.style.color = options.accentColor;
    }

    this.titleEl = document.createElement("span");
    this.titleEl.className = "gl-tile__title";
    this.titleEl.textContent = options.title;

    this.headerEl.append(this.chevronEl, this.iconEl, this.titleEl);

    if (options.badge) {
      this.setBadge(options.badge);
    }

    this.headerEl.addEventListener("click", () => this.toggle());

    this.bodyEl = document.createElement("div");
    this.bodyEl.className = "gl-tile__body";
    this.bodyEl.id = this.headerEl.getAttribute("aria-controls") ?? "";
    this.bodyEl.style.display = this.isOpen ? "" : "none";

    this.element.append(this.headerEl, this.bodyEl);
  }

  setIcon(icon: string | undefined): void {
    if (icon) {
      this.iconEl.innerHTML = icon;
      this.iconEl.style.display = "";
    } else {
      this.iconEl.innerHTML = "";
      this.iconEl.style.display = "none";
    }
  }

  setAccentColor(color: string | undefined): void {
    this.iconEl.style.color = color ?? "";
  }

  setBadge(badge: string | null, variant: "default" | "red" = "default"): void {
    if (badge) {
      if (!this.badgeEl) {
        this.badgeEl = document.createElement("span");
        this.badgeEl.className = "gl-tile__badge";
        this.headerEl.appendChild(this.badgeEl);
      }
      this.badgeEl.textContent = badge;
      this.badgeEl.classList.toggle("gl-tile__badge--red", variant === "red");
    } else {
      this.badgeEl?.remove();
      this.badgeEl = null;
    }
  }

  /**
   * ⋮ no cabeçalho, ao lado do número; null remove. É irmão do header (que já
   * é um botão), então tocar nele não abre nem fecha a tile.
   */
  setMenu(items: (() => FileMenuItem[]) | null): void {
    this.menuEl?.remove();
    this.menuEl = null;
    this.headerEl.style.paddingRight = items ? "36px" : "";
    if (!items) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "⋮";
    btn.title = "More actions";
    btn.setAttribute("aria-label", "More actions");
    btn.style.cssText =
      "position:absolute;top:0;right:0;width:36px;height:36px;padding:0;border:none;" +
      "background:transparent;color:var(--text-primary);font-size:18px;";
    btn.addEventListener("click", () => openFileMenu(btn, items()));
    this.element.style.position = "relative";
    this.element.appendChild(btn);
    this.menuEl = btn;
  }

  toggle(open: boolean = !this.isOpen): void {
    this.isOpen = open;
    this.render();
    this.onToggle?.(this.isOpen);
  }

  setTitle(title: string): void {
    this.titleEl.textContent = title;
  }

  setContent(content: HTMLElement | HTMLElement[] | string): void {
    this.bodyEl.innerHTML = "";
    if (typeof content === "string") {
      this.bodyEl.textContent = content;
      return;
    }
    const elements = Array.isArray(content) ? content : [content];
    for (const el of elements) this.bodyEl.appendChild(el);
  }

  private render(): void {
    this.element.classList.toggle("gl-tile--open", this.isOpen);
    this.headerEl.setAttribute("aria-expanded", String(this.isOpen));
    this.bodyEl.style.display = this.isOpen ? "" : "none";
    this.chevronEl.innerHTML = this.isOpen ? ICON_CHEVRON_OPEN : ICON_CHEVRON_CLOSED;
  }
}