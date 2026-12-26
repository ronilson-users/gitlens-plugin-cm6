// ui/fileMenu.ts
//
// Menu de contexto reutilizável (contextmenu do Acode). Cada tile passa os
// próprios itens; aqui ficam só a posição e a regra de um menu por vez.

export interface FileMenuItem {
  label: string;
  run: () => void;
  /** SVG de ui/icons.ts, desenhado antes do texto. */
  icon?: string;
}

const WIDTH = 220;
const ITEM_HEIGHT = 48;

let current: { hide: () => void } | null = null;

export function closeFileMenu(): void {
  current?.hide();
  current = null;
}

export function openFileMenu(anchor: HTMLElement, items: FileMenuItem[]): void {
  closeFileMenu();
  const contextmenu = acode.require("contextmenu");
  const rect = anchor.getBoundingClientRect();
  const height = items.length * ITEM_HEIGHT;

  // Com unidade: número puro é ignorado no style e o menu vai para o canto.
  const px = (n: number) => `${Math.max(0, n)}px` as unknown as number;

  const menu = contextmenu("", {
    // Perto do botão, sem sair da tela.
    top: px(Math.min(rect.bottom, window.innerHeight - height)),
    left: px(Math.min(rect.left, window.innerWidth - WIDTH)),
    items: items.map((item, i) => [item.label, String(i)]),
    // A tipagem do Acode diz Event, mas o que chega é o texto da ação.
    onselect(action: unknown) {
      closeFileMenu();
      items[Number(action)]?.run();
    },
  });

  current = menu;
  menu.show();
  addIcons(menu as unknown as Partial<HTMLElement>, items);
}

// O contextmenu do Acode só conhece a fonte de ícones dele; os SVGs do
// plugin entram direto em cada linha do menu já montado.
function addIcons(menu: Partial<HTMLElement>, items: FileMenuItem[]): void {
  menu.querySelectorAll?.("li").forEach((row, i) => {
    const svg = items[i]?.icon;
    if (!svg) return;
    const icon = document.createElement("span");
    icon.style.cssText = "display:inline-flex;width:18px;height:18px;margin-right:12px;flex-shrink:0;";
    icon.innerHTML = svg;
    row.style.display = "flex";
    row.style.alignItems = "center";
    row.prepend(icon);
  });
}
