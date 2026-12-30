import { describe, expect, it } from "vitest";
import { commitUrl } from "./commitLink";

describe("commitUrl", () => {
  it("converte remote https e tira o token", () => {
    expect(commitUrl("https://user:token@github.com/o/r.git", "abc")).toBe(
      "https://github.com/o/r/commit/abc",
    );
  });

  it("converte remote ssh", () => {
    expect(commitUrl("git@gitlab.com:g/sub/r.git", "abc")).toBe(
      "https://gitlab.com/g/sub/r/-/commit/abc",
    );
    expect(commitUrl("ssh://git@bitbucket.org/o/r", "abc")).toBe(
      "https://bitbucket.org/o/r/commits/abc",
    );
  });

  it("devolve null para host desconhecido", () => {
    expect(commitUrl("https://example.com/o/r.git", "abc")).toBeNull();
  });
});
