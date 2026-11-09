// src/Fs/__teste__/PromiseFs.timeout.test.ts
//
// Cobre a ÚNICA parte de PromiseFs.ts que não tinha teste: o Proxy com
// Promise.race + timeout de 15s em fileSystem(). Essa é a rede de
// segurança que impede uma IPC nativa presa de pendurar o app pra
// sempre — e é justamente o comportamento que resolveu o bug do
// "Trocando para master..." (ver comentário grande em PromiseFs.ts).
//
// POR QUE ESSE TESTE É CHATO DE ESCREVER (e por isso não existia):
//   1) FS_CALL_TIMEOUT_MS = 15_000 é hardcoded e não exportado — sem
//      fake timers, cada caso levaria 15s reais.
//   2) fileSystem() também não é exportada — só dá pra exercitá-la
//      indiretamente, via um método público do PromiseFs.
//   3) PromiseFs.ts avalia `acode.require('fsOperation')` NO TOPO do
//      módulo — globalThis.acode precisa existir ANTES do import.
//   4) rawFileSystem é capturado UMA VEZ no topo. Mockar acode depois
//      do import não adianta; tem que ser antes + vi.resetModules().
//   5) O setTimeout do Promise.race NÃO é cancelado quando a promise
//      original resolve — com fake timers isso deixa timers pendentes
//      que o Vitest pode acusar como open handle. Daí o
//      vi.clearAllTimers() no afterEach.

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const PROJECT_ROOT = "/AcodeC/OS_TOP/gitlens-acode-tscm6";

/**
 * Mock do fsOperation: recebe a URI e devolve um objeto com os métodos
 * que PromiseFs usa. `behavior` decide como cada método responde —
 * resolve, rejeita, ou NUNCA responde (o caso da IPC presa).
 */
type Behavior = "resolve" | "reject" | "hang";

function makeFsOperationMock(behavior: Behavior) {
  const calls: string[] = [];

  const never = () => new Promise<never>(() => {}); // IPC presa: nunca resolve nem rejeita

  const respond = (value: any) => {
    if (behavior === "hang") return never();
    if (behavior === "reject") return Promise.reject(new Error("boom nativo"));
    return Promise.resolve(value);
  };

  const factory = vi.fn((uri: string) => {
    calls.push(uri);
    return {
      exists: vi.fn(async () => {
        if (behavior === "hang") return never();
        if (behavior === "reject") throw new Error("boom nativo");
        return true;
      }),
      stat: vi.fn(async () => {
        if (behavior === "hang") return never();
        return {
          name: "x",
          url: uri,
          isFile: true,
          isDirectory: false,
          isLink: false,
          size: 10,
          modifiedDate: Date.now(),
          canRead: true,
          canWrite: true,
        };
      }),
      readFile: vi.fn(() => respond(new ArrayBuffer(4))),
      writeFile: vi.fn(() => respond(undefined)),
      delete: vi.fn(() => respond(undefined)),
      lsDir: vi.fn(() => respond([])),
      createFile: vi.fn(() => respond(`${uri}::novo`)),
      createDirectory: vi.fn(() => respond(`${uri}::nova`)),
      renameTo: vi.fn(() => respond(undefined)),
    };
  });

  return { factory, calls };
}

/**
 * Importa PromiseFs com acode já mockado. Sempre chamar vi.resetModules()
 * antes pra forçar o topo do módulo a reavaliar `acode.require(...)`.
 */
async function loadPromiseFs(behavior: Behavior) {
  const { factory, calls } = makeFsOperationMock(behavior);
  (globalThis as any).acode = {
    require: (name: string) => (name === "fsOperation" ? factory : undefined),
  };
  vi.resetModules();
  const mod = await import("../PromiseFs");
  return { PromiseFs: mod.PromiseFs, calls };
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("Path_ProjectRoot", PROJECT_ROOT);
  // Fake timers ANTES de qualquer coisa que agende setTimeout — no caso,
  // o Promise.race dentro de fileSystem().
  vi.useFakeTimers();
});

