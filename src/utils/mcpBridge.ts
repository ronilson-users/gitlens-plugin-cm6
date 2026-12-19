export type McpToolArgs = Record<string, unknown>;

export interface McpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  handler: (args: McpToolArgs) => Promise<string>;
}

interface McpApi {
  registerTool(tool: McpTool): unknown;
  unregisterTool?: (name: string) => void;
}

/**
 * Registra ferramentas no plugin Claude MCP Bridge. Sem o bridge instalado
 * vira no-op. Devolve o cleanup para chamar no destroy() do plugin.
 */
export function registerMcpTools(tools: McpTool[]): () => void {
  const api = findMcpApi();
  if (!api) return () => {};

  const cleanups = tools.flatMap((tool) => registerOne(api, tool));
  return () => cleanups.forEach(runSilently);
}

/** Envolve um handler: devolve JSON e converte exceções em { error }. */
export function guardedHandler(
  run: (args: McpToolArgs) => Promise<unknown>,
): McpTool["handler"] {
  return async (args) => {
    try {
      return jsonResult(await run(args));
    } catch (err) {
      return jsonResult({ error: err instanceof Error ? err.message : String(err) });
    }
  };
}

export function jsonResult(value: unknown): string {
  return JSON.stringify(value, null, 2);
}

export function clampInt(value: unknown, fallback: number, max: number): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 1) return fallback;
  return Math.min(Math.floor(parsed), max);
}

function findMcpApi(): McpApi | null {
  try {
    const api = window.acode?.require?.("mcp") as McpApi | undefined;
    return api && typeof api.registerTool === "function" ? api : null;
  } catch {
    return null;
  }
}

function registerOne(api: McpApi, tool: McpTool): Array<() => void> {
  try {
    const result = api.registerTool(tool);
    if (typeof result === "function") return [result as () => void];
    if (typeof api.unregisterTool === "function") {
      return [() => api.unregisterTool?.(tool.name)];
    }
  } catch (err) {
    console.warn(`[mcp] falha ao registrar a tool ${tool.name}:`, err);
  }
  return [];
}

function runSilently(fn: () => void): void {
  try {
    fn();
  } catch {
    return;
  }
}
