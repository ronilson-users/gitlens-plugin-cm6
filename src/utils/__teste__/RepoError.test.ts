import { describe, it, expect } from "vitest";
import {
  RepoError,
  ENOENT,
  EEXIST,
  REPO_NOT_FOUND,
  REPO_NOT_INITIALIZED,
  NO_FOLDER_SELECTED,
} from "../error";

describe("RepoError[Symbol.hasInstance] — não captura erros de fs", () => {
  it("ENOENT NÃO é instanceof RepoError", () => {
    expect(new ENOENT() instanceof RepoError).toBe(false);
    expect(new ENOENT("/x") instanceof RepoError).toBe(false);
  });

  it("EEXIST NÃO é instanceof RepoError", () => {
    expect(new EEXIST() instanceof RepoError).toBe(false);
  });

  it("erro genérico com .code arbitrário NÃO é RepoError", () => {
    const e = Object.assign(new Error("boom"), { code: "ECONNREFUSED" });
    expect(e instanceof RepoError).toBe(false);
  });

  it("códigos de repo SÃO RepoError", () => {
    expect(new REPO_NOT_FOUND() instanceof RepoError).toBe(true);
    expect(new REPO_NOT_INITIALIZED() instanceof RepoError).toBe(true);
    expect(new NO_FOLDER_SELECTED() instanceof RepoError).toBe(true);
  });
});