afterEach(() => {
  // O setTimeout do race NÃO é cancelado quando a promise original
  // resolve — sem limpar, sobram timers pendentes.
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("fileSystem() — timeout de IPC nativa presa", () => {

  it("método que NUNCA responde rejeita após o timeout (não pende pra sempre)", async () => {
    const { PromiseFs, calls } = await loadPromiseFs("hang");
    const fs = new PromiseFs();

    // readdir chama _stat() → fileSystem(uri).exists() → que aqui pendura.
    const p = fs.readdir(`${PROJECT_ROOT}/src`);

    // Deixa a microtask rodar pra chegar no Promise.race e agendar o timer.
    await vi.advanceTimersByTimeAsync(0);

    // Antes do timeout: ainda pendente (é esse o comportamento que o bug
    // do "Trocando para master..." mostrava — sem rejeição, o chamador
    // espera pra sempre).
    let settled = false;
    p.finally(() => { settled = true; });
    await vi.advanceTimersByTimeAsync(14_999);
    expect(settled).toBe(false);

    // Atravessa o limite: a Promise.race rejeita sozinha.
    await vi.advanceTimersByTimeAsync(1);
    await expect(p).rejects.toThrow(/Tempo esgotado/);
    expect(settled).toBe(true);
    // Sanidade: a URI foi de fato construída (o pathToUri não engoliu o path).
    expect(calls.some((u) => u.includes("primary:"))).toBe(true);
  });

  it("a mensagem de erro identifica método e uri (é isso que permitiu achar o SecurityException)", async () => {
    const { PromiseFs } = await loadPromiseFs("hang");
    const fs = new PromiseFs();

    const p = fs.readdir(`${PROJECT_ROOT}/src`);
    await vi.advanceTimersByTimeAsync(0);
    await vi.advanceTimersByTimeAsync(15_000);

    await expect(p).rejects.toThrow(
      /exists\(\) em uri="content:\/\/com\.android\.externalstorage\.documents\//
    );
  });

  it("método que RESOLVE dentro do prazo não é afetado pelo timeout", async () => {
    const { PromiseFs } = await loadPromiseFs("resolve");
    const fs = new PromiseFs();

    const p = fs.createFile(`${PROJECT_ROOT}/src/novo.scss`);

    // Avança bastante tempo — bem além do timeout — pra provar que o
    // timer do race não dispara quando a original já resolveu.
    await vi.advanceTimersByTimeAsync(60_000);

    await expect(p).resolves.toBeTruthy();
  });

  it("rejeição do exists() nativo é engolida — vira 'não existe' (fix do .gitignore), NÃO propaga", async () => {
  const { PromiseFs } = await loadPromiseFs("reject");
  const fs = new PromiseFs();

  const p = fs.readdir(`${PROJECT_ROOT}/src`);
  await vi.advanceTimersByTimeAsync(0);

  // O exists() nativo lançou "boom nativo", mas _stat() trata QUALQUER
  // falha do exists() como "não existe" (é o fix do bug em que o exists()
  // nativo do Acode lança pra paths opcionais como .gitignore). Resultado:
  // readdir() vê isDirectory=false e lança ENOTDIR — o erro nativo não
  // vaza. Só "Tempo esgotado:" é exceção (patch de hoje) e propaga.
  await expect(p).rejects.toThrow(/ENOTDIR|Expected a directory/);

  // Nada de timer pendente disparando depois.
  await vi.advanceTimersByTimeAsync(15_000);
});
  
  it("método que REJEITA propaga o erro ORIGINAL (timeout não mascara)", async () => {
    const { PromiseFs } = await loadPromiseFs("reject");
    const fs = new PromiseFs();

    const p = fs.readdir(`${PROJECT_ROOT}/src`);
    // Se o timeout estivesse ganhando a corrida contra uma rejeição real,
    // a mensagem seria "Tempo esgotado" — mas a rejeição chega antes.
    await expect(p).rejects.toThrow(/boom nativo/);

    // Nada de timer pendente disparando depois.
    await vi.advanceTimersByTimeAsync(15_000);
  });
});

describe("fileSystem() — o Proxy só envolve funções", () => {

  it("acesso a propriedade não-função devolve o valor original (não vira wrapper)", async () => {
    const { PromiseFs, calls } = await loadPromiseFs("resolve");
    const fs = new PromiseFs();

    // stat() -> _stat() -> fsObj.stat() (função, é envolvida) e depois
    // convertAcodeToGitStat() lê campos do objeto de stat cru. Se o Proxy
    // envolvesse não-funções, `modifiedDate` viraria uma função e o
    // `.valueOf()` do isomorphic-git estouraria — exatamente o bug que o
    // `?? 0` em convertAcodeToGitStat cobre.
    const stats = await fs.stat(`${PROJECT_ROOT}/plugin.json`);
    expect(typeof stats.mtimeMs).toBe("number");
    expect(calls.length).toBeGreaterThan(0);
  });
});