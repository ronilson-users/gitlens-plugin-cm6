// utils/paletteCommand.ts

type PaletteFn = (
  getList: () => string[] | string[][] | Promise<string[] | string[][]>,
  onSelect: (value: string) => void,
  placeholder?: string,
  onRemove?: () => void,
) => void;

interface Commands {
  addCommand(descriptor: {
    name: string;
    description?: string;
    bindKey?: string | { win?: string; linux?: string; mac?: string };
    exec: (view?: unknown, args?: unknown) => boolean | void;
  }): void;
  removeCommand(name: string): void;
}

export interface PaletteCommandOptions {
  name: string;
  description: string;
  bindKey?: string | { win?: string; linux?: string; mac?: string };
  placeholder?: string;
  /** Pode ser sync ou async */
  getItems: () => string[] | Promise<string[]>;
  onSelect: (value: string) => void | Promise<void>;
}

/**
 * Registra um comando do Acode que abre a palette nativa.
 * Retorna função de limpeza para usar no destroy().
 */
export function registerPaletteCommand(opts: PaletteCommandOptions): () => void {
  const commands = acode.require("commands") as Commands;
  const palette = acode.require("palette") as PaletteFn;

  const exec = () => {
    void (async () => {
      let items: string[];
      try {
        items = await Promise.resolve(opts.getItems());
      } catch (err) {
        console.error(`[${opts.name}] falha ao carregar itens:`, err);
        window.toast?.("Erro ao carregar lista", 2500);
        return;
      }

      if (items.length === 0) {
        window.toast?.(opts.placeholder ?? "Nenhum item encontrado", 2500);
        return;
      }

      palette(
        () => items,
        (value) => {
          void opts.onSelect(value);
        },
        opts.placeholder ?? "Selecione...",
      );
    })();

    return true;
  };

  commands.addCommand({
    name: opts.name,
    description: opts.description,
    bindKey: opts.bindKey,
    exec,
  });

  return () => {
    commands.removeCommand(opts.name);
  };
}