import { afterEach, describe, expect, it, vi } from "vitest";
import { blockedByUnsaved, unsavedFiles } from "./unsavedGuard";
import { notifyWarning } from "./notify";

vi.mock("./notify", () => ({ notifyWarning: vi.fn() }));
vi.mock("../Fs/path", () => ({
  default: { uriToPath: (uri: string) => uri.replace("file://", "") },
}));

const tab = (path: string, isUnsaved: boolean) => ({ uri: `file://${path}`, isUnsaved });
const openTabs = (...files: ReturnType<typeof tab>[]) =>
  vi.stubGlobal("editorManager", { files });

describe("abas não salvas antes de trocar de branch", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.mocked(notifyWarning).mockClear();
  });

  it("lista só as não salvas deste repositório", () => {
    openTabs(tab("/repo/a.ts", true), tab("/repo/b.ts", false), tab("/repo-2/c.ts", true));
    expect(unsavedFiles("/repo")).toEqual(["a.ts"]);
  });

  it("bloqueia e diz quais salvar", () => {
    openTabs(...["a", "b", "c", "d"].map((n) => tab(`/repo/${n}.ts`, true)));
    expect(blockedByUnsaved("/repo")).toBe(true);
    expect(notifyWarning).toHaveBeenCalledWith("Save before switching: a.ts, b.ts, c.ts and 1 more");
  });

  it("sem pendência não avisa", () => {
    openTabs(tab("/repo/a.ts", false));
    expect(blockedByUnsaved("/repo")).toBe(false);
    expect(notifyWarning).not.toHaveBeenCalled();
  });
});
