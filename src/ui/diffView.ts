// ui/diffView.ts
//
// Opens the diff (HEAD vs saved file) of Changes / Staged Files in an editor tab.
// The ".diff" extension lets Acode highlight it.

import { collapseContext, diffLines, type DiffLine } from "./CommitGraph/diff";

type Versions = { before: Uint8Array | null; after: Uint8Array | null };

const MAX_BYTES = 200_000;

/** Unified diff text, with 3 lines of context per hunk. */
export function toUnified(path: string, lines: DiffLine[]): string {
  const kept = new Set(collapseContext(lines));
  const out = [`--- a/${path}`, `+++ b/${path}`];
  let hunk: string[] = [];
  let oldLine = 1;
  let newLine = 1;
  let oldStart = 1;
  let newStart = 1;

  const flush = () => {
    if (!hunk.length) return;
    const a = oldLine - oldStart;
    const b = newLine - newStart;
    out.push(`@@ -${a ? oldStart : oldStart - 1},${a} +${b ? newStart : newStart - 1},${b} @@`, ...hunk);
    hunk = [];
  };

  for (const line of lines) {
    if (kept.has(line)) {
      if (!hunk.length) {
        oldStart = oldLine;
        newStart = newLine;
      }
      hunk.push(line.type + line.text);
    } else {
      flush();
    }
    if (line.type !== "+") oldLine++;
    if (line.type !== "-") newLine++;
  }
  flush();
  return out.join("\n") + "\n";
}

export async function openDiffTab(path: string, load: () => Promise<Versions>): Promise<void> {
  const toast = (text: string) => window.toast?.(text, 3000);
  try {
    const { before, after } = await load();
    const blobs = [before, after].filter((b): b is Uint8Array => b !== null);
    if (blobs.some((b) => b.length > MAX_BYTES)) return void toast("File too large to show diff.");
    if (blobs.some((b) => b.includes(0))) return void toast("Binary file.");

    const decode = (b: Uint8Array | null) => (b ? new TextDecoder().decode(b) : "");
    const lines = diffLines(decode(before), decode(after));
    if (!lines) return void toast("Change too large to show diff.");
    if (!lines.some((l) => l.type !== " ")) return void toast("No text changes.");

    // Reopen so the tab never shows an outdated diff.
    const id = `gl-diff:${path}`;
    editorManager.getFile(id, "id")?.remove(true);
    acode.newEditorFile(`${path.split("/").pop()}.diff`, {
      id,
      text: toUnified(path, lines),
      editable: false,
      isUnsaved: false,
      render: true,
    });
  } catch (err) {
    console.error("[diffView] failed:", err);
    toast("Could not load diff.");
  }
}
