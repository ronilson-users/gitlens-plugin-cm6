// ui/StatusBar.ts
//
// Barra fixa no rodapé da 
//— uma linha de status curta, com cor
// por variante, refletindo o estado atual do repo ("Verificando
// repositório...", "Sem pasta aberta", etc.). Extraída de dentro do
// Sidebar.ts: o Sidebar deve ser só uma bandeja que monta e organiza
// tiles, não dono de lógica de construção de UI própria — a mesma regra
// que já vale pra cada tile (Branch, Changes, Tags...) vale aqui.

export type StatusVariant = "info" | "warning" | "error" | "success" | "accent";

export interface StatusBarHandle {
  element: HTMLElement;
  setStatus: (message: string, variant?: StatusVariant) => void;
}

const VARIANT_COLORS: Record<StatusVariant, string> = {
  info: "var(--primary-text-color, #ccc)",
  warning: "var(--git-modified, #e2b93d)",
  error: "var(--error-text-color, #f44)",
  success: "var(--git-added, #3c3)",
  accent: "#fafafa",
};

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

  return { element: bar, setStatus };
}