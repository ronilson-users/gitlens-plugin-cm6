// src/core/blame/BlameService.ts
/**
 * Algo a ver aqui TODO
 *
 */
import { computeCommittedBlame, overlayWorking } from "./engine";
import { BlameError } from "./types";
import type { BlameResult, BlameSource } from "./types";

export interface BlameServiceOptions {
  maxDepth?: number;
  ignoreWhitespace?: boolean;
  /** quantos arquivos manter em cache (padrão 8) */
  cacheSize?: number;
}

function withSignal<T>(p: Promise<T>, signal?: AbortSignal): Promise<T> {
  if (!signal) return p;
  return new Promise<T>((resolve, reject) => {
    const onAbort = () => reject(new BlameError("ABORTED", "blame cancelado"));
    if (signal.aborted) {
      onAbort();
      return;
    }
    signal.addEventListener("abort", onAbort, { once: true });
    p.then(resolve, reject).finally(() =>
      signal.removeEventListener("abort", onAbort),
    );
  });
}

/**
 * Fachada com cache. A chave inclui o oid do HEAD, então depois de um commit,
 * checkout etc. o cache "invalida sozinho" (não precisa chamar nada no
 * HeadWatcher). Edições não salvas NÃO entram no cache: o blame commitado é
 * calculado uma vez e o overlay do buffer é recalculado a cada chamada.
 */
export class BlameService {
  private source: BlameSource;
  private maxDepth: number;
  private ignoreWhitespace: boolean;
  private cacheSize: number;
  private cache = new Map<string, BlameResult>();
  private inFlight = new Map<string, Promise<BlameResult>>();
  /** chaves sem histórico: não tenta de novo até o HEAD mudar (evita loop) */
  private noHistory = new Set<string>();

  constructor(source: BlameSource, options: BlameServiceOptions = {}) {
    this.source = source;
    this.maxDepth = options.maxDepth ?? 200;
    this.ignoreWhitespace = !!options.ignoreWhitespace;
    this.cacheSize = options.cacheSize ?? 8;
  }

  /**
   * Blame do arquivo. Lança BlameError("NO_HISTORY") para arquivo untracked
   * (trate em silêncio) e BlameError("ABORTED") se o signal foi cancelado.
   * Outros erros (fs) sobem como estão; quem chama não deve repetir em loop.
   */
  async get(
    filepath: string,
    opts: { workingText?: string; signal?: AbortSignal } = {},
  ): Promise<BlameResult> {
    const headOid = await this.source.resolveHead();
    const key = `${headOid}|${this.ignoreWhitespace ? 1 : 0}|${filepath}`;

    if (this.noHistory.has(key)) {
      throw new BlameError("NO_HISTORY", "file with no history");
    }

    let base = this.cache.get(key);
    if (base) {
      this.cache.delete(key); // LRU: move para o fim
      this.cache.set(key, base);
    } else {
      let p = this.inFlight.get(key);
      if (!p) {
        p = computeCommittedBlame(this.source, filepath, {
          maxDepth: this.maxDepth,
          ignoreWhitespace: this.ignoreWhitespace,
        })
          .then((r) => {
            this.store(key, r);
            return r;
          })
          .catch((e) => {
            if (e instanceof BlameError && e.code === "NO_HISTORY") {
              this.noHistory.add(key);
            }
            throw e;
          })
          .finally(() => {
            this.inFlight.delete(key);
          });
        this.inFlight.set(key, p);
      }
      base = await withSignal(p, opts.signal);
    }

    if (opts.workingText === undefined) return base;
    return overlayWorking(base, opts.workingText, {
      ignoreWhitespace: this.ignoreWhitespace,
    });
  }

  /** oid atual do HEAD (para detectar commit/checkout/pull). */
  headOid(): Promise<string> {
    return this.source.resolveHead();
  }

  /** Descarta o cache de um arquivo (ou tudo). Normalmente não é necessário. */
  invalidate(filepath?: string): void {
    const suffix = filepath ? `|${filepath}` : null;
    const matches = (key: string): boolean => !suffix || key.endsWith(suffix);
    for (const key of Array.from(this.cache.keys())) {
      if (matches(key)) this.cache.delete(key);
    }
    for (const key of Array.from(this.noHistory)) {
      if (matches(key)) this.noHistory.delete(key);
    }
  }

  clear(): void {
    this.cache.clear();
    this.noHistory.clear();
  }

  private store(key: string, result: BlameResult): void {
    this.cache.set(key, result);
    while (this.cache.size > this.cacheSize) {
      const oldest = this.cache.keys().next().value;
      if (oldest === undefined) break;
      this.cache.delete(oldest);
    }
  }
}
