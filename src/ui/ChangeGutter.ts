// ui/ChangeGutter.ts
//
// Marcas de mudança no editor (estilo "git gutter"): mostra, na própria
// margem do arquivo aberto, o que foi adicionado / modificado / removido em
// relação à BASE, para você avaliar a mudança ANTES de dar o "+".
//
//   base "index" (padrão): o que ainda falta dar stage. Ao dar o "+", as marcas
//                          daquele trecho somem sozinhas.
//   base "head": tudo que ainda não foi commitado (usada ao abrir pela seção Staged).
//
// Tocar numa marca abre um card com o texto ANTIGO do trecho e as ações
// (anterior / próximo / descartar trecho / trocar base). Descartar é uma edição
// normal do documento: o desfazer do editor volta atrás.
//
// Sem dependência de @codemirror: usa só a `view` entregue por
// editorManager.editor (state.doc, lineBlockAt, coordsAtPos, dispatch) e DOM
// sobreposto, como o BlameGutter. O texto é o do EDITOR (inclui o que ainda
// não foi salvo).

import * as git from "isomorphic-git";
import {
  computeHunks,
  looksBinary,
  nextHunk,
  prevHunk,
  revertEdit,
  splitLines,
} from "../core/diffmarks/hunks";
import type { Hunk } from "../core/diffmarks/hunks";
import {
  baseFingerprint,
  createBlobReader,
  readBaseOids,
} from "../core/diffmarks/baseSource";
import type { BaseOids } from "../core/diffmarks/baseSource";
import { takeOpenIntent } from "../core/diffmarks/openIntent";
import type { DiffBase } from "../core/diffmarks/openIntent";
import { toRepoRelativeFilepath } from "../utils/repoPath";
import { GitRepo } from "../core/git/gitRepo";
import { createAvatar, createSheetHead } from "./avatar";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type CMView = any;

export interface ChangeRepoLike {
  dir: string;
}

export interface ChangeControllerOptions {
  getRepo: () => ChangeRepoLike | null;
  /**
   * Deslocamento extra (px) à direita da margem quando outra coluna (o blame
   * em "Junto ao código") ocupa o mesmo espaço.
   */
  getInnerShift?: () => number;
}

interface Marks {
  path: string;
  base: DiffBase;
  hunks: Hunk[];
  baseLines: string[];
  docLines: number;
}

interface BaseCache {
  dir: string;
  path: string;
  oids: BaseOids;
  fp: string;
}

const POLL_MS = 250;
const COMPUTE_DEBOUNCE_MS = 250;
const FP_CHECK_EVERY = 12; // ticks do polling (~3 s)
const MAX_LINES = 20000; // acima disso não compara (continua fluido)
const OLD_PREVIEW_LINES = 40;

const decoder = new TextDecoder("utf-8");

const toast = (msg: string, ms = 1800): void => {
  (window as unknown as { toast?: (m: string, t?: number) => void }).toast?.(msg, ms);
}

export class ChangeController {
  private getRepo: () => ChangeRepoLike | null;
  private getInnerShift: () => number;

  private enabled = false;
  private timer: ReturnType<typeof setInterval> | null = null;
  private debounce: ReturnType<typeof setTimeout> | null = null;
  private rafId = 0;
  private token = 0;

  private view: CMView | null = null;
  private gutterEl: HTMLElement | null = null;
  private sheetEl: HTMLElement | null = null;

  private ctx: { git: typeof git; fs: unknown; dir: string } | null = null;
  private readBlob: ((oid: string) => Promise<Uint8Array>) | null = null;
  private baseCache: BaseCache | null = null;
  private baseChoice = new Map<string, DiffBase>();

  private marks: Marks | null = null;
  private lastDoc: unknown = null;
  private lastPath: string | null = null;
  private pendingJump: string | null = null;
  private ticksSinceFp = 0;
  private fpInFlight = false;
  private lastError = "";
  private errorLogged = false;

  private onScroll = (): void => this.scheduleRender();
  private onGutterClick = (ev: Event): void => {
    const bar = (ev.target as HTMLElement).closest?.(".gl-chg-bar") as HTMLElement | null;
    if (!bar || !this.marks) return;
    const h = this.marks.hunks[Number(bar.dataset.i)];
    if (h) this.openSheet(h);
  }

