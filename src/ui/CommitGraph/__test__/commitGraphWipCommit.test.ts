// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { createCommitGraphView, type GraphSource } from "../commitGraphView";

const row = (filepath: string) => ({
  filepath,
  head: 1,
  workdir: 2,
  stage: 1,
  staged: false,
  unstaged: true,
  isIgnored: false,
  key: "1-2-1",
});

describe("commit de vários arquivos pela linha de WIP", () => {
  it("Select all faz stage de todos e libera o Commit", async () => {
    let files = [row("a.ts"), row("b.ts")];
    const add = vi.fn(async (path: string) => {
      files = files.map((f) => (f.filepath === path ? { ...f, staged: true, unstaged: false } : f));
    });
    const repo = {
      listBranches: async () => ["main"],
      log: async () => [
        { oid: "um", parent: [], message: "um", author: { name: "dev", email: "dev@x", timestamp: 1 } },
      ],
      changedFiles: async () => [],
      fileVersions: async () => ({ before: null, after: null }),
      status: async () => files,
      getAuthor: async () => ({ name: "dev", email: "dev@x" }),
      add,
    } as unknown as GraphSource;
    const container = document.createElement("div");
    // Fora da página, o clique na caixa não dispara "change".
    document.body.appendChild(container);
    await createCommitGraphView(container).load(repo);

    const button = (label: RegExp) =>
      [...container.querySelectorAll("button")].find((b) => label.test(b.textContent ?? ""));
    await vi.waitFor(() => expect(button(/^Commit/)).toBeDefined());
    expect(button(/^Commit/)!.disabled).toBe(true);

    container.querySelector<HTMLInputElement>('[aria-label="Select all"]')!.click();

    await vi.waitFor(() => expect(button(/^Commit/)!.textContent).toBe("Commit (2)"));
    // A tela muda na hora; a gravação segue em fila.
    await vi.waitFor(() => expect(add.mock.calls.map((c) => c[0])).toEqual(["a.ts", "b.ts"]));
    expect(button(/^Commit/)!.disabled).toBe(false);
  });
});
