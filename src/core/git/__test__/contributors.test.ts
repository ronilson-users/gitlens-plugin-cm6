import { describe, expect, it } from "vitest";
import { groupContributors, type LogEntry } from "../contributors";

const commit = (name: string, email: string, timestamp: number): LogEntry => ({
  commit: { author: { name, email, timestamp } },
});

describe("groupContributors", () => {
  it("histórico vazio devolve lista vazia", () => {
    expect(groupContributors([])).toEqual([]);
  });

  it("junta e-mail sem diferenciar maiúsculas e usa o nome mais recente", () => {
    const list = groupContributors([
      commit("Antigo", "a@x.com", 10),
      commit("Novo", "A@X.com", 20),
    ]);
    expect(list).toEqual([
      { name: "Novo", email: "a@x.com", commits: 2, lastTimestamp: 20 },
    ]);
  });

  it("ordena por quantidade e desempata pelo mais recente", () => {
    const list = groupContributors([
      commit("C", "c@x.com", 30),
      commit("B", "b@x.com", 40),
      commit("A", "a@x.com", 1),
      commit("A", "a@x.com", 2),
    ]);
    expect(list.map((c) => c.name)).toEqual(["A", "B", "C"]);
  });

  it("não junta pessoas sem e-mail", () => {
    const list = groupContributors([commit("A", "", 1), commit("B", "", 2)]);
    expect(list).toHaveLength(2);
  });
});
