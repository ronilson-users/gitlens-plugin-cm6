// utils/repoPath.ts
//
// Converte a localização do arquivo ativo do Acode (URI SAF ou path absoluto
// do DIRETÓRIO + nome do arquivo) em um filepath RELATIVO à raiz do repo,
// que é o formato que git.log / git.readBlob esperam.
// Mesma lógica do antigo LineHistoryTile (removido), só que exportada para ser reaproveitada.

/**
 * NOTE
 * Avaliar a possibilidade de usar /Public
 *
 */





import pathUtil from "../Fs/path";

export function toRepoRelativeFilepath(
  rawLocation: string | null,
  filename: string | null,
  repoDir: string,
): string | null {
  if (!rawLocation || !filename) return null;

  let abs: string;
  if (rawLocation.startsWith("content://") || rawLocation.startsWith("file://")) {
    try {
      abs = pathUtil.uriToPath(rawLocation);
    } catch {
      return null;
    }
  } else {
    abs = rawLocation;
  }

  const absWithFile = pathUtil.join(abs, filename);

  const prefix = repoDir.endsWith("/") ? repoDir : repoDir + "/";
  if (!absWithFile.startsWith(prefix)) return null;

  const rel = absWithFile.slice(prefix.length);
  if (!rel) return null;

  return rel.replace(/^\/+|\/+$/g, "");
}
