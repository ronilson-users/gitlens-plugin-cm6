// src/Fs/__teste__/wrapCallback.test.ts
//
// Testa wrapCallback DIRETO (não via FileSystem.readFile), porque:
//   1) FileSystem.readFile exige callback na assinatura — chamar "sem
//      callback" pela porta da frente é uso inválido, e a rejeição vira
//      unhandled rejection que o Vitest NÃO reprova.
//   2) Importar FileSystem.ts puxa PromiseFs.ts, que toca `acode` no topo
//      do módulo — exige mock de globals só pra avaliar o módulo.
// Testando a função pura, isolamos o comportamento do Bug B sem ruído.
//
// POR QUE O TESTE TEXTUAL (2a) EXISTE:
//   O `just-once` engole a exceção do callback interno — `originalCb(...)`
//   sem o `?.` NÃO propaga pra fora do `once()`, então
//   `expect(() => resolve()).not.toThrow()` passa mesmo com o Bug B vivo.
//   O único jeito de travar a correção de forma confiável é checar a
//   fonte. Feio, mas funciona — e é o teste que teria pegado o bug quando
//   `expect(...).not.toThrow()` passou por engano.

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// Import dinâmico: evita hoisting e o ReferenceError de `acode`.
// wrapCallback não depende de acode, mas o módulo FileSystem.ts importa
// PromiseFs.ts no topo, que avalia `acode.require(...)` em escopo de módulo.
async function loadWrapCallback() {
  (globalThis as any).acode = {
    require: () => vi.fn(() => ({ exists: vi.fn(async () => false) })),
  };
  vi.resetModules();
  const mod = await import("../FileSystem");
  return mod.wrapCallback;
}

let errSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  // wrapCallback loga todo erro capturado — silencia pra não poluir a
  // saída do Vitest (e pra podermos inspecionar o que foi logado no 2c).
  errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  errSpy.mockRestore();
});

describe("wrapCallback — Bug B (callback opcional)", () => {

  it("reject() COM callback entrega (err)", async () => {
    const wrapCallback = await loadWrapCallback();
    const cb = vi.fn();
    const [, reject] = wrapCallback(cb);

    const err = new Error("boom");
    reject(err);
    expect(cb).toHaveBeenCalledWith(err);
  });

  // (2c) SEM callback + reject: não pode estourar nem rejeitar. O
  // console.error interno prova que o erro chegou no once() e foi
  // processado — sem o `?.`, isso teria estourado no just-once.
  it("reject() SEM callback: processa erro sem estourar", async () => {
    const wrapCallback = await loadWrapCallback();
    const [, reject] = wrapCallback(undefined, undefined);

    let caught: unknown = null;
    try {
      const r = reject(new Error("boom"));
      if (r && typeof (r as any).then === "function") {
        await (r as Promise<unknown>).catch((e) => { caught = e; });
      }
    } catch (e) {
      caught = e;
    }

    expect(caught).toBeNull();
    // O console.error do wrapCallback rodou → o callback foi exercido.
    expect(errSpy).toHaveBeenCalled();
  });

  it("resolve() SEM callback: processa sucesso sem estourar", async () => {
    const wrapCallback = await loadWrapCallback();
    const [resolve] = wrapCallback(undefined, undefined);

    let caught: unknown = null;
    try {
      const r = resolve("dados");
      if (r && typeof (r as any).then === "function") {
        await (r as Promise<unknown>).catch((e) => { caught = e; });
      }
    } catch (e) {
      caught = e;
    }

    expect(caught).toBeNull();
    // Nesse caminho não há erro → console.error NÃO deve ter rodado.
    expect(errSpy).not.toHaveBeenCalled();
  });
});