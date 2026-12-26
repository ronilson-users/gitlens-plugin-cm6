// core/watchers/activeFolder.ts
//
// Qual pasta aberta o plugin usa quando há mais de uma. A troca é só manual.

const KEY = "gitlens.activeFolder";
export const ACTIVE_FOLDER_EVENT = "gitlens:active-folder";

/** A pasta escolhida; se ela foi fechada, a primeira aberta. */
export function getActiveFolder() {
  const folders = window.addedFolder ?? [];
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {
    // Sem storage: usa a primeira.
  }
  return folders.find((folder) => folder.url === saved) ?? folders[0];
}

export function setActiveFolder(url: string): void {
  try {
    localStorage.setItem(KEY, url);
  } catch (err) {
    console.warn("[GitLens] não foi possível guardar o projeto ativo:", err);
  }
  window.dispatchEvent(new Event(ACTIVE_FOLDER_EVENT));
}
