// error.ts

class CodedError extends Error {
  code!: string;

  constructor(...args: ConstructorParameters<typeof Error>) {
    super(...args);
  }
}

function Err(
  name: string,
  msg: string = "Unknown Error",
): new (...args: ConstructorParameters<typeof Error>) => CodedError {
  return class extends CodedError {
    constructor(...args: ConstructorParameters<typeof Error>) {
      super(...args);
      this.code = name;
      this.name = name;

      if (this.message) {
        this.message = name + ": " + this.message;
      } else {
        this.message = name + ": " + getErrorMessage(this.code, msg);
      }
    }
  };
}

export const EEXIST = Err("EEXIST", "File or directory already exists.");
export const ENOENT = Err("ENOENT", "No such file or directory.");
export const ENOTDIR = Err("ENOTDIR", "Expected a directory but found a file.");
export const ENOTEMPTY = Err("ENOTEMPTY", "Directory is not empty.");
export const ETIMEDOUT = Err("ETIMEDOUT", "Operation timed out.");
export const EACCES = Err("EACCES", "Permission denied.");
export const EISDIR = Err("EISDIR", "Expected a file but found a directory.");

export const REPO_ERROR = Err("REPO_ERROR");
export const NO_FOLDER_SELECTED = Err(
  "NO_FOLDER_SELECTED",
  "No folder is currently selected.",
);
export const MULTIPLE_FOLDER_SELECTED = Err(
  "MULTIPLE_FOLDER_SELECTED",
  "Multiple folders are selected.",
);
export const REPO_NOT_FOUND = Err("REPO_NOT_FOUND", "Git repository not found.");
export const REPO_NOT_INITIALIZED = Err(
  "REPO_NOT_INITIALIZED",
  "Git repository not initialized.",
);
export const REPO_HAS_INITIALIZED = Err(
  "REPO_HAS_INITIALIZED",
  "The selected folder is already a Git repository. Please refresh.",
);

export class RepoError extends Error {
  code: string;

  constructor(code: string) {
    super(getErrorMessage(code));
    this.name = "RepoError";
    this.code = code;
  }

  static [Symbol.hasInstance](instance: unknown): boolean {
    const code = (instance as { code?: unknown })?.code;
    if (typeof code !== "string") return false;
    return (
      code === "REPO_ERROR" ||
      code.startsWith("REPO_") ||
      code === "NO_FOLDER_SELECTED" ||
      code === "MULTIPLE_FOLDER_SELECTED"
    );
  }
}

function getErrorMessage(code: string, defaultValue: string = "Unknown error"): string {
  switch (code) {
    case "REPO_ERROR":
      return "Repository Error";
    case "NO_FOLDER_SELECTED":
      return "No folder is currently selected.";
    case "MULTIPLE_FOLDER_SELECTED":
      return "Multiple folders are selected.";
    case "REPO_NOT_FOUND":
      return "Git repository not found.";
    case "REPO_NOT_INITIALIZED":
      return "Git repository not initialized.";
    case "REPO_HAS_INITIALIZED":
      return "The selected folder is already a Git repository. Please refresh.";
    case "EEXIST":
      return "File or directory already exists.";
    case "ENOENT":
      return "No such file or directory.";
    case "ENOTDIR":
      return "Expected a directory but found a file.";
    case "ENOTEMPTY":
      return "Directory is not empty.";
    case "ETIMEDOUT":
      return "Operation timed out.";
    case "EACCES":
      return "Permission denied.";
    case "EISDIR":
      return "Expected a file but found a directory.";
    default:
      return defaultValue;
  }
}

export function setError(error: Error): void {
  const $repoError = document.getElementById("repo-error");
  if ($repoError) {
    $repoError.style.padding = "10px";
    $repoError.style.display = "block";
    // textContent, não innerHTML: error.message pode conter path de
    // arquivo ou mensagem de commit vindos do próprio repo (ex.: um clone
    // de um remoto malicioso) — não deve ser interpretado como HTML.
    $repoError.textContent = error.message;
  }
}

export function clearError(): void {
  const $repoError = document.getElementById("repo-error");
  if ($repoError) {
    $repoError.style.padding = "0";
    $repoError.style.display = "none";
    $repoError.innerHTML = "";
  }
}