  constructor(options: ChangeControllerOptions) {
    this.getRepo = options.getRepo;
    this.getInnerShift = options.getInnerShift ?? (() => 0);
  }

  get isEnabled(): boolean {
    return this.enabled;
  }

  start(): void {
    if (this.enabled) return;
    this.enabled = true;
    this.timer = setInterval(() => this.tick(), POLL_MS);
    this.tick();
  }

  stop(): void {
    this.enabled = false;
    if (this.timer) clearInterval(this.timer);
    if (this.debounce) clearTimeout(this.debounce);
    this.timer = null;
    this.debounce = null;
    this.token++;
    this.marks = null;
    this.baseCache = null;
    this.lastPath = null;
    this.lastDoc = null;
    this.pendingJump = null;
    this.detach();
  }

  toggle(): boolean {
    if (this.enabled) this.stop();
    else this.start();
    return this.enabled;
  }

  /** Redesenha com a posição atual (ex.: o blame mudou de lugar). */
  redraw(): void {
    this.scheduleRender();
  }

  /** Define a base de um arquivo (usado quando se abre pela seção Staged). */
  setBase(path: string, base: DiffBase): void {
    this.baseChoice.set(path, base);
    this.recomputeNow();
  }

  /** Alterna index <-> HEAD no arquivo ativo. */
  toggleBase(): void {
    const path = this.lastPath;
    if (!path) return;
    const next: DiffBase = (this.baseChoice.get(path) ?? "index") === "index" ? "head" : "index";
    this.baseChoice.set(path, next);
    toast(next === "index" ? "Comparing against the index (what still needs to be staged)" : "Comparando com o HEAD (tudo não commitado)", 2200);
    this.recomputeNow();
  }

  /** Vai para a próxima (1) ou anterior (-1) mudança do arquivo. */
  jump(dir: 1 | -1): void {
    const view = this.view;
    const m = this.marks;
    if (!view || !m || m.docLines !== view.state.doc.lines) return;
    if (m.hunks.length === 0) {
      toast("No changes to this file", 1500);
      return;
    }
    const line0 = view.state.doc.lineAt(view.state.selection.main.head).number - 1;
    const target = dir === 1 ? nextHunk(m.hunks, line0) : prevHunk(m.hunks, line0);
    if (!target) {
      toast(dir === 1 ? "Last change" : "First change", 1200);
      return;
    }
    this.goTo(target);
    if (this.sheetEl) this.openSheet(target); // revisando: o card acompanha
  }

  /** Resumo do estado, para depuração. */
  diagnose(): string {
    const m = this.marks;
    return [
      `marcas: ${this.enabled ? "on" : "off"}`,
      `arquivo: ${this.lastPath ??"outside the repository / none"}`,
      m ? `base: ${m.base} | trechos: ${m.hunks.length}` : "no results",
      this.lastError ? `erro: ${this.lastError}` : "",
    ]
      .filter(Boolean)
      .join(" | ");
  }

  // ---------------------------------------------------------------
  // Ciclo: polling -> compara (debounce) -> render
  // ---------------------------------------------------------------
  private tick(): void {
    try {
      this.tickInner();
    } catch (e) {
      this.lastError = e instanceof Error ? e.message : String(e);
      if (!this.errorLogged) {
        this.errorLogged = true;
        // eslint-disable-next-line no-console
        console.error("[ChangeMarks] error in the cycle:", e);
      }
    }
  }

