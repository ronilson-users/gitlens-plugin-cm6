// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { createCommitGraphView, type GraphSource } from "../commitGraphView";

const bytes = (text: string) => new TextEncoder().encode(text);

const VERSIONS: Record<string, { before: Uint8Array | null; after: Uint8Array | null }> = {
  "mod.ts": { before: bytes("a\nb\n"), after: bytes("a\nc\nd\n") },
  "novo.ts": { before: null, after: bytes("x\ny\n") },
  "apagado.ts": { before: bytes("z\n"), after: null },
  "foto.png": { before: null, after: new Uint8Array([1, 0, 2]) },
};

describe("linhas adicionadas e removidas nos detalhes do commit", () => {
  it("mostra por arquivo e no total, sem número para binário", async () => {
    const repo: GraphSource = {
      listBranches: async () => ["main"],
      log: async () => [
        { oid: "um", parent: [], message: "um", author: { name: "dev", email: "dev@x", timestamp: 1 } },
      ],
      changedFiles: async () =>
        Object.keys(VERSIONS).map((path) => ({ path, status: "modified" as const })),
      fileVersions: async (_oid, path) => VERSIONS[path],
    };
    const container = document.createElement("div");
    await createCommitGraphView(container).load(repo);
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    container.querySelector("svg")!.parentElement!.click();

    // Linha do arquivo (ou título) que contém o texto.
    const row = (text: string) =>
      [...container.querySelectorAll("div")]
        .filter((d) => d.textContent?.startsWith(text))
        .pop()?.textContent;

    await vi.waitFor(() => expect(row("4 file(s) changed")).toContain("+4 −2"));
    expect(row("Mmod.ts")).toBe("Mmod.ts+2 −1");
    expect(row("Mnovo.ts")).toBe("Mnovo.ts+2 −0");
    expect(row("Mapagado.ts")).toBe("Mapagado.ts+0 −1");
    expect(row("Mfoto.png")).toBe("Mfoto.png");
  });

  it("na WIP, só conta depois de abrir a lista", async () => {
    const workingVersions = vi.fn(async (path: string) => VERSIONS[path]);
    const repo = {
      listBranches: async () => ["main"],
      log: async () => [
        { oid: "um", parent: [], message: "um", author: { name: "dev", email: "dev@x", timestamp: 1 } },
      ],
      changedFiles: async () => [],
      fileVersions: async () => ({ before: null, after: null }),
      status: async () =>
        ["mod.ts", "novo.ts"].map((filepath) => ({
          filepath,
          head: 1,
          workdir: 2,
          stage: 1,
          staged: false,
          unstaged: true,
          isIgnored: false,
          key: "1-2-1",
        })),
      workingVersions,
    } as unknown as GraphSource;
    const container = document.createElement("div");
    await createCommitGraphView(container).load(repo);

    const header = () =>
      [...container.querySelectorAll<HTMLElement>('[role="button"]')].find((d) =>
        d.textContent?.startsWith("Working changes"),
      )!;
    await vi.waitFor(() => expect(header()).toBeDefined());
    expect(workingVersions).not.toHaveBeenCalled();

    header().click();
    await vi.waitFor(() => expect(header().textContent).toContain("+4 −1"));
  });
});
