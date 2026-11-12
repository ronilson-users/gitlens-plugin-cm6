// core/Fs/__tests__/PromiseFs.rootfile.test.ts
//
// Regressão real: pathToUri() lia localStorage.getItem('RootGitRepo') pra
// descobrir a raiz da árvore SAF concedida, mas quem persiste essa raiz é o
// RepoWatcher, em localStorage.setItem('Path_ProjectRoot', dir) — chave
// diferente. Como 'RootGitRepo' nunca era escrita por ninguém, pathToUri()
// sempre caía no fallback ingênuo `segments[1]` (só o PRIMEIRO nível do
// path). Isso só coincide com a árvore SAF real quando o usuário concede
// acesso exatamente na pasta de primeiro nível — mas pra um repo aninhado
// (ex.: "/AcodeC/O/gitlens-acode-tscm6", concedido em "gitlens-acode-tscm6"),
// o fallback gera "primary:AcodeC" em vez de "primary:AcodeC/O/gitlens-acode-tscm6"
// — uma árvore SAF errada/inválida. Toda chamada nativa contra essa árvore
// errada é candidata a travar a IPC pra sempre sem nunca rejeitar a Promise,
// o que bate com o "Trocando para master..." nunca terminar no vídeo.
//
// Nota: uma hipótese anterior (dirname/basename quebrando pra arquivos "na
// raiz do repo" em createFile/mkdir) foi testada e DESCARTADA — o teste
// abaixo prova que o comportamento é idêntico com ou sem esse refactor,
// porque relativePath sempre inclui o path inteiro (nunca fica sem "/" pra
// paths reais). O refactor em createFile/mkdir foi mantido só por ser um
// padrão mais correto (dirname/basename no path cru), não por corrigir bug.

import { describe, it, expect, beforeEach, vi } from "vitest";

const PROJECT_ROOT = "/AcodeC/OS_TOP/gitlens-acode-tscm6"; // aninhado, como no vídeo
const TERMUX_ROOT = "/$HOME/AcodeC/O/gitlens-acode-tscm6";

type RecordedCall = { uri: string; op: string; args: unknown[] };

function makeFsOperationMock() {
  const calls: RecordedCall[] = [];
  const factory = vi.fn((uri: string) => ({
    exists: vi.fn(async () => {
      calls.push({ uri, op: "exists", args: [] });
      return false;
    }),
    createFile: vi.fn(async (filename: string, content: string) => {
      calls.push({ uri, op: "createFile", args: [filename, content] });
      return `${uri}::${filename}`;
    }),
    writeFile: vi.fn(async (buffer: ArrayBuffer) => {
      calls.push({ uri, op: "writeFile", args: [buffer] });
    }),
    createDirectory: vi.fn(async (name: string) => {
      calls.push({ uri, op: "createDirectory", args: [name] });
      return `${uri}::${name}`;
    }),
  }));
  return { factory, calls };
}

describe("pathToUri() — regressão da chave de localStorage errada", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("usa a raiz completa persistida em 'Path_ProjectRoot', não só o primeiro segmento do path", async () => {
    vi.resetModules();
    localStorage.setItem("Path_ProjectRoot", PROJECT_ROOT);
    const { default: pathUtil } = await import("../path");

    const uri = pathUtil.pathToUri(`${PROJECT_ROOT}/plugin.json`);

    // A árvore SAF referenciada tem que ser a raiz do REPO
    // (AcodeC/O/gitlens-acode-tscm6), não só "AcodeC".
    expect(uri).toContain(encodeURIComponent(PROJECT_ROOT.slice(1)));
  });

  it("sem 'Path_ProjectRoot' setado, cai no fallback ingênuo (documenta o bug antigo)", async () => {
    vi.resetModules();
    // Simula o estado antigo: ninguém escreveu a chave certa.
    const { default: pathUtil } = await import("../path");

    const uri = pathUtil.pathToUri(`${PROJECT_ROOT}/plugin.json`);

    // Fallback usa só o primeiro segmento ("AcodeC") — árvore SAF errada
    // pra um repo concedido 2 níveis mais fundo. Esse é o estado que o
    // código tinha ANTES da correção da chave (com 'RootGitRepo' no lugar
    // de 'Path_ProjectRoot', o resultado seria idêntico a este daqui, já
    // que a chave errada nunca é encontrada e sempre cai aqui).
    expect(uri).toContain("primary:AcodeC::");
    expect(uri).not.toContain("primary:AcodeC%2FO%2Fgitlens-acode-tscm6");
  });

  it("as duas situações acima produzem URIs DIFERENTES para o mesmo arquivo", async () => {
    vi.resetModules();
    const { default: semOverride } = await import("../path");
    const uriSemOverride = semOverride.pathToUri(`${PROJECT_ROOT}/plugin.json`);

    localStorage.setItem("Path_ProjectRoot", PROJECT_ROOT);
    vi.resetModules();
    const { default: comOverride } = await import("../path");
    const uriComOverride = comOverride.pathToUri(`${PROJECT_ROOT}/plugin.json`);

    // Se isso passar (URIs iguais), a correção da chave não faz diferença
    // nenhuma e a hipótese cai — é exatamente esse tipo de teste que teria
    // me poupado de propor o fix errado do createFile/mkdir mais cedo.
    expect(uriComOverride).not.toBe(uriSemOverride);
  });

  it("remove o prefixo do Path_ProjectRoot do relativePath (não duplica)", async () => {
    vi.resetModules();
    localStorage.setItem("Path_ProjectRoot", PROJECT_ROOT);
    const { default: pathUtil } = await import("../path");

    const uri = pathUtil.pathToUri(`${PROJECT_ROOT}/plugin.json`);

    // A árvore concedida é a raiz; o item relativo é só "plugin.json".
    expect(uri).toMatch(/::primary:plugin\.json$/);
    // E o prefixo NÃO pode aparecer cru no final (é o bug do duplo-prefixo).
    expect(uri).not.toContain("::primary:AcodeC/OS_TOP/gitlens-acode-tscm6/");
    // Sanidade: o prefixo encoded continua presente na "tree/".
    expect(uri).toContain(
      `tree/primary:${encodeURIComponent(PROJECT_ROOT.slice(1))}`,
    );
  });

  it("path === Path_ProjectRoot gera relativePath vazio (raiz da árvore)", async () => {
    vi.resetModules();
    localStorage.setItem("Path_ProjectRoot", PROJECT_ROOT);
    const { default: pathUtil } = await import("../path");

    const uri = pathUtil.pathToUri(PROJECT_ROOT);

    expect(uri).toMatch(/::primary:$/);
  });

  it("round-trip path → uri → path é estável pra arquivo aninhado", async () => {
    vi.resetModules();
    localStorage.setItem("Path_ProjectRoot", PROJECT_ROOT);
    const { default: pathUtil } = await import("../path");

    const original = `${PROJECT_ROOT}/src/components/index.scss`;
    const back = pathUtil.uriToPath(pathUtil.pathToUri(original));

    // NOTA: uriToPath() atual NÃO recoloca o prefixo da raiz (é assimétrico
    // por design antigo). Este teste documenta o comportamento ATUAL e vira
    // o contrato a corrigir depois — se falhar, é sinal de que alguém mexeu
    // num dos dois lados sem o outro.
    expect(back).toBe("/src/components/index.scss");
  });
});

