// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import {
  createCommitGraphView,
  loadGraph,
  type GraphSource,
} from "../commitGraphView";

const c = (oid: string, timestamp: number, ...parent: string[]) => ({
  oid,
  parent,
  message: `commit ${oid}`,
  author: { name: "dev", email: "dev@x", timestamp },
});

const a = c("a", 1);
const b = c("b", 2, "a");
const f = c("f", 3, "a");

const repo: GraphSource = {
  listBranches: async () => ["main", "feature"],
  log: async (options) => (options?.ref === "feature" ? [f, a] : [b, a]),
  changedFiles: async () => [{ path: "src/x.ts", status: "modified" }],
  fileVersions: async () => ({
    before: new TextEncoder().encode("antigo\n"),
    after: new TextEncoder().encode("novo\n"),
  }),
};

describe("commitGraphView", () => {
  it("junta as branches sem repetir commits e marca as pontas", async () => {
    const { rows, refs, hasMore } = await loadGraph(repo, 50);
    expect(rows.map((r) => r.commit.oid)).toEqual(["f", "b", "a"]);
    expect(refs.get("b")).toEqual(["main"]);
    expect(refs.get("f")).toEqual(["feature"]);
    expect(hasMore).toBe(false);
  });

  it("desenha uma linha por commit", async () => {
    const container = document.createElement("div");
    await createCommitGraphView(container).load(repo);
    expect(container.querySelectorAll("svg[data-graph]")).toHaveLength(3);
    expect(container.textContent).toContain("commit f");
  });

  it("ao recarregar, mantém o grafo na tela", async () => {
    const container = document.createElement("div");
    const view = createCommitGraphView(container);
    await view.load(repo);

    const again = view.load(repo);
    expect(container.querySelectorAll("svg[data-graph]")).toHaveLength(3);
    expect(container.textContent).not.toContain("Loading histories");
    await again;
  });

  it("só relê o histórico quando as refs mudam", async () => {
    let fingerprint = "1";
    let reads = 0;
    const view = createCommitGraphView(document.createElement("div"));
    const counted: GraphSource = {
      ...repo,
      log: (options) => {
        reads++;
        return repo.log(options);
      },
      refsFingerprint: async () => fingerprint,
    };
    await view.load(counted);
    const first = reads;
    await view.load(counted);
    expect(reads).toBe(first);
    fingerprint = "2";
    await view.load(counted);
    expect(reads).toBe(first * 2);
  });

  it("filtra pela busca e volta ao grafo ao limpar", async () => {
    const container = document.createElement("div");
    await createCommitGraphView(container).load(repo);
    const search = container.querySelector("input")!;
    const type = (value: string) => {
      search.value = value;
      search.dispatchEvent(new Event("input"));
    };

    type("commit f");
    expect(container.querySelectorAll("svg[data-graph]")).toHaveLength(1);
    expect(container.querySelectorAll("svg[data-graph] path")).toHaveLength(0);
    expect(container.textContent).toContain("1 of 3 commits");

    type("");
    expect(container.querySelectorAll("svg[data-graph]")).toHaveLength(3);
  });

  it("abre e fecha os detalhes ao tocar no commit", async () => {
    const container = document.createElement("div");
    await createCommitGraphView(container).load(repo);
    const line = container.querySelector("svg[data-graph]")!.parentElement!;

    line.click();
    await Promise.resolve();
    expect(container.textContent).toContain("src/x.ts");

    line.click();
    expect(container.textContent).not.toContain("src/x.ts");
  });

  it("mostra o diff ao tocar no arquivo", async () => {
    const container = document.createElement("div");
    await createCommitGraphView(container).load(repo);
    container.querySelector("svg[data-graph]")!.parentElement!.click();
    await Promise.resolve();

    const name = [...container.querySelectorAll("span")].find(
      (s) => s.textContent === "src/x.ts",
    )!;
    name.parentElement!.click();
    await Promise.resolve();
    expect(container.textContent).toContain("- antigo");
    expect(container.textContent).toContain("+ novo");
  });

  it("destaca a branch atual e mostra as tags na ponta certa", async () => {
    const withMeta: GraphSource = {
      ...repo,
      currentBranch: async () => "main",
      listTagTargets: async () => [{ name: "v1", oid: "a" }],
    };
    const { current, tags } = await loadGraph(withMeta, 50);
    expect(current).toBe("main");
    expect(tags.get("a")).toEqual(["v1"]);

    const container = document.createElement("div");
    await createCommitGraphView(container).load(withMeta);
    const badges = (kind: string) =>
      [
        ...container.querySelectorAll(`[data-badge="${kind}"] .badge__label`),
      ].map((b) => b.textContent);
    expect(badges("current")).toEqual(["main"]);
    expect(badges("tag")).toEqual(["v1"]);
    expect(badges("current")).not.toContain("feature");
  });

  it("inclui os commits do upstream com a etiqueta dele", async () => {
    const r = c("r", 4, "b");
    const ref = "refs/remotes/origin/main";
    const { rows, refs } = await loadGraph(
      {
        ...repo,
        log: async (options) =>
          options?.ref === ref ? [r, b, a] : repo.log(options),
        upstream: async () => ({ name: "origin/main", ref }),
      },
      50,
    );
    expect(rows.map((row) => row.commit.oid)).toEqual(["r", "f", "b", "a"]);
    expect(refs.get("r")).toEqual(["origin/main"]);
  });

  it("marca os pendentes e mostra os totais", async () => {
    const container = document.createElement("div");
    await createCommitGraphView(container).load({
      ...repo,
      currentBranch: async () => "main",
      syncState: async () => ({
        label: "main",
        detached: false,
        sync: {
          kind: "tracking",
          ahead: 1,
          behind: 1,
          aheadOids: ["b"],
          behindOids: ["f"],
        },
      }),
    });
    // A contagem vai na badge da branch atual; a seta solta só fica nas outras linhas.
    expect(
      [...container.querySelectorAll(".badge__count")].map(
        (m) => m.textContent,
      ),
    ).toEqual(["↑1 ↓1"]);
    expect([...container.querySelectorAll("b")].map((m) => m.textContent)).toEqual(["↓"]);
    expect(container.textContent).toContain("↑1 to push · ↓1 to pull");
  });

  it("avisa quando a branch não foi publicada", async () => {
    const container = document.createElement("div");
    await createCommitGraphView(container).load({
      ...repo,
      syncState: async () => ({
        label: "main",
        detached: false,
        sync: { kind: "publish" },
      }),
    });
    expect(container.textContent).toContain("Branch not published");
  });

  it("segue sem branch atual nem tags se a fonte falhar", async () => {
    const failing: GraphSource = {
      ...repo,
      currentBranch: async () => {
        throw new Error("sem acesso");
      },
      listTagTargets: async () => {
        throw new Error("sem acesso");
      },
    };
    const { rows, current, tags } = await loadGraph(failing, 50);
    expect(rows).toHaveLength(3);
    expect(current).toBeNull();
    expect(tags.size).toBe(0);
  });
});
