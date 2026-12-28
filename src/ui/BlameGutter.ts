// ui/BlameGutter.ts
//
// Blame visual dentro do editor CM6 do Acode (estilo Git Blame Lens):
//  - barras na margem, uma por bloco de commit, coloridas pela idade;
//  - barras do mesmo commit do cursor brilham;
//  - "pill" no fim da linha do cursor: autor • tempo • mensagem;
//  - toque numa barra abre um card com os detalhes do commit.
//
// Sem dependência de @codemirror: usa só a `view` entregue por
// editorManager.editor (state.doc, lineBlockAt, coordsAtPos, dispatch) e
// elementos DOM sobrepostos. Assim não duplica o CM6 no bundle e, como o
// os outros tiles do plugin, sobrevive à recriação da EditorView (o polling detecta a
// view nova e reanexa).

/**
 * TODO CLAUDE Infomaçoes para o usuario em inglẽs
 *
 */

import * as git from "isomorphic-git";
import { BlameService } from "../core/blame/BlameService";
import { createCachedGitSource } from "../core/blame/gitSource";
import { BlameError } from "../core/blame/types";
import type { BlameResult } from "../core/blame/types";
import {
  ageColor,
  ageRatio,
  blockAt,
  blockIndexAt,
  neighborBlock,
  relativeTime,
  UNCOMMITTED_COLOR,
} from "../core/blame/format";
import { toRepoRelativeFilepath } from "../utils/repoPath";
import { placePill } from "../core/blame/pillPlacement";
import { createAvatar, createSheetHead } from "./avatar";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type CMView = any;

export interface BlameRepoLike {
  dir: string;
}

export interface BlameAppearance {
  /** left = borda esquerda da margem; inner = entre a margem e o código; off = sem mensagembarras */
  gutter: "left" | "inner" | "off";
  /** texto autor • tempo • mensagem no fim da linha do cursor */
  inline: boolean;
}

export interface BlameControllerOptions {
  getRepo: () => BlameRepoLike | null;
  ignoreWhitespace?: boolean;
  /** lido a cada render: permite mudar a aparência sem recriar o controller */
  getAppearance?: () => BlameAppearance;
}

const POLL_MS = 250;
const BLAME_DEBOUNCE_MS = 350;
const HEAD_CHECK_EVERY = 12; // ticks do polling (~3 s)
// Estilos: src/css/components/_blame.scss (carregado via main.scss).

export class BlameController {
  private getRepo: () => BlameRepoLike | null;
  private ignoreWhitespace: boolean;
  private getAppearance: () => BlameAppearance;

  private enabled = false;
  private timer: ReturnType<typeof setInterval> | null = null;
  private debounce: ReturnType<typeof setTimeout> | null = null;
  private rafId = 0;
  private token = 0;

  private view: CMView | null = null;
  private gutterEl: HTMLElement | null = null;
  private pillEl: HTMLElement | null = null;
  private sheetEl: HTMLElement | null = null;

  private service: BlameService | null = null;
  private serviceDir: string | null = null;

  private result: BlameResult | null = null;
  private resultPath: string | null = null;
  private lastDoc: unknown = null;
  private lastPath: string | null = null;
  private lastCursorLine = -1;
  private lastHeadOid: string | null = null;
  private headCheckInFlight = false;
  private ticksSinceHeadCheck = 0;
  private lastError = "";
  private errorLogged = false;

  private onScroll = (): void => this.scheduleRender();
  private onGutterClick = (ev: Event): void => {
    const bar = (ev.target as HTMLElement).closest?.(
      ".gl-blame-bar",
    ) as HTMLElement | null;
    if (!bar || !this.result) return;
    const start = Number(bar.dataset.start);
    const block = this.result.blocks.find((b) => b.start === start);
    if (block) this.openSheet(block.start);
  }

  constructor(options: BlameControllerOptions) {
    this.getRepo = options.getRepo;
    this.ignoreWhitespace = !!options.ignoreWhitespace;
    this.getAppearance =
      options.getAppearance ?? (() => ({ gutter: "left", inline: true }));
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
    this.result = null;
    this.resultPath = null;
    this.lastPath = null;
    this.lastHeadOid = null;
    this.ticksSinceHeadCheck = 0;
    this.lastDoc = null;
    this.detach();
  }

  toggle(): boolean {
    if (this.enabled) this.stop();
    else this.start();
    return this.enabled;
  }

