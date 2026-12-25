// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { createCommitGraphView, type GraphSource } from "../commitGraphView";

const c = (oid: string, timestamp: number, ...parent: string[]) => ({
  oid,
  parent,
  message: `commit ${oid}`,
  author: { name: "dev", email: "dev@x", timestamp },
});

/** Linha 0: "novo" (HEAD). Linha 1: "velho". */
async function open(
  row: number,
  { dirty = false, answer = true, oldTip = false, detached = false } = {},
) {
  const confirm = vi.fn(async () => answer);
  vi.stubGlobal("acode", { require: () => confirm });
  const checkoutBranch = vi.fn(async () => {});
  const repo: GraphSource = {
    listBranches: async () => (oldTip ? ["main", "old"] : ["main"]),
    log: async (options) =>
      options?.ref === "old" ? [c("velho", 1)] : [c("novo", 2, "velho"), c("velho", 1)],
    currentBranch: async () => (detached ? null : "main"),
    changedFiles: async () => [],
    fileVersions: async () => ({ before: null, after: null }),
    hasUncommittedChanges: vi.fn(async () => dirty),
    checkoutBranch,
  };
  const container = document.createElement("div");
  await createCommitGraphView(container).load(repo);
  container.querySelectorAll("svg")[row].parentElement!.click();
  const button = [...container.querySelectorAll("button")].find(
    (b) => b.textContent === "Checkout",
  );
  return { button, confirm, checkoutBranch };
}

/** Espera o clique terminar: o botão volta a ficar ativo. */
async function press(button: HTMLButtonElement) {
  button.click();
  await vi.waitFor(() => expect(button.disabled).toBe(false));
}

describe("checkout pelo Commits Graph", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("não oferece checkout do HEAD", async () => {
    expect((await open(0)).button).toBeUndefined();
  });

  it("com HEAD solto na ponta, permite voltar para a branch", async () => {
    const { button, checkoutBranch } = await open(0, { detached: true });
    await press(button!);
    expect(checkoutBranch).toHaveBeenCalledWith("main");
  });

  it("confirma e faz o checkout do commit", async () => {
    const { button, confirm, checkoutBranch } = await open(1);
    await press(button!);
    expect(confirm).toHaveBeenCalled();
    expect(checkoutBranch).toHaveBeenCalledWith("velho");
  });

  it("na ponta de uma branch, entra na branch", async () => {
    const { button, confirm, checkoutBranch } = await open(1, { oldTip: true });
    await press(button!);
    expect(confirm).toHaveBeenCalledWith("Checkout commit", "Switch to branch old?");
    expect(checkoutBranch).toHaveBeenCalledWith("old");
  });

  it("cancelado não faz nada", async () => {
    const { button, checkoutBranch } = await open(1, { answer: false });
    await press(button!);
    expect(checkoutBranch).not.toHaveBeenCalled();
  });

  it("com mudanças locais nem pergunta", async () => {
    const { button, confirm, checkoutBranch } = await open(1, { dirty: true });
    await press(button!);
    expect(confirm).not.toHaveBeenCalled();
    expect(checkoutBranch).not.toHaveBeenCalled();
  });
});