  private tickInner(): void {
    if (!this.enabled) return;
    const view: CMView | undefined = editorManager?.editor;
    const repo = this.getRepo();
    // Abas que não são de código (terminal, páginas) não têm EditorView com `dom`.
    if (!(view?.dom instanceof Element) || !repo) {
      this.detach();
      return;
    }
    if (view !== this.view || !view.dom.isConnected) this.attach(view);

    const file = editorManager.activeFile;
    const path = toRepoRelativeFilepath(file?.location ?? null, file?.filename ?? null, repo.dir);
    if (!path) {
      if (this.marks) {
        this.marks = null;
        this.scheduleRender();
      }
      this.lastPath = null;
      return;
    }

    // Recado do Changes: base certa + pular para a primeira mudança.
    const intent = takeOpenIntent(path);
    if (intent) {
      this.baseChoice.set(path, intent);
      this.pendingJump = path;
      this.lastDoc = null; // força recomparar
    }

    const doc = view.state.doc;
    if (path !== this.lastPath || doc !== this.lastDoc || repo.dir !== this.ctx?.dir) {
     /*eslint no-self-compare: "error"*/
      if (path !== this.lastPath && this.marks?.path !== path) {
        this.marks = null; // nada de marcas de outro arquivo
        this.closeSheet();
        this.scheduleRender();
      }
      this.lastPath = path;
      this.lastDoc = doc;
      this.scheduleCompute(repo, path);
    }

    if (++this.ticksSinceFp >= FP_CHECK_EVERY) {
      this.ticksSinceFp = 0;
      void this.checkFingerprint(repo, path);
    }
  }

  private scheduleCompute(repo: ChangeRepoLike, path: string): void {
    if (this.debounce) clearTimeout(this.debounce);
    this.debounce = setTimeout(() => void this.runCompute(repo, path), COMPUTE_DEBOUNCE_MS);
  }

  private recomputeNow(): void {
    const repo = this.getRepo();
    const path = this.lastPath;
    if (!repo || !path) return;
    if (this.debounce) clearTimeout(this.debounce);
    void this.runCompute(repo, path);
  }

  private getCtx(repo: ChangeRepoLike): { git: typeof git; fs: unknown; dir: string } {
    if (!this.ctx || this.ctx.dir !== repo.dir) {
      this.ctx = { git, fs: (window as unknown as { fs: unknown }).fs, dir: repo.dir };
      this.readBlob = createBlobReader(this.ctx);
      this.baseCache = null;
    }
    return this.ctx;
  }

  /** Detecta stage/commit/checkout: se mudou, descarta as bases e recompara. */
  private async checkFingerprint(repo: ChangeRepoLike, path: string): Promise<void> {
    if (this.fpInFlight || document.hidden) return;
    const cache = this.baseCache;
    if (!cache || cache.path !== path) return;
    this.fpInFlight = true;
    try {
      const fp = await baseFingerprint(this.getCtx(repo));
      if (!this.enabled || this.baseCache !== cache) return;
      if (fp !== cache.fp) {
        this.baseCache = null;
        void this.runCompute(repo, path);
      }
    } catch {
      /* sem leitura agora: tenta de novo no próximo ciclo */
    } finally {
      this.fpInFlight = false;
    }
  }

  private async runCompute(repo: ChangeRepoLike, path: string): Promise<void> {
    const view = this.view;
    if (!view || !this.enabled) return;
    const my = ++this.token;
    try {
      const ctx = this.getCtx(repo);

      let cache = this.baseCache;
      if (!cache || cache.path !== path || cache.dir !== repo.dir) {
        const [oids, fp] = await Promise.all([
          readBaseOids({ ...ctx, filepath: path }),
          baseFingerprint(ctx),
        ]);
        if (my !== this.token) return;
        cache = { dir: repo.dir, path, oids, fp };
        this.baseCache = cache;
      }

      const base = this.baseChoice.get(path) ?? "index";
      const oid = base === "index" ? cache.oids.index : cache.oids.head;

      let baseLines: string[] | null = null;
      if (oid && this.readBlob) {
        const bytes = await this.readBlob(oid);
        if (my !== this.token) return;
        if (!looksBinary(bytes)) baseLines = splitLines(decoder.decode(bytes));
      }

      // texto do editor no momento em que a comparação termina
      const doc = view.state.doc;
      if (!baseLines || doc.lines > MAX_LINES) {
        // sem base (arquivo novo/não rastreado), binário ou gigante: sem marcas
        this.marks = { path, base, hunks: [], baseLines: [], docLines: doc.lines };
      } else {
        const cur = splitLines(doc.toString());
        this.marks = {
          path,
          base,
          hunks: computeHunks(baseLines, cur),
          baseLines,
          docLines: cur.length,
        };
      }

      if (this.pendingJump === path) {
        this.pendingJump = null;
        const first = this.marks.hunks[0];
        if (first) this.goTo(first);
      }
    } catch (e) {
      if (my !== this.token) return;
      this.lastError = e instanceof Error ? e.message : String(e);
      // eslint-disable-next-line no-console
      console.warn("[ChangeMarks]", e);
      this.marks = null;
    }
    this.scheduleRender();
  }