  /**
   * Força um novo blame do arquivo ativo (ex.: logo depois de um commit feito
   * pelo plugin). Não apaga o resultado atual: as barras continuam na tela
   * até o novo blame chegar.
   */
  refresh(): void {
    this.lastDoc = null; // o próximo tick agenda o blame
    this.lastError = "";
  }

  /** Redesenha com a aparência atual (chamado quando uma setting muda). */
  redraw(): void {
    this.scheduleRender();
  }

  /** Pula o cursor para o próximo (1) ou anterior (-1) bloco de commit. */
  jumpBlock(dir: 1 | -1): void {
    const view = this.view;
    const res = this.result;
    if (!view || !res) return;
    const doc = view.state.doc;
    if (doc.lines !== res.lines.length) return;
    const line0 = doc.lineAt(view.state.selection.main.head).number - 1;
    const nb = neighborBlock(res.blocks, line0, dir);
    if (!nb) {
      window.toast?.(dir === 1 ? "Último bloco" : "Primeiro bloco", 1200);
      return;
    }
    view.dispatch({
      selection: { anchor: doc.line(nb.start + 1).from },
      scrollIntoView: true,
    });
  }

  // ---------------------------------------------------------------
  // Ciclo: polling -> blame (debounce) -> render
  // ---------------------------------------------------------------
  /** Resumo do estado, para o comando "GitLens: Blame Diagnose". */
  diagnose(): string {
    let view: CMView | undefined;
    let file: { location?: string; filename?: string } | null | undefined;
    try {
      view = editorManager?.editor;
      file = editorManager?.activeFile;
    } catch {
      /* editorManager indisponível */
    }
    const repo = this.getRepo();
    const path = repo
      ? toRepoRelativeFilepath(file?.location ?? null, file?.filename ?? null, repo.dir)
      : null;
    return [
      `ligado: ${this.enabled ? "sim" : "não"}`,
      `editor: ${view ? "ok" : "não"}`,
      `repo: ${repo ? repo.dir : "não detectado"}`,
      `arquivo: ${path ?? "fora do repo / nenhum"}`,
      `blame: ${this.result ? this.result.blocks.length + " blocos" : "sem resultado"}`,
      this.lastError ? `erro: ${this.lastError}` : "",
    ]
      .filter(Boolean)
      .join(" | ");
  }

  private tick(): void {
    try {
      this.tickInner();
    } catch (e) {
      this.lastError = e instanceof Error ? e.message : String(e);
      if (!this.errorLogged) {
        this.errorLogged = true;
        console.error("[Blame] erro no ciclo:", e);
      }
    }
  }

  private tickInner(): void {
    if (!this.enabled) return;
    const view: CMView | undefined = editorManager?.editor;
    const repo = this.getRepo();
    // Em abas que não são de código (terminal, páginas), editorManager.editor
    // pode não ser uma EditorView: sem `dom`, getComputedStyle() lança.
    if (!(view?.dom instanceof Element) || !repo) {
      this.detach();
      return;
    }
    if (view !== this.view || !view.dom?.isConnected) this.attach(view);

    const file = editorManager.activeFile;
    const path = toRepoRelativeFilepath(
      file?.location ?? null,
      file?.filename ?? null,
      repo.dir,
    );
    if (!path) {
      if (this.result) {
        this.result = null;
        this.resultPath = null;
        this.scheduleRender();
      }
      this.lastPath = null;
      return;
    }

    const doc = view.state.doc;
    if (
      path !== this.lastPath ||
      doc !== this.lastDoc ||
      repo.dir !== this.serviceDir
    ) {
      this.lastPath = path;
      this.lastDoc = doc;
      this.scheduleBlame(repo, path);
    }

    if (++this.ticksSinceHeadCheck >= HEAD_CHECK_EVERY) {
      this.ticksSinceHeadCheck = 0;
      void this.checkHead(repo);
    }

    const line = doc.lineAt(view.state.selection.main.head).number;
    if (line !== this.lastCursorLine) {
      this.lastCursorLine = line;
      this.scheduleRender();
    }
  }

  /**
   * Detecta commit/checkout/pull comparando o oid do HEAD (barato: lê só
   * .git/HEAD e a ref). O HeadWatcher não serve aqui: ele só enxerga troca de
   * branch, não um commit novo na mesma branch.
   */
  private async checkHead(repo: BlameRepoLike): Promise<void> {
    if (this.headCheckInFlight || document.hidden) return;
    this.headCheckInFlight = true;
    try {
      const oid = await this.getService(repo).headOid();
      if (!this.enabled) return;
      const changed = this.lastHeadOid !== null && oid !== this.lastHeadOid;
      this.lastHeadOid = oid;
      if (changed) this.refresh();
    } catch {
      /* HEAD ilegível agora: tenta de novo no próximo ciclo, sem alarde */
    } finally {
      this.headCheckInFlight = false;
    }
  }

