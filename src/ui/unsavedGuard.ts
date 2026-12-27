// ui/unsavedGuard.ts
//
// O checkout só enxerga o que está no disco: uma aba com edição não salva
// passaria despercebida e, salva depois, gravaria por cima da outra branch.

import pathUtil from "../Fs/path";
import { notifyWarning } from "./notify";

const NAMES_SHOWN = 3;

/** Caminhos, relativos a `dir`, das abas com edição não salva. */
export function unsavedFiles(dir: string): string[] {
  if (typeof editorManager === "undefined") return [];
  const root = dir.endsWith("/") ? dir : `${dir}/`;
  const found: string[] = [];
  for (const file of editorManager.files ?? []) {
    if (!file.isUnsaved || !file.uri) continue;
    try {
      const path = pathUtil.uriToPath(file.uri);
      if (path.startsWith(root)) found.push(path.slice(root.length));
    } catch {
      // uri sem caminho conhecido: não é deste repositório.
    }
  }
  return found;
}

/** true (e avisa quais) quando há abas não salvas: não troque de branch. */
export function blockedByUnsaved(dir: string): boolean {
  const files = unsavedFiles(dir);
  if (!files.length) return false;
  const extra = files.length - NAMES_SHOWN;
  const names = files.slice(0, NAMES_SHOWN).join(", ") + (extra > 0 ? ` and ${extra} more` : "");
  notifyWarning(`Save before switching: ${names}`);
  return true;
}
