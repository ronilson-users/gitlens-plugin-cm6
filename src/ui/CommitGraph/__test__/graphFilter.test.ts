import { describe, expect, it } from "vitest";
import type { CommitInfo } from "../../../core/git/gitRepo";
import { isFiltering, matchesCommit, type GraphFilter } from "../graphFilter";

const commit: CommitInfo = {
  oid: "abc1234def",
  message: "feat: Rodapé novo",
  author: { name: "Roni", email: "Roni@X.com", timestamp: 1 },
};
const names = {
  refs: new Map([[commit.oid, ["feat/statusbar"]]]),
  tags: new Map([[commit.oid, ["v1.0.0"]]]),
};
const match = (filter: Partial<GraphFilter>) =>
  matchesCommit(commit, { query: "", author: "", ...filter }, names);

describe("graphFilter", () => {
  it("sem filtro aceita tudo", () => {
    expect(isFiltering({ query: "  ", author: "" })).toBe(false);
    expect(match({})).toBe(true);
  });

  it("busca mensagem, autor, branch e tag sem diferenciar maiúsculas", () => {
    for (const query of ["rodapé", "RONI", "x.com", "statusbar", "V1.0"]) {
      expect(match({ query })).toBe(true);
    }
    expect(match({ query: "inexistente" })).toBe(false);
  });

  it("hash só casa pelo começo", () => {
    expect(match({ query: "ABC12" })).toBe(true);
    expect(match({ query: "234d" })).toBe(false);
  });

  it("autor e busca valem juntos", () => {
    expect(match({ author: "roni@x.com", query: "feat" })).toBe(true);
    expect(match({ author: "outro@x.com", query: "feat" })).toBe(false);
  });
});