  private scheduleBlame(repo: BlameRepoLike, path: string): void {
    if (this.resultPath !== path) {
      this.result = null; // não desenha o blame de outro arquivo
      this.resultPath = path;
      this.scheduleRender();
    }
    if (this.debounce) clearTimeout(this.debounce);
    this.debounce = setTimeout(() => void this.runBlame(repo, path), BLAME_DEBOUNCE_MS);
  }

  private getService(repo: BlameRepoLike): BlameService {
    if (!this.service || this.serviceDir !== repo.dir) {
      this.service = new BlameService(
        createCachedGitSource({
          git,
          fs: (window as unknown as { fs: unknown }).fs,
          dir: repo.dir,
        }),
        { ignoreWhitespace: this.ignoreWhitespace },
      );
      this.serviceDir = repo.dir;
    }
    return this.service;
  }

  private async runBlame(repo: BlameRepoLike, path: string): Promise<void> {
    const view = this.view;
    if (!view || !this.enabled) return;
    const my = ++this.token;
    try {
      const text: string = view.state.doc.toString();
      const res = await this.getService(repo).get(path, { workingText: text });
      if (my !== this.token) return;
      this.result = res;
      this.resultPath = path;
    } catch (e) {
      if (my !== this.token) return;
      // Arquivo untracked / sem histórico: silencioso. Outros erros: só log,
      // sem retry (o próximo blame só roda quando o arquivo ou o texto mudar).
      if (!(e instanceof BlameError)) console.warn("[Blame]", e);
      this.lastError = e instanceof Error ? e.message : String(e);
      this.result = null;
    }
    this.scheduleRender();
  }

  // ---------------------------------------------------------------
  // DOM
  // ---------------------------------------------------------------
  private attach(view: CMView): void {
    this.detach();
    this.view = view;
    const host = view.dom as HTMLElement;







    
    
    if (getComputedStyle(host).position === "static") {
      host.style.position = "relative";
    }

    const gutter = document.createElement("div");
    gutter.className = "gl-blame-gutter";
    gutter.addEventListener("click", this.onGutterClick);
    const pill = document.createElement("div");
    pill.className = "gl-blame-pill";

    host.append(gutter, pill);
    view.scrollDOM.addEventListener("scroll", this.onScroll, { passive: true });

    this.gutterEl = gutter;
    this.pillEl = pill;
    this.lastDoc = null; // força novo blame na view nova
    this.lastCursorLine = -1;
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
    this.pillEl?.remove();
    this.gutterEl = null;
    this.pillEl = null;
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
    const pill = this.pillEl;
    if (!view || !gutter || !pill) return;

    const res = this.result;
    const doc = view.state.doc;
    gutter.replaceChildren();
    pill.style.display = "none";
    const ap = this.getAppearance();
    const drawBars = ap.gutter !== "off";
    // Texto mudou e o novo blame ainda não chegou: não desenha (evita barras deslocadas).
    if (!res || doc.lines !== res.lines.length) return;

    const hostRect = (view.dom as HTMLElement).getBoundingClientRect();
    const offset: number = view.documentTop - hostRect.top;
    const guttersEl = (view.dom as HTMLElement).querySelector(
      ".cm-gutters",
    ) as HTMLElement | null;
    // "left": no começo da margem, antes dos números (nada tocável ali).
    // "inner": logo depois da margem, no respiro antes do código.
    // Em nenhum caso fica sobre as setas de dobrar escopo.
    // Posição VISUAL do gutter (que é sticky): offsetLeft embute o scrollLeft
    // e empurrava as barras para o meio da tela ao rolar na horizontal.
    const gRect = guttersEl?.getBoundingClientRect();
    const gx = gRect ? gRect.left - hostRect.left : 0;
    const gw = gRect ? gRect.width : 0;
    gutter.style.left = (ap.gutter === "inner" ? gx + gw + 2 : gx) + "px";

    const first = doc.lineAt(view.viewport.from).number - 1;
    const last = doc.lineAt(view.viewport.to).number - 1;
    const cursorLine0 = doc.lineAt(view.state.selection.main.head).number - 1;
    const cur = blockAt(res.blocks, cursorLine0);

    const frag = document.createDocumentFragment();
    let i = drawBars
      ? Math.max(0, blockIndexAt(res.blocks, first))
      : res.blocks.length;
    for (; i < res.blocks.length; i++) {
      const b = res.blocks[i];
      if (b.start > last) break;
      const top = view.lineBlockAt(doc.line(b.start + 1).from).top + offset;
      const bottom = view.lineBlockAt(doc.line(b.end).from).bottom + offset;
      const commit = b.oid ? res.commits[b.oid] : null;

      const el = document.createElement("div");
      el.className = "gl-blame-bar";
      el.style.top = top + "px";
      el.style.height = Math.max(2, bottom - top) + "px";
      el.style.setProperty(
        "--gl-c",
        commit ? ageColor(ageRatio(commit.timestamp)) : UNCOMMITTED_COLOR,
      );
      if (cur && b.oid && cur.oid === b.oid) el.classList.add("is-active");
      el.dataset.start = String(b.start);
      frag.appendChild(el);
    }
    gutter.appendChild(frag);

    // Blame inline no fim da linha do cursor
    if (!cur || !ap.inline) return;
    const commit = cur.oid ? res.commits[cur.oid] : null;
    pill.textContent = commit
      ? `${commit.authorName} • ${relativeTime(commit.timestamp)} • ${commit.summary}`
      : "Não commitado";
    const line = doc.line(cursorLine0 + 1);
    // Posição pelo bloco da linha (estável); coordsAtPos sozinho erra em linha vazia.
    const contentDom = view.contentDOM as HTMLElement | undefined;
    const contentLeft = contentDom
      ? contentDom.getBoundingClientRect().left +
        (parseFloat(getComputedStyle(contentDom).paddingLeft) || 0)
      : hostRect.left;
    const place = placePill({
      block: view.lineBlockAt(line.from),
      documentTop: view.documentTop,
      hostLeft: hostRect.left,
      hostTop: hostRect.top,
      hostWidth: hostRect.width,
      coords: view.coordsAtPos(line.to, -1) ?? null,
      contentLeft,
      lineEmpty: line.length === 0,
      lineHeight: view.defaultLineHeight || 20,
    });
    if (!place) return;
    pill.style.left = place.left + "px";
    pill.style.top = place.top + "px";
    pill.style.maxWidth = place.maxWidth + "px";
    pill.style.height = place.height + "px";
    pill.style.display = "block";
  }

