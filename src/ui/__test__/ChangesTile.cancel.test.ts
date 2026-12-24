// src/ui/__test__/ChangesTile.cancel.test.ts
//
// Trava a regressão do token de cancelamento no mountChangesTiles.
//
// ── Cenário 1 (bug original, log de 15s em produção) ──────────────
//   reload() em voo → usuário troca de pasta → unsubscribe() no tile
//   antigo → status() demora 15s → rejeita (timeout SAF).
//   Sem o token: console.error com path do repo ANTIGO + renderFull
//   no DOM morto. Com o token: descarte silencioso.
//
// ── Cenário 2 (guard inFlight/pending) ─────────────────────────────
//   reload() 2x rápido. O guard NÃO dispara dois status() concorrentes
//   — o segundo reload() só marca `pending = true` e roda DEPOIS que o
//   primeiro terminar. O teste verifica essa serialização (era o que
//   o comentário original do stub descrevia errado: "first lento, second
//   rápido, só o segundo renderiza" — não é o que acontece, porque o
//   segundo nem chega a chamar status() enquanto o primeiro está vivo).
//
// ── Cenário 3 (rejeição obsoleta não loga) ─────────────────────────
//   A parte mais valiosa do token: matar o console.error espúrio.
//   Este é o bug REAL que motivou o token (não o render em DOM morto,
//   que é barato e não aparece em log nenhum).

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { mountChangesTiles } from "../ChangesTile";
import type { RawFileStatus } from "../../core/git/gitRepo";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Promise com resolve/reject manuais — pra controlar a ordem dos awaits. */
function deferred<T>() {
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  let resolve!: (v: T) => void;
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  let reject!: (e: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

/** Fake mínimo de Tile: só o que mountChangesTiles realmente chama. */
function makeFakeTile() {
  const setContent = vi.fn();
  const setBadge = vi.fn();
  const setMenu = vi.fn();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { setContent, setBadge, setMenu } as any;
}

/** Linha de status com defaults sensatos — cada teste sobrescreve o que importa. */
function row(overrides: Partial<RawFileStatus> & { filepath: string }): RawFileStatus {
  return {
    key: "M",
    unstaged: true,
    staged: false,
    workdir: 2,
    head: 1,
    ...overrides,
  } as RawFileStatus;
}

/** Flush de microtasks: deixa qualquer await pendente resolver. */
const flush = () => new Promise<void>((r) => setTimeout(r, 0));

// ---------------------------------------------------------------------------
// Suite
// ---------------------------------------------------------------------------

describe("mountChangesTiles — token de cancelamento", () => {
  let changesTile: ReturnType<typeof makeFakeTile>;
  let stagedTile: ReturnType<typeof makeFakeTile>;
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    // Globais que ChangesTile.ts toca no import ou no mount.
    // getFileIconClass() chama acode.require('helpers') — devolve algo
    // inofensivo. editorManager.on é chamado por wireSaveListener().
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (globalThis as any).acode = {
      require: () => ({ getIconForFile: () => "icon-file" }),
    };
    (globalThis as any).editorManager = {
      on: vi.fn(),
      off: vi.fn(),
    };
    (globalThis as any).window = globalThis;
    (globalThis as any).confirm = () => true;

    changesTile = makeFakeTile();
    stagedTile = makeFakeTile();
    consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    delete (globalThis as any).acode;
    delete (globalThis as any).editorManager;
  });

  // -------------------------------------------------------------------------
  // Cenário 1 — bug original (log espúrio do repo antigo após teardown)
  // -------------------------------------------------------------------------

  it("rejeição obsoleta após unsubscribe() NÃO loga console.error", async () => {
    const statusCall = deferred<RawFileStatus[]>();
    const repo = {
      dir: "/repo/old",
      status: vi.fn().mockReturnValue(statusCall.promise),
      statusOne: vi.fn(),
    } as any;

    const handle = mountChangesTiles(changesTile, stagedTile, repo, null);

    // mountChangesTiles dispara um reload() no final — deixa ele começar.
    await flush();
    expect(repo.status).toHaveBeenCalledTimes(1);

    // Usuário troca de pasta: teardown do tile antigo.
    handle.unsubscribe();

    // Só AGORA a IPC do repo antigo rejeita (timeout de 15s do SAF).
    statusCall.reject(new Error("SAF timeout — repo antigo"));
    await flush();

    // Sem o token: este console.error apareceria com o path do repo ANTIGO
    // e confundiria o diagnóstico do bug do .git (relato de produção).
    expect(consoleErrorSpy).not.toHaveBeenCalled();

    // E o tile morto não foi redesenhado com a tela de erro.
    // (setContent FOI chamado 1x no início do reload, com o loading —
    //  mas não deve ter sido chamado de novo com renderError.)
    const errorRenders = changesTile.setContent.mock.calls.filter(([el]: any) =>
      el?.className?.includes?.("gl-changes-error"),
    );
    expect(errorRenders).toHaveLength(0);
  });

  it("resposta obsoleta após unsubscribe() é descartada (sem renderFull)", async () => {
    const statusCall = deferred<RawFileStatus[]>();
    const repo = {
      dir: "/repo/old",
      status: vi.fn().mockReturnValue(statusCall.promise),
      statusOne: vi.fn(),
    } as any;

    const handle = mountChangesTiles(changesTile, stagedTile, repo, null);
    await flush();

    // Conta quantas vezes setContent foi chamado ANTES do unsubscribe
    // (loading inicial). Depois do unsubscribe, o número não pode crescer.
    const contentCallsBefore = changesTile.setContent.mock.calls.length;
    const badgeCallsBefore = changesTile.setBadge.mock.calls.length;

    handle.unsubscribe();

    statusCall.resolve([row({ filepath: "a.txt" })]);
    await flush();
    await flush(); // dá tempo do .finally() + eventual pending rodar

    expect(changesTile.setContent.mock.calls.length).toBe(contentCallsBefore);
    expect(changesTile.setBadge.mock.calls.length).toBe(badgeCallsBefore);
    // E o repo não foi consultado de novo (sem reload em cascata).
    expect(repo.status).toHaveBeenCalledTimes(1);
  });

  // -------------------------------------------------------------------------
  // Cenário 2 — guard inFlight/pending (o que o stub descrevia errado)
  // -------------------------------------------------------------------------

  it("reload() concorrente é serializado: o segundo vira 'pending', não dispara status() em paralelo", async () => {
    const first = deferred<RawFileStatus[]>();
    const second = deferred<RawFileStatus[]>();

    const repo = {
      dir: "/repo",
      status: vi
        .fn()
        // #1: disparado por mountChangesTiles no final do mount.
        .mockReturnValueOnce(Promise.resolve([]))
        // #2: primeiro reload() do teste.
        .mockReturnValueOnce(first.promise)
        // #3: reload() re-disparado pelo pending no finally do #2.
        .mockReturnValueOnce(second.promise),
      statusOne: vi.fn(),
    } as any;

    const handle = mountChangesTiles(changesTile, stagedTile, repo, null);

    // Espera o reload() do mount terminar (mock já resolved, só falta o microtask).
    await flush();
    expect(repo.status).toHaveBeenCalledTimes(1);

    // Agora dois reload() em sequência rápida.
    handle.reload(); // dispara first — inFlight = true, token = 2
    handle.reload(); // inFlight ainda true → só marca pending, NÃO chama status()

    // A prova da serialização: o segundo reload() NÃO disparou um novo status().
    expect(repo.status).toHaveBeenCalledTimes(2);

    // Libera o primeiro.
    first.resolve([row({ filepath: "first.txt" })]);
    await flush();
    await flush(); // dá tempo do finally() rodar e disparar o pending

    // Só AGORA o terceiro status() foi chamado, pelo reload() do pending.
    expect(repo.status).toHaveBeenCalledTimes(3);

    // Libera o segundo.
    second.resolve([]);
    await flush();
  });

  // -------------------------------------------------------------------------
  // Cenário 3 — sanity: caminho feliz ainda renderiza
  // -------------------------------------------------------------------------

  it("caminho feliz: resposta atual é renderizada (baseline — garante que o token não é over-aggressive)", async () => {
    const statusCall = deferred<RawFileStatus[]>();
    const repo = {
      dir: "/repo",
      status: vi.fn().mockReturnValue(statusCall.promise),
      statusOne: vi.fn(),
    } as any;

    mountChangesTiles(changesTile, stagedTile, repo, null);
    await flush();

    statusCall.resolve([row({ filepath: "a.txt", unstaged: true, staged: true })]);
    await flush();

    // renderFull chamou setContent em ambas as tiles com os wrappers
    // das seções (não com loading, não com error).
    const renderedKinds = changesTile.setContent.mock.calls
      .map(([el]: any) => el?.className)
      .filter(Boolean);
    expect(renderedKinds).toContain("gl-changes");

    // E o badge foi setado (a.txt está em unstaged).
    expect(changesTile.setBadge).toHaveBeenCalledWith("1");

    // stagedStore recebeu a linha staged.
    // (acesso via handle se quiser expandir depois)
  });
});