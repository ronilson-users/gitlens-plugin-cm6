// core/diffmarks/openIntent.ts
//
// Recado do Changes para o editor: "estou abrindo este arquivo vindo da seção
// X". As marcas de mudança leem o recado quando o arquivo vira o ativo e:
//   - usam a base certa (Changes → index; Staged → HEAD);
//   - pulam para a primeira mudança.
// Fica num módulo à parte para o ChangesTile não depender do editor.

export type DiffBase = "index" | "head";

interface Intent {
  base: DiffBase;
  at: number;
}

const TTL_MS = 15_000; // se o arquivo demorar demais para abrir, o recado expira
const intents = new Map<string, Intent>();

export function setOpenIntent(filepath: string, base: DiffBase): void {
  intents.set(filepath, { base, at: Date.now() });
// eslint-disable-next-line semi
}

/** Consome o recado (só vale uma vez). */
export function takeOpenIntent(filepath: string, now: number = Date.now()): DiffBase | null {
  const it = intents.get(filepath);
  if (!it) return null;
  intents.delete(filepath);
  return now - it.at <= TTL_MS ? it.base : null;
}

export function clearOpenIntents(): void {
  intents.clear();
// eslint-disable-next-line semi
}
