// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { createCommitGraphView, type GraphSource } from "../commitGraphView";
import { openFileMenu, type FileMenuItem } from "../../fileMenu";

vi.mock("../../fileMenu", () => ({ openFileMenu: vi.fn() }));

const c = (oid: string, timestamp: number, ...parent: string[]) => ({
  oid,
  parent,
  message: `commit ${oid}`,
  author: { name: "dev", email: "dev@x", timestamp },
});

/** Abre o commit "velho", escolhe "New branch" no menu e responde `name`. */
async function newBranch({ name = "nova", dirty = false, exists = false } = {}) {
  const prompt = vi.fn(async () => name);
  vi.stubGlobal("acode", { require: () => prompt });
  const createBranch = vi.fn(async () => {
    if (exists) throw Object.assign(new Error("exists"), { code: "AlreadyExistsError" });
  });
  const checkoutBranch = vi.fn(async () => {});
  const repo: GraphSource = {
    listBranches: async () => ["main"],
    log: async () => [c("novo", 2, "velho"), c("velho", 1)],
    currentBranch: async () => "main",
    changedFiles: async () => [],
    fileVersions: async () => ({ before: null, after: null }),
    hasUncommittedChanges: async () => dirty,
    createBranch,
    checkoutBranch,
  };
  const container = document.createElement("div");
  await createCommitGraphView(container).load(repo);
  container.querySelectorAll("svg[data-graph]")[1].parentElement!.click();
  const more = container.querySelector<HTMLButtonElement>('[aria-label="More commit actions"]')!;
  more.click();
  await vi.waitFor(() => expect(openFileMenu).toHaveBeenCalled());
  const items: FileMenuItem[] = vi.mocked(openFileMenu).mock.calls[0][1];
  items.find((item) => item.label === "New branch")!.run();
  await vi.waitFor(() => expect(more.disabled).toBe(false));
  return { createBranch, checkoutBranch };
}

describe("new branch pelo Commits Graph", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.mocked(openFileMenu).mockClear();
  });

  it("cria no commit escolhido e troca para a branch", async () => {
    const { createBranch, checkoutBranch } = await newBranch();
    expect(createBranch).toHaveBeenCalledWith("nova", false, "velho");
    expect(checkoutBranch).toHaveBeenCalledWith("nova");
  });

  it("com mudanças locais, cria sem trocar", async () => {
    const { createBranch, checkoutBranch } = await newBranch({ dirty: true });
    expect(createBranch).toHaveBeenCalled();
    expect(checkoutBranch).not.toHaveBeenCalled();
  });

  it("nome repetido não troca de branch", async () => {
    const { checkoutBranch } = await newBranch({ exists: true });
    expect(checkoutBranch).not.toHaveBeenCalled();
  });

  it("sem nome não cria nada", async () => {
    const { createBranch } = await newBranch({ name: "" });
    expect(createBranch).not.toHaveBeenCalled();
  });
});
