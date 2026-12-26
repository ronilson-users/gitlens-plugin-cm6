// ui/folderEvents.ts

const EVENTS = ["add-folder", "remove-folder", "update-folder"] as const;

/** Avisa quando as pastas abertas mudam. Devolve o cleanup. */
export function watchFolders(fn: () => void): () => void {
  for (const name of EVENTS) editorManager.on(name, fn);
  return () => {
    for (const name of EVENTS) editorManager.off(name, fn);
  };
}
