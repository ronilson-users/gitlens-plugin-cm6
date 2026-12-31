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

/** Linha 0: "novo" (HEAD). Linha 1: "velho". */
async function open(
  row: number,
  {
    dirty = false,
    answer = true,
    oldTip = false,
    twoTips = false,
    detached = false,
    canBranch = false,
  } = {},
) {
  const confirm = vi.fn(async () => answer);
  vi.stubGlobal("acode", { require: () => confirm });
  const checkoutBranch = vi.fn(async () => {});
  const extra = twoTips ? ["old", "other"] : oldTip ? ["old"] : [];
  const repo: GraphSource = {
    listBranches: async () => ["main", ...extra],
    log: async (options) =>
      // "HEAD" e "main" apontam para "novo"; as outras branches, para "velho".
      options?.ref && !["HEAD", "main"].includes(options.ref)
        ? [c("velho", 1)]
        : [c("novo", 2, "velho"), c("velho", 1)],
    currentBranch: async () => (detached ? null : "main"),
    changedFiles: async () => [],
    fileVersions: async () => ({ before: null, after: null }),
    hasUncommittedChanges: vi.fn(async () => dirty),
    checkoutBranch,
    createBranch: canBranch ? vi.fn(async () => {}) : undefined,
  };
  const container = document.createElement("div");
  await createCommitGraphView(container).load(repo);
  container.querySelectorAll("svg[data-graph]")[row].parentElement!.click();
  const button = [...container.querySelectorAll("button")].find((b) =>
    /^(Checkout|Switch)/.test(b.textContent ?? ""),
  );
  return { button, confirm, checkoutBranch };
}

const menuLabels = () =>
  (vi.mocked(openFileMenu).mock.calls[0][1] as FileMenuItem[]).map((item) => item.label);

/** Espera o clique terminar: o botão volta a ficar ativo. */
async function press(button: HTMLButtonElement) {
  button.click();
  await vi.waitFor(() => expect(button.disabled).toBe(false));
}

describe("checkout pelo Commits Graph", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.mocked(openFileMenu).mockClear();
  });

  it("não oferece checkout do HEAD", async () => {
    expect((await open(0)).button).toBeUndefined();
  });

  it("com HEAD solto na ponta, permite voltar para a branch", async () => {
    const { button, checkoutBranch } = await open(0, { detached: true });
    expect(button!.textContent).toBe("Switch to main");
    await press(button!);
    expect(checkoutBranch).toHaveBeenCalledWith("main");
  });

  it("confirma e faz o checkout do commit", async () => {
    const { button, confirm, checkoutBranch } = await open(1);
    await press(button!);
    expect(confirm).toHaveBeenCalled();
    expect(checkoutBranch).toHaveBeenCalledWith("velho");
  });

  it("na ponta de uma branch, o botão diz para onde vai", async () => {
    const { button, confirm, checkoutBranch } = await open(1, { oldTip: true });
    expect(button!.textContent).toBe("Switch to old");
    await press(button!);
    expect(confirm).toHaveBeenCalledWith("Checkout commit", "Switch to branch old?");
    expect(checkoutBranch).toHaveBeenCalledWith("old");
  });

  it("com várias branches, deixa escolher", async () => {
    const { button } = await open(1, { twoTips: true });
    button!.click();
    expect(menuLabels()).toEqual(["Switch to old", "Switch to other"]);
  });

  it("em commit antigo, oferece criar branch ali", async () => {
    const { button, checkoutBranch } = await open(1, { canBranch: true });
    button!.click();
    expect(menuLabels()).toEqual(["New branch here", "View commit (detached)"]);
    expect(checkoutBranch).not.toHaveBeenCalled();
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