  /** Move o cursor para o começo do trecho e o traz para o meio da tela. */
  private goTo(h: Hunk): void {
    const view = this.view;
    if (!view) return;
    const doc = view.state.doc;
    const line = Math.min(Math.max(h.start, 0), doc.lines - 1) + 1; // 1-based
    const pos = doc.line(line).from;
    const spec: Record<string, unknown> = { selection: { anchor: pos } };
    try {
      spec.effects = view.constructor.scrollIntoView(pos, { y: "center" });
    } catch {
      spec.scrollIntoView = true;
    }
    view.dispatch(spec);
  }

  // ---------------------------------------------------------------
  // DOM
  // ---------------------------------------------------------------
  private attach(view: CMView): void {
    this.detach();
    this.view = view;
    const host = view.dom as HTMLElement;
    if (getComputedStyle(host).position === "static") host.style.position = "relative";

    const gutter = document.createElement("div");
    gutter.className = "gl-chg-gutter";
    gutter.addEventListener("click", this.onGutterClick);
    host.appendChild(gutter);
    view.scrollDOM.addEventListener("scroll", this.onScroll, { passive: true });

    this.gutterEl = gutter;
    this.lastDoc = null; // força recomparar na view nova
  }

  private detach(): void {
    this.closeSheet();
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = 0;
    try {
      this.view?.scrollDOM?.removeEventListener("scroll", this.onScroll);
    } catch {
      /* view já descartada */
    }
    this.gutterEl?.removeEventListener("click", this.onGutterClick);
    this.gutterEl?.remove();
    this.gutterEl = null;
    this.view = null;
  }

  private scheduleRender(): void {
    if (this.rafId) return;
    this.rafId = requestAnimationFrame(() => this.render());
  }

  private render(): void {
    this.rafId = 0;
    const view = this.view;
    const gutter = this.gutterEl;
    if (!view || !gutter) return;
    gutter.replaceChildren();

    const m = this.marks;
    const doc = view.state.doc;
    // Texto mudou e a nova comparação ainda não chegou: não desenha (evita marcas deslocadas).
    if (!m || m.path !== this.lastPath || doc.lines !== m.docLines || m.hunks.length === 0) return;

    const hostRect = (view.dom as HTMLElement).getBoundingClientRect();
    const offset: number = view.documentTop - hostRect.top;
    const guttersEl = (view.dom as HTMLElement).querySelector(".cm-gutters") as HTMLElement | null;
    // Posição VISUAL da margem (ela é sticky; offsetLeft embute o scrollLeft).
    const gRect = guttersEl?.getBoundingClientRect();
    const gx = gRect ? gRect.left - hostRect.left : 0;
    const gw = gRect ? gRect.width : 0;
    gutter.style.left = gx + gw + 2 + this.getInnerShift() + "px";

    const n = doc.lines;
    const first = doc.lineAt(view.viewport.from).number - 1;
    const last = doc.lineAt(view.viewport.to).number - 1;

    const frag = document.createDocumentFragment();
    m.hunks.forEach((h, i) => {
      const removed = h.kind === "removed";
      // fora da área desenhada pelo CM6: nem calcula a posição
      if (removed ? h.start < first - 1 || h.start > last + 1 : h.end - 1 < first || h.start > last) return;

      let top: number;
      let height: number;
      if (removed) {
        const y =
          h.start < n
            ? view.lineBlockAt(doc.line(h.start + 1).from).top
            : view.lineBlockAt(doc.line(n).from).bottom;
        top = y + offset - 7;
        height = 14;
      } else {
        const t = view.lineBlockAt(doc.line(h.start + 1).from).top;
        const b = view.lineBlockAt(doc.line(h.end).from).bottom;
        top = t + offset;
        height = Math.max(2, b - t);
      }

      const el = document.createElement("div");
      el.className = `gl-chg-bar is-${h.kind}`;
      el.style.top = top + "px";
      el.style.height = height + "px";
      el.dataset.i = String(i);
      frag.appendChild(el);
    });
    gutter.appendChild(frag);
  }

