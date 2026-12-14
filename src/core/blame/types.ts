/**
 * Tipos do motor de blame.
 *
 * O motor não depende diretamente do isomorphic-git: ele conversa com uma
 * `BlameSource` mínima. Use `createCachedGitSource` (gitSource.ts) ou
 * implemente a interface em cima do seu gitRepo.ts.
 */

export interface GitIdentity {
  name: string;
  email: string;
  /** segundos desde epoch (formato do isomorphic-git) */
  timestamp: number;
}

/** Compatível estruturalmente com ReadCommitResult do isomorphic-git. */
export interface CommitInfo {
  oid: string;
  commit: {
    message: string;
    parent: string[];
    /** oid da árvore raiz do commit (usado pelo gitSource) */
    tree?: string;
    author: GitIdentity;
  };
  /**
   * true quando a busca parou aqui por limite (não por ser a criação do
   * arquivo): a idade das linhas atribuídas a este commit é "no máximo isso".
   */
  boundary?: boolean;
}

export interface BlameSource {
  /** oid atual do HEAD (usado como chave de cache) */
  resolveHead(): Promise<string>;
  /**
   * Commits que alteraram o arquivo, do MAIS NOVO para o MAIS ANTIGO.
   * Deve devolver [] se o arquivo nunca foi commitado.
   */
  log(filepath: string, depth: number): Promise<CommitInfo[]>;
  /** Conteúdo do arquivo naquele commit; null se não existir lá. */
  readFileAt(oid: string, filepath: string): Promise<Uint8Array | null>;
}

export interface BlameCommit {
  oid: string;
  shortOid: string;
  authorName: string;
  authorEmail: string;
  /** segundos desde epoch */
  timestamp: number;
  /** primeira linha da mensagem */
  summary: string;
  message: string;
}

/** Trecho contínuo de linhas vindas do mesmo commit. `end` é exclusivo. */
export interface BlameBlock {
  start: number;
  end: number;
  /** null = linha ainda não commitada (edição local) */
  oid: string | null;
}

export interface BlameResult {
  filepath: string;
  headOid: string;
  /** linhas do texto blameado (HEAD, ou o texto do editor se houve overlay) */
  lines: string[];
  /** oid do commit de cada linha (null = não commitada) */
  lineOids: (string | null)[];
  blocks: BlameBlock[];
  commits: Record<string, BlameCommit>;
  /** true se o histórico foi cortado por limite (idade das linhas é "no máximo") */
  truncated: boolean;
  hasWorkingChanges: boolean;
}

export interface BlameOptions {
  /** máximo de commits do arquivo a percorrer (padrão 200) */
  maxDepth?: number;
  ignoreWhitespace?: boolean;
  signal?: AbortSignal;
}

export type BlameErrorCode = "NO_HISTORY" | "ABORTED";

export class BlameError extends Error {
  code: BlameErrorCode;

  constructor(code: BlameErrorCode, message: string) {
    super(message);
    this.name = "BlameError";
    this.code = code;
  }
}
