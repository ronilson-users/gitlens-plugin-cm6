import { describe, it, expect } from "vitest";
import { ENOENT, EEXIST, REPO_NOT_FOUND } from "../error";

describe("Err() — prefixo consistente", () => {
  it("ENOENT() sem args começa com 'ENOENT:'", () => {
    const e = new ENOENT();
    expect(e.message.startsWith("ENOENT: ")).toBe(true);
    expect(e.code).toBe("ENOENT");
    expect(e.name).toBe("ENOENT");
  });

  it("ENOENT(path) com arg também começa com 'ENOENT:'", () => {
    const e = new ENOENT("/foo/bar");
    expect(e.message.startsWith("ENOENT: ")).toBe(true);
    expect(e.message).toContain("/foo/bar");
  });

  it("todos os erros têm prefixo, com ou sem args", () => {
    const cases = [
      [new ENOENT(), "ENOENT"],
      [new ENOENT("/x"), "ENOENT"],
      [new EEXIST(), "EEXIST"],
      [new EEXIST("/x"), "EEXIST"],
      [new REPO_NOT_FOUND(), "REPO_NOT_FOUND"],
    ] as const;

    for (const [err, code] of cases) {
      expect(err.message.startsWith(`${code}: `)).toBe(true);
    }
  });
});