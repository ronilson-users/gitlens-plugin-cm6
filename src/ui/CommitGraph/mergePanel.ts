// ui/CommitGraph/mergePanel.ts
//
// "Merge in progress" box on top of the Commits Graph.

import type { GitRepo } from "../../core/git/gitRepo";
import pathUtil from "../../Fs/path";
import { askConfirm } from "../confirmDialog";
import { notifyError, notifyInfo, notifyWarning } from "../notify";
import { blockedByUnsaved } from "../unsavedGuard";

type MergeSource = Partial<
  Pick<GitRepo, "dir" | "mergeState" | "markResolved" | "continueMerge" | "skipRebase" | "abortMerge" | "getAuthor">
>;

function openInEditor(dir: string, filepath: string): void {
  try {
    const uri = pathUtil.pathToUri(`${dir}/${filepath}`);
    // Uma aba já aberta pode estar com o conteúdo de antes do merge: reabre.
    const existing = editorManager.getFile(uri, "uri");
    if (existing?.isUnsaved) {
      editorManager.switchFile(existing.id);
    } else {
      existing?.remove(true);
      acode.newEditorFile(filepath.split("/").pop()!, { uri, render: true });
    }
    // Fecha a página do grafo para o editor aparecer.
    (acode.require("actionStack") as { pop(): void }).pop();
  } catch (err) {
    console.error("[mergePanel] open failed:", err);
    notifyError("Could not open the file.");
  }
}

function button(label: string, onClick: () => Promise<void>): HTMLButtonElement {
  const node = document.createElement("button");
  node.className = "gl-btn"; node.style.cssText = "width:auto;flex:none;padding:6px 12px;background:transparent;color:inherit;border:1px solid rgba(128,128,128,0.4);border-radius:6px;";
  node.textContent = label;
  node.addEventListener("click", async () => {
    node.disabled = true;
    try {
      await onClick();
    } catch (err) {
      console.error(`[mergePanel] ${label} failed:`, err);
      notifyError((err as Error).message);
    } finally {
      node.disabled = false;
    }
  });
  return node;
}

export async function showMergePanel(
  repo: MergeSource,
  box: HTMLElement,
  reload: () => void,
): Promise<void> {
  if (!repo.mergeState || !repo.dir) return;
  let state: { conflicts: string[]; cherryPick?: boolean; rebase?: boolean } | null;
  try {
    state = await repo.mergeState();
  } catch (err) {
    console.error("[mergePanel] state failed:", err);
    return;
  }
  if (!state) return;
  const dir = repo.dir;
  const op = state.rebase ? "Rebase" : state.cherryPick ? "Cherry-pick" : "Merge";

  const panel = document.createElement("div");
  panel.style.cssText = "margin:8px 12px;padding:8px;border:1px solid #f0a030;border-radius:6px;";
  const title = document.createElement("div");
  title.style.cssText = "font-weight:bold;margin-bottom:6px;";
  title.textContent = state.conflicts.length
    ? `${op} in progress: ${state.conflicts.length} conflict(s)`
    : `${op} in progress: all conflicts resolved`;
  panel.appendChild(title);

  for (const filepath of state.conflicts) {
    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;align-items:center;margin-bottom:6px;";
    const name = button(filepath, async () => openInEditor(dir, filepath));
    name.style.cssText += "flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;text-align:left;";
    row.append(
      name,
      button("Mark as resolved", async () => {
        if (blockedByUnsaved(dir)) return;
        await repo.markResolved!(filepath);
        reload();
      }),
    );
    panel.appendChild(row);
  }

  const actions = document.createElement("div");
  actions.style.cssText = "display:flex;gap:8px;";
  if (!state.conflicts.length) {
    actions.appendChild(
      button(`Continue ${op.toLowerCase()}`, async () => {
        if (blockedByUnsaved(dir)) return;
        const author = await repo.getAuthor!();
        if (!author) return void notifyWarning("Configure the author before continuing.");
        const result = await repo.continueMerge!(author);
        if (result === "conflicts") notifyWarning("The next commit has conflicts.");
        else notifyInfo(`${op} completed.`);
        reload();
      }),
    );
  }
  if (state.rebase) {
    actions.appendChild(
      button("Skip commit", async () => {
        const question = "Skip this commit? Its changes will not be applied.";
        if (!(await askConfirm("Skip commit", question))) return;
        const author = await repo.getAuthor!();
        if (!author) return void notifyWarning("Configure the author before skipping.");
        await repo.skipRebase!(author);
        reload();
      }),
    );
  }
  actions.appendChild(
    button(`Abort ${op.toLowerCase()}`, async () => {
      const question = `Abort the ${op.toLowerCase()}? Conflict resolutions will be lost.`;
      if (!(await askConfirm(`Abort ${op.toLowerCase()}`, question))) return;
      await repo.abortMerge!();
      notifyInfo(`${op} aborted.`);
      reload();
    }),
  );
  panel.appendChild(actions);
  box.replaceChildren(panel);
}