  // ---------------------------------------------------------------
  // Card de detalhes (toque na barra)
  // ---------------------------------------------------------------
  private openSheet(blockStart: number): void {
    const view = this.view;
    const res = this.result;
    if (!view || !res) return;
    const block = res.blocks.find((b) => b.start === blockStart);
    if (!block) return;
    this.closeSheet();

    const commit = block.oid ? res.commits[block.oid] : null;
    const sheet = document.createElement("div");
    sheet.className = "gl-blame-sheet";

    const title = document.createElement("h4");
    const meta = document.createElement("p");
    const body = document.createElement("p");

    if (commit) {
      title.textContent = commit.summary || "(no message)";
      meta.textContent = `${commit.authorName} • ${commit.shortOid} • ${relativeTime(
        commit.timestamp,
      )} (${new Date(commit.timestamp * 1000).toLocaleString("pt-BR")})`;
      const rest = commit.message.split("\n").slice(1).join("\n").trim();
      body.textContent = rest;
      body.hidden = !rest;
    } else {
      title.textContent = "Lines not yet committed";
      meta.textContent = `Linhas ${block.start + 1}–${block.end}`;
      body.hidden = true;
    }
    const head = createSheetHead(title, meta);
    if (commit) head.prepend(createAvatar(commit.authorName, commit.authorEmail));
    sheet.append(head, body);

    if (res.truncated) {
      const note = document.createElement("p");
      note.textContent = "Limited history: the age may be greater than what is shown.";
      sheet.appendChild(note);
    }

    const row = document.createElement("div");
    row.className = "gl-row";
    const mk = (label: string, fn: () => void): HTMLButtonElement => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", fn);
      return b;
    };
    row.append(
      mk("‹ Previous", () => {
        this.closeSheet();
        this.jumpBlock(-1);
      }),
      mk("Next ›", () => {
        this.closeSheet();
        this.jumpBlock(1);
      }),
      mk("Close", () => this.closeSheet()),
    );
    sheet.appendChild(row);

    (view.dom as HTMLElement).appendChild(sheet);
    this.sheetEl = sheet;
  }

  private closeSheet(): void {
    this.sheetEl?.remove();
    this.sheetEl = null;
  }
}
