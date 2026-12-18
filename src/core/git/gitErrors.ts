// core/git/gitErrors.ts
//
// Traduz erros do isomorphic-git (que chegam com um `.code` técnico
// em inglês, pensado pra devs) em algo pronto pra mostrar direto pro
// usuário: título curto + mensagem clara, em inglês.
//
// IMPORTANTE: só incluí aqui os códigos que eu tenho confiança real
// de que existem na lib (ex.: CheckoutConflictError, documentado e
// citado com frequência em issues do isomorphic-git sobre checkout).
// Qualquer código que a gente não reconhece cai no fallback — nunca
// escondemos a mensagem original, só facilitamos quando já sabemos do
// que se trata. `console.error` sempre loga o `.code` cru, então dá
// pra ir identificando outros códigos reais em uso e completar esse
// mapa aos poucos, em vez de eu chutar nomes de classe que talvez nem
// existam.

export interface GitErrorInfo {
  /** Código original do isomorphic-git, se reconhecido (útil pra log/debug). */
  code: string | null;
  /** Curto, pra cabeçalho de toast/dialog. */
  title: string;
  /** Mensagem completa, já pronta pra mostrar ao usuário. */
  message: string;
}

function getErrorCode(err: unknown): string | null {
  if (err && typeof err === "object" && "code" in err) {
    const code = (err as { code: unknown }).code;
    return typeof code === "string" ? code : null;
  }
  return null;
}

function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return String(err);
}

/** Um builder por código reconhecido — recebe a mensagem crua (caso
 queiramos citar parte dela) e devolve o texto amigável. */

const KNOWN_CODES: Record<string, (raw: string) => GitErrorInfo> = {
  CheckoutConflictError: () => ({
    code: "CheckoutConflictError",
    title: "Uncommitted changes",
    message:
      "Switching branches would overwrite changes you haven't committed " +
      "yet. Commit or discard those changes before switching.",
  }),
  NotFoundError: (raw) => ({
    code: "NotFoundError",
    title: "Not found",
    message: `Git couldn't find something it needed (branch, commit, or object). ${raw}`,
  }),
  AlreadyExistsError: () => ({
    code: "AlreadyExistsError",
    title: "Already exists",
    message:
      "A tag (or branch) with that name already exists. Choose another name " +
      "or delete the existing one before creating it again.",
  }),
};

/** Ponto único de tradução — chamar em qualquer catch de operação git. */
export function classifyGitError(err: unknown): GitErrorInfo {
  const raw = getErrorMessage(err);
  const code = getErrorCode(err);

  if (code && code in KNOWN_CODES) {
    return KNOWN_CODES[code](raw);
  }

  /**  Código desconhecido (ou nem existe .code, ex.: erro de rede/JS puro)
   — mostramos a mensagem crua mesmo, sem fingir que sabemos o que é. */
  return {
    code,
    title: "Git error",
    message: raw,
  };
// eslint-disable-next-line eol-last
}
