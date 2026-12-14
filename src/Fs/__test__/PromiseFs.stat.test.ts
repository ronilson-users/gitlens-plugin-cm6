import { describe, expect, it, vi } from "vitest";

vi.mock("../path", () => ({
  default: {
    normalize: (p: string) => p,
    pathToUri: (p: string) => p,
    basename: (p: string) => p,
    dirname: (p: string) => p,
  },
}));

describe("PromiseFs.stat", () => {
  it("faz um só IPC quando o arquivo existe e mantém os erros", async () => {
    const calls: string[] = [];
    const file = { isFile: true, isDirectory: false, size: 3, modifiedDate: 5 };
    (globalThis as any).acode = {
      require: () => (uri: string) => ({
        stat: async () => {
          calls.push("stat");
          if (uri === "/lanca") throw new Error("not found");
          if (uri === "/quebrado") throw new Error("boom");
          return uri === "/suave" ? { exists: false } : file;
        },
        exists: async () => {
          calls.push("exists");
          return uri === "/quebrado";
        },
      }),
    };

    const mod: any = await import("../PromiseFs");
    const Fs = mod.PromiseFs ?? mod.default;
    const fs: any = typeof Fs === "function" ? new Fs() : Fs;

    expect((await fs.stat("/ok")).size).toBe(3);
    expect(calls).toEqual(["stat"]);
    await expect(fs.stat("/lanca")).rejects.toMatchObject({ code: "ENOENT" });
    await expect(fs.stat("/suave")).rejects.toMatchObject({ code: "ENOENT" });
    await expect(fs.stat("/quebrado")).rejects.toThrow("boom");
  });
});

describe("PromiseFs.stat sem tamanho ou data", () => {
  it("usa length/lastModified e nunca repete um mtime desconhecido", async () => {
    vi.resetModules();
    (globalThis as any).acode = {
      require: () => (uri: string) => ({
        stat: async () => ({
          isFile: true,
          isDirectory: false,
          ...(uri === "/alt" ? { length: 7, lastModified: 9000 } : {}),
        }),
        exists: async () => true,
      }),
    };

    const mod: any = await import("../PromiseFs");
    const Fs = mod.PromiseFs ?? mod.default;
    const fs: any = typeof Fs === "function" ? new Fs() : Fs;

    expect(await fs.stat("/alt")).toMatchObject({ size: 7, mtimeMs: 9000 });
    const first = await fs.stat("/nada");
    const second = await fs.stat("/nada");
    expect(first.mtimeMs).toBeGreaterThan(0);
    expect(second.mtimeMs - first.mtimeMs).toBeGreaterThanOrEqual(1000);
  });
});