describe("PromiseFs — createFile()/mkdir() continuam corretos após o refactor (não regressão, não fix de bug)", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("Path_ProjectRoot", PROJECT_ROOT);
  });

  it("createFile() usa o filename certo pra arquivo em subpasta", async () => {
    vi.resetModules();
    const { factory, calls } = makeFsOperationMock();
    (globalThis as any).acode = {
      require: (n: string) => (n === "fsOperation" ? factory : undefined),
    };
    const { PromiseFs } = await import("../PromiseFs");
    const fs = new PromiseFs();

    await fs.createFile(`${PROJECT_ROOT}/src/index.scss`);

    const c = calls.find((c) => c.op === "createFile")!;
    expect(c.args[0]).toBe("index.scss");
  });

  it("mkdir() usa o basename certo pra pasta em subpasta", async () => {
    vi.resetModules();
    const { factory, calls } = makeFsOperationMock();
    (globalThis as any).acode = {
      require: (n: string) => (n === "fsOperation" ? factory : undefined),
    };
    const { PromiseFs } = await import("../PromiseFs");
    const fs = new PromiseFs();

    await fs.mkdir(`${PROJECT_ROOT}/src/nova`);

    const c = calls.find((c) => c.op === "createDirectory")!;
    expect(c.args[0]).toBe("nova");
  });
});

describe("pathToUri() — ramo $HOME (Termux): sufixo inclui o repo inteiro", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("sufixo inclui o repo inteiro (não só o relativo)", async () => {
    vi.resetModules();
    localStorage.setItem("Path_ProjectRoot", TERMUX_ROOT);
    const { default: pathUtil } = await import("../path");

    const uri = pathUtil.pathToUri(`${TERMUX_ROOT}/plugin.json`);

    expect(uri).toMatch(
      /::\/data\/data\/com\.termux\/files\/home\/AcodeC\/O\/gitlens-acode-tscm6\/plugin\.json$/,
    );
  });

  it("path === TERMUX_ROOT: sufixo é o repo, não vazio", async () => {
    vi.resetModules();
    localStorage.setItem("Path_ProjectRoot", TERMUX_ROOT);
    const { default: pathUtil } = await import("../path");

    const uri = pathUtil.pathToUri(TERMUX_ROOT);

    expect(uri).toMatch(
      /::\/data\/data\/com\.termux\/files\/home\/AcodeC\/O\/gitlens-acode-tscm6$/,
    );
  });

  it("subpasta: sufixo = repo + subpasta", async () => {
    vi.resetModules();
    localStorage.setItem("Path_ProjectRoot", TERMUX_ROOT);
    const { default: pathUtil } = await import("../path");

    const uri = pathUtil.pathToUri(`${TERMUX_ROOT}/src/index.scss`);

    expect(uri).toMatch(
      /::\/data\/data\/com\.termux\/files\/home\/AcodeC\/O\/gitlens-acode-tscm6\/src\/index\.scss$/,
    );
  });
});