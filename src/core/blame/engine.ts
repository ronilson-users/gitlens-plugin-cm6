import { matchLines } from "./diff";
import { BlameError } from "./types";
import type {
  BlameBlock,
  BlameCommit,
  BlameOptions,
  BlameResult,
  BlameSource,
  CommitInfo,
} from "./types";

const 

const decoder = new TextDecoder("utf-8");

const splitText = (text: string): string[] => text.split(/\r\n|\n|\r/);

const now = (): number =>
  typeof performance !== "undefined" ? performance.now() : Date.now();

const yieldToUI = (): Promise<void> =>
  new Promise<void>((resolve) => setTimeout(resolve, 0));

function checkAbort(signal?: AbortSignal): void {
  if (signal?.aborted) throw new BlameError("ABORTED", "blame cancelado");
}

export function buildBlocks(lineOids: (string | null)[]): BlameBlock[] {
  const blocks: BlameBlock[] = [];
  let start = 0;
  for (let i = 1; i <= lineOids.length; i++) {
    if (i === lineOids.length || lineOids[i] !== lineOids[start]) {
      blocks.push({ start, end: i, oid: lineOids[start] });
      start = i;
    }
  }
  return blocks;
}

function toBlameCommit(c: CommitInfo): BlameCommit {
  const message = c.commit.message.replace(/\s+$/, "");
  return {
    oid: c.oid,
    shortOid: c.oid.slice(0, 7),
    authorName: c.commit.author.name,
    authorEmail: c.commit.author.email,
    timestamp: c.commit.author.timestamp,
    summary: message.split("\n", 1)[0].trim(),
    message,
  };
}

/**
 * Blame do arquivo na versão do HEAD (somente o que está commitado).
 *
 * Algoritmo (de trás pra frente):
 *  - `history` = commits que tocaram o arquivo, do mais novo ao mais antigo;
 *  - cada linha do HEAD carrega um "cursor" = posição dela na versão que
 *    estamos olhando agora;
 *  - para cada commit c_i, comparamos a versão dele com a do próximo commit
 *    mais antigo: linha que NÃO existe na versão antiga foi introduzida por
 *    c_i; as demais seguem para o passo seguinte com o cursor atualizado;
 *  - o que sobrar no commit mais antigo da lista é atribuído a ele.
 *
 * Limitação: assume histórico linear pelo primeiro pai (como
 * `git blame --first-parent`, que é o que o gitSource.ts entrega); em merges a
 * atribuição pode apontar o commit do merge. Renomeações não são seguidas.
 */
export async function computeCommittedBlame(
  source: BlameSource,
  filepath: string,
  opts: BlameOptions = {},
): Promise<BlameResult> {
  const maxDepth = opts.maxDepth ?? 200;
  const ignoreWhitespace = !!opts.ignoreWhitespace;
  const { signal } = opts;

  const headOid = await source.resolveHead();
  checkAbort(signal);

  const history = await source.log(filepath, maxDepth);
  checkAbort(signal);
  if (history.length === 0) {
    throw new BlameError("NO_HISTORY", "arquivo sem histórico (nunca commitado)");
  }
  const truncated =
    history.length >= maxDepth || history[history.length - 1].boundary === true;

  const newestBytes = await source.readFileAt(history[0].oid, filepath);
  if (!newestBytes) {
    throw new BlameError("NO_HISTORY", "arquivo não existe na versão mais recente");
  }

  const lines = splitText(decoder.decode(newestBytes));
  const n = lines.length;
  const lineOids: (string | null)[] = new Array(n).fill(null);
  // cursor[l] = índice da linha l (do HEAD) na versão examinada; -1 = já atribuída
  const cursor = Int32Array.from({ length: n }, (_, i) => i);
  let pending = n;
  let current = lines;
  let lastYield = now();

  for (let i = 0; i < history.length && pending > 0; i++) {
    const commit = history[i];
    const olderEntry = history[i + 1];

    if (!olderEntry) {
      // commit mais antigo da lista: tudo que sobrou vem dele
      for (let l = 0; l < n; l++) {
        if (cursor[l] >= 0) {
          lineOids[l] = commit.oid;
          cursor[l] = -1;
        }
      }
      pending = 0;
      break;
    }

    const olderBytes = await source.readFileAt(olderEntry.oid, filepath);
    checkAbort(signal);
    const older = olderBytes ? splitText(decoder.decode(olderBytes)) : [];

    const map = matchLines(older, current, { ignoreWhitespace });
    for (let l = 0; l < n; l++) {
      const c = cursor[l];
      if (c < 0) continue;
      const o = map[c];
      if (o < 0) {
        lineOids[l] = commit.oid;
        cursor[l] = -1;
        pending--;
      } else {
        cursor[l] = o;
      }
    }
    current = older;

    if (now() - lastYield > 12) {
      await yieldToUI(); // não trava a UI do Acode
      lastYield = now();
    }
  }

  const used = new Set<string>();
  for (const oid of lineOids) if (oid) used.add(oid);
  const commits: Record<string, BlameCommit> = {};
  for (const h of history) if (used.has(h.oid)) commits[h.oid] = toBlameCommit(h);

  return {
    filepath,
    headOid,
    lines,
    lineOids,
    blocks: buildBlocks(lineOids),
    commits,
    truncated,
    hasWorkingChanges: false,
  };
}

/**
 * Aplica as edições não salvas do editor sobre um blame já calculado.
 * Barato (um diff do buffer contra o HEAD): pode rodar a cada edição com debounce.
 * Linhas novas/alteradas ficam com oid = null.
 */
export function overlayWorking(
  base: BlameResult,
  workingText: string,
  opts: { ignoreWhitespace?: boolean } = {},
): BlameResult {
  const working = splitText(workingText);
  const map = matchLines(base.lines, working, {
    ignoreWhitespace: opts.ignoreWhitespace,
  });
  const lineOids: (string | null)[] = new Array(working.length);
  let changed = false;
  for (let i = 0; i < working.length; i++) {
    const src = map[i];
    if (src >= 0) {
      lineOids[i] = base.lineOids[src];
    } else {
      lineOids[i] = null;
      changed = true;
    }
  }
  if (!changed && working.length === base.lines.length) return base;
  return {
    ...base,
    lines: working,
    lineOids,
    blocks: buildBlocks(lineOids),
    hasWorkingChanges: true,
  };
}