  // ---------------------------------------------------------------
  // Card do trecho (toque na marca)
  // ---------------------------------------------------------------
  private describe(h: Hunk): string {
    const a = h.start + 1;
    const b = h.end;
    const range = a === b ? `Linha ${a}` : `Linhas ${a}–${b}`;
    if (h.kind === "added") return `${range} adicionada${a === b ? "" : "s"}`;
    if (h.kind === "modified") return `${range} modificada${a === b ? "" : "s"}`;
    const cnt = h.oldEnd - h.oldStart;
    const where = this.marks && h.start >= this.marks.docLines ? "no fim do arquivo" : `antes da linha ${a}`;
    return `${cnt} linha${cnt === 1 ? "" : "s"} removida${cnt === 1 ? "" : "s"} ${where}`;
  }

  private openSheet(h: Hunk): void {
    const view = this.view;
    const m = this.marks;
    if (!view || !m) return;
    this.closeSheet();

    // reaproveita o visual do card do blame
    const sheet = document.createElement("div");
    sheet.className = "gl-blame-sheet gl-chg-sheet";

    const title = document.createElement("h4");
    title.textContent = this.describe(h);
    const meta = document.createElement("p");
    meta.textContent = `Comparando com ${m.base === "index" ? "o index (falta dar stage)" : "o HEAD (não commitado)"}`;
    const head = createSheetHead(title, meta);
    sheet.append(head);
    void this.showAuthor(head);

    if (h.oldEnd > h.oldStart) {
      const old = m.baseLines.slice(h.oldStart, h.oldEnd);
      const shown = old.slice(0, OLD_PREVIEW_LINES);
      if (old.length > shown.length) shown.push(`… +${old.length - shown.length} linhas`);
      const pre = document.createElement("pre");
      pre.className = "gl-chg-old";
      pre.textContent = shown.join("\n"); // textContent: conteúdo do arquivo nunca vira HTML
      sheet.appendChild(pre);
    }

    const mk = (label: string, fn: () => void, cls = ""): HTMLButtonElement => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      if (cls) b.className = cls;
      b.addEventListener("click", fn);
      return b;
    }

    const nav = document.createElement("div");
    nav.className = "gl-row";
    nav.append(
      mk("‹ Anterior", () => this.jump(-1)),
      mk("Próximo ›", () => this.jump(1)),
    );
    const act = document.createElement("div");
    act.className = "gl-row";
    act.append(
      mk("Descartar trecho", () => this.discard(h), "gl-chg-danger"),
      mk(m.base === "index" ? "Base: HEAD" : "Base: index", () => {
        this.closeSheet();
        this.toggleBase();
      }),
      mk("Fechar", () => this.closeSheet()),
    );
    sheet.append(nav, act);

    (view.dom as HTMLElement).appendChild(sheet);
    this.sheetEl = sheet;
  }

  private closeSheet(): void {
    this.sheetEl?.remove();
    this.sheetEl = null;
  }

  /** Autor das mudanças ainda não commitadas = user.name/user.email do repo. */
  private async showAuthor(head: HTMLElement): Promise<void> {
    const repo = this.getRepo();
    if (!repo) return;
    try {
      const author = await new GitRepo(repo.dir).getAuthor();
      if (author && head.isConnected) {
        head.prepend(createAvatar(author.name, author.email));
      }
    } catch {
      /* sem autor configurado: o card segue sem foto */
    }
  }

  /** Devolve o trecho ao que está na base. É uma edição comum: o desfazer do editor volta. */
  private discard(h: Hunk): void {
    const view = this.view;
    const m = this.marks;
    if (!view || !m) return;
    const doc = view.state.doc;
    if (doc.lines !== m.docLines) {
      toast("Aguarde a atualização das marcas", 1500);
      return;
    }
    const cur = splitLines(doc.toString());
    const e = revertEdit(cur, m.baseLines, h);
    this.closeSheet();
    view.dispatch({ changes: { from: e.from, to: e.to, insert: e.insert } });
    toast("Trecho descartado (desfazer volta atrás)", 2200);
  }
}
