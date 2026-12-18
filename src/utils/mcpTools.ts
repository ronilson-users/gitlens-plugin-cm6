// utils/mcpTools.ts
//
// Ferramentas do Git Lens expostas ao Claude via plugin "Claude MCP Bridge"
// (acode.require("mcp").registerTool). Só LEITURA por enquanto: nada aqui
// altera o repositório. O bridge é opcional e proprietário — se não estiver
// instalado/ligado, tudo vira no-op e o Git Lens segue normal.

import { GitRepo } from "../core/git/gitRepo";

interface McpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  handler: (args: Record<string, unknown>) => Promise<string>;
}

interface McpApi {
  registerTool(tool: McpTool): unknown;
  unregisterTool?: (name: string) => void;
}

const MAX_LOG = 100;
const DEFAULT_LOG = 20;
const MAX_FILES = 200;

function asJson(value: unknown): string {
  return JSON.stringify(value, null, 2);
}

function clampInt(value: unknown, fallback: number, max: number): number {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 1) return fallback;
  return Math.min(Math.floor(n), max);
}

/**
 * Registra as ferramentas. `getDir` devolve a raiz do repo ativo (ou null).
 * Retorna uma função de cleanup para chamar no destroy() do plugin.
 */
export function registerGitlensMcpTools(
  getDir: () => string | null,
): () => void {
  let mcp: McpApi | null = null;
  try {
    mcp = (window.acode?.require?.("mcp") as McpApi | undefined) ?? null;
  } catch {
    mcp = null;
  }
  if (!mcp || typeof mcp.registerTool !== "function") {
    return () => {};
  }
  const api = mcp;

  /** Abre o repo ativo ou devolve um erro em JSON (sem lançar). */
  const withRepo =
    (fn: (repo: GitRepo, args: Record<string, unknown>) => Promise<unknown>) =>
    async (args: Record<string, unknown>): Promise<string> => {
      const dir = getDir();
      if (!dir) return asJson({ error: "Nenhum repositório Git ativo" });
      try {
        const repo = new GitRepo(dir);
        if (!(await repo.isRepo())) {
          return asJson({ error: "A pasta ativa não é um repositório Git" });
        }
        return asJson(await fn(repo, args));
      } catch (err) {
        return asJson({ error: err instanceof Error ? err.message : String(err) });
      }
    };

  const tools: McpTool[] = [
    {
      name: "gitlens_status",
      description:
        "Git Lens: current branch and pending changes (staged/unstaged files) of the active repository. Read-only.",
      inputSchema: { type: "object", properties: {} },
      handler: withRepo(async (repo) => {
        const [branch, rows] = await Promise.all([
          repo.currentBranch(),
          repo.status(),
        ]);
        const files = rows
          .filter((r) => !r.isIgnored)
          .map((r) => ({
            path: r.filepath,
            staged: r.staged,
            unstaged: r.unstaged,
            key: r.key,
          }));
        return {
          dir: repo.dir,
          branch,
          detached: branch === null,
          changedCount: files.length,
          truncated: files.length > MAX_FILES,
          files: files.slice(0, MAX_FILES),
        };
      }),
    },
    {
      name: "gitlens_list_branches",
      description:
        "Git Lens: lists local branches and the current one. Read-only.",
      inputSchema: { type: "object", properties: {} },
      handler: withRepo(async (repo) => {
        const [current, branches] = await Promise.all([
          repo.currentBranch(),
          repo.listBranches(),
        ]);
        return { current, branches };
      }),
    },
    {
      name: "gitlens_log",
      description:
        "Git Lens: recent commits (newest first). Optional filters: limit (default 20, max 100), branch, filepath. Read-only.",
      inputSchema: {
        type: "object",
        properties: {
          limit: { type: "number", description: "Max commits (1-100)" },
          branch: { type: "string", description: "Branch or tag to start from" },
          filepath: {
            type: "string",
            description: "Only commits that touched this path (relative to repo root)",
          },
        },
      },
      handler: withRepo(async (repo, args) => {
        const commits = await repo.log({
          depth: clampInt(args.limit, DEFAULT_LOG, MAX_LOG),
          ref: typeof args.branch === "string" && args.branch ? args.branch : undefined,
          filepath:
            typeof args.filepath === "string" && args.filepath
              ? args.filepath
              : undefined,
        });
        return commits.map((c) => ({
          oid: c.oid,
          short: c.oid.slice(0, 7),
          message: c.message.split("\n")[0],
          author: c.author.name,
          date: new Date(c.author.timestamp * 1000).toISOString(),
          merge: (c.parent?.length ?? 0) > 1,
        }));
      }),
    },
    {
      name: "gitlens_changed_files",
      description:
        "Git Lens: files added/modified/deleted by a commit (compared to its first parent). Requires the commit oid. Read-only.",
      inputSchema: {
        type: "object",
        properties: {
          oid: { type: "string", description: "Full commit oid" },
        },
        required: ["oid"],
      },
      handler: withRepo(async (repo, args) => {
        const oid = typeof args.oid === "string" ? args.oid : "";
        if (!oid) throw new Error("Parâmetro 'oid' é obrigatório");
        const files = await repo.changedFiles(oid);
        return {
          oid,
          count: files.length,
          truncated: files.length > MAX_FILES,
          files: files.slice(0, MAX_FILES),
        };
      }),
    },
  ];

  const cleanups: Array<() => void> = [];
  for (const tool of tools) {
    try {
      const result = api.registerTool(tool);
      if (typeof result === "function") {
        cleanups.push(result as () => void);
      } else if (typeof api.unregisterTool === "function") {
        cleanups.push(() => api.unregisterTool?.(tool.name));
      }
    } catch (err) {
      console.warn(`[GitLens] falha ao registrar a tool ${tool.name}:`, err);
    }
  }

  return () => {
    for (const fn of cleanups) {
      try {
        fn();
      } catch {
        /* já removida */
      }
    }
  };
}
