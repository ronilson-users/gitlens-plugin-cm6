// // src/core/Fs/path.ts

// function dirname(path: string): string {
//   if (!path.includes("/")) throw new Error(`Invalid path: "${path}"`);
//   return path.replace(/\/[^/]*$/, "") || "/";
// }

// function basename(path: string): string {
//   if (path === "/") throw new Error(`Cannot get basename of "${path}"`);
//   const last = path.lastIndexOf("/");
//   if (last === -1) return path;
//   return path.slice(last + 1);
// }

// function normalizePath(path: string): string {
//   if (!path) return ".";

//   const stack: string[] = [];
//   for (const part of path.split('/')) {
//     if (part === "." || !part) continue;
//     if (part === "..") {
//       if (stack.length === 0 || stack[stack.length - 1] === "..") {
//         stack.push("..");
//       } else if (stack[stack.length - 1] !== "/") {
//         stack.pop();
//       }
//     } else {
//       stack.push(part);
//     }
//   }

//   const normalized = stack.join("/");
//   return path.startsWith("/") ? "/" + normalized : normalized || ".";
// }

// function joinPath(...parts: string[]): string {
//   if (parts.length === 0) return "";
//   let path = parts.join("/");
//   path = path.replace(/\/{2,}/g, "/");
//   return path;
// }

// function splitPath(path: string): string[] {
//   if (path.length === 0) return [];
//   let parts = path.split("/");
//   if (parts[parts.length - 1] === '') {
//     parts.pop();
//   }
//   if (path[0] === "/") {
//     parts[0] = "/";
//   } else {
//     if (parts[0] === ".") {
//       parts.shift();
//     }
//   }
//   return parts;
// }

// function resolvePath(...paths: string[]): string {
//   let resolved = "";
//   for (let path of paths) {
//     if (!path) continue;
//     if (!resolved) {
//       resolved = path;
//       continue;
//     }
//     if (path.startsWith("/")) {
//       resolved = path;
//     } else {
//       resolved = normalizePath(joinPath(resolved, path));
//     }
//   }
//   return resolved;
// }

// function uriToPath(uri: string): string {
//   if (uri.startsWith('content://com.android.externalstorage.documents/tree/primary')) {
//     if (uri.indexOf('::') === -1) {
//       let path = decodeURIComponent(uri).split('primary:')[1];
//       if (!path.startsWith('/')) path = '/' + path;
//       return path;
//     }
    
//     let path = uri.split('::primary:')[1];
//     if (!path.startsWith('/')) path = '/' + path;
//     return path;
//   } else if (uri.startsWith('content://com.termux.documents/tree')) {
//     if (uri.indexOf('::') === -1) {
//       const path = decodeURIComponent(uri).split('//')[2]?.replace('data/data/com.termux/files/home', '/$HOME');
//       return path ? `${path.startsWith("/") ? path : "/" + path}` : '/$HOME';
//     };
//     const pathSegments = uri.split('::');
//     const isTermuxHomeBasePath = pathSegments[0].includes('com.termux.documents/tree/%2Fdata%2Fdata%2Fcom.termux%2Ffiles%2Fhome');
//     let path = uri.split('::')[1]
//       .replace('/data/data/com.termux/files/home', `/$HOME${isTermuxHomeBasePath ? '_BASEDIR' : ''}`);
//     return path;
//   } else if (uri.startsWith('file:///storage/emulated/0/')) {
//     return uri.replace('file:///storage/emulated/0/', '');
//   }
//   throw new Error('Unsupported URI');
// }

// function pathToUri(path: string): string {

//   if (path.startsWith('/$HOME')) {
//     let path2 = path.replace(/\/\$HOME(_BASEDIR)?/g, '');
//     if (!path2.startsWith('/')) path2 = '/' + path2;

//     const storedGitRepoDir = localStorage.getItem('Path_ProjectRoot')?.replace(/\/\$HOME(_BASEDIR)?/g, '') ?? path2.substring(0, path2.lastIndexOf('/'));

//     let termuxUri = `content://com.termux.documents/tree/%2Fdata%2Fdata%2Fcom.termux%2Ffiles%2Fhome${path2.length && !path.includes("$HOME_BASEDIR") && storedGitRepoDir ? encodeURIComponent(storedGitRepoDir) : ''}::/data/data/com.termux/files/home`;
//     const result = termuxUri + path2;
//     return result;
//   }
//   const segments = path.split("/");
//   const storedGitRepoDir = localStorage.getItem('Path_ProjectRoot')?.slice(1)?.replace(/\//g, "%2F") || segments[1];
//   const relativePath = segments.slice(1).join("/");
//   const result = `content://com.android.externalstorage.documents/tree/primary:${storedGitRepoDir}::primary:${relativePath}`;
//   return result;
// }

// // Interface para o módulo
// interface PathUtil {
//   dirname: typeof dirname;
//   basename: typeof basename;
//   join: typeof joinPath;
//   split: typeof splitPath;
//   resolve: typeof resolvePath;
//   normalize: typeof normalizePath;
//   uriToPath: typeof uriToPath;
//   pathToUri: typeof pathToUri;
// }

// const pathUtil: PathUtil = {
//   dirname,
//   basename,
//   join: joinPath,
//   split: splitPath,
//   resolve: resolvePath,
//   normalize: normalizePath,
//   uriToPath,
//   pathToUri
// };

// export default pathUtil;
// src/core/Fs/path.ts

// src/core/Fs/path.ts

// src/core/Fs/path.ts

function dirname(path: string): string {
  if (!path.includes("/")) throw new Error(`Invalid path: "${path}"`);
  return path.replace(/\/[^/]*$/, "") || "/";
}

function basename(path: string): string {
  if (path === "/") throw new Error(`Cannot get basename of "${path}"`);
  const last = path.lastIndexOf("/");
  if (last === -1) return path;
  return path.slice(last + 1);
}

function normalizePath(path: string): string {
  if (!path) return ".";

  const stack: string[] = [];
  for (const part of path.split('/')) {
    if (part === "." || !part) continue;
    if (part === "..") {
      if (stack.length === 0 || stack[stack.length - 1] === "..") {
        stack.push("..");
      } else if (stack[stack.length - 1] !== "/") {
        stack.pop();
      }
    } else {
      stack.push(part);
    }
  }

  const normalized = stack.join("/");
  return path.startsWith("/") ? "/" + normalized : normalized || ".";
}

function joinPath(...parts: string[]): string {
  if (parts.length === 0) return "";
  let path = parts.join("/");
  path = path.replace(/\/{2,}/g, "/");
  return path;
}

function splitPath(path: string): string[] {
  if (path.length === 0) return [];
  let parts = path.split("/");
  if (parts[parts.length - 1] === '') {
    parts.pop();
  }
  if (path[0] === "/") {
    parts[0] = "/";
  } else {
    if (parts[0] === ".") {
      parts.shift();
    }
  }
  return parts;
}

function resolvePath(...paths: string[]): string {
  let resolved = "";
  for (let path of paths) {
    if (!path) continue;
    if (!resolved) {
      resolved = path;
      continue;
    }
    if (path.startsWith("/")) {
      resolved = path;
    } else {
      resolved = normalizePath(joinPath(resolved, path));
    }
  }
  return resolved;
}

function uriToPath(uri: string): string {
  if (uri.startsWith('content://com.android.externalstorage.documents/tree/primary')) {
    if (uri.indexOf('::') === -1) {
      let path = decodeURIComponent(uri).split('primary:')[1];
      if (!path.startsWith('/')) path = '/' + path;
      return path;
    }

    let path = uri.split('::primary:')[1];
    if (!path.startsWith('/')) path = '/' + path;
    return path;
  } else if (uri.startsWith('content://com.termux.documents/tree')) {
    if (uri.indexOf('::') === -1) {
      const path = decodeURIComponent(uri).split('//')[2]?.replace('data/data/com.termux/files/home', '/$HOME');
      return path ? `${path.startsWith("/") ? path : "/" + path}` : '/$HOME';
    };
    // O sufixo após `::` já é o path absoluto completo em /data/data/...
    // Troca por /$HOME e devolve. NÃO adiciona `_BASEDIR` — no Termux a
    // árvore concedida é SEMPRE o home inteiro, então o sufixo já é o
    // path real do arquivo a partir do home. `_BASEDIR` era vestígio de
    // uma suposição errada (de que a árvore podia ser o repo) e só
    // poluía o dir persistido, fazendo o pathToUri gerar URIs que não
    // batiam com a árvore concedida.
    let path = uri.split('::')[1]
      .replace('/data/data/com.termux/files/home', '/$HOME');
    return path;
  } else if (uri.startsWith('file:///storage/emulated/0/')) {
    // Path absoluto completo, para o pathToUri devolver file:// de novo.
    return decodeURIComponent(uri.slice('file://'.length)).replace(/\/+$/, '');
  } else if (/^file:\/\/\/data\/.*com\.foxdebug\.acode(free)?\/files\/public/.test(uri)) {
    // Armazenamento do terminal do Acode (Terminal Public).
    return decodeURIComponent(uri.slice('file://'.length)).replace(/\/+$/, '');
  }
  throw new Error('Unsupported URI');
}

/**
 * Converte um path para URI do Android SAF (Storage Access Framework)
 *
 * @param path - Path absoluto (ex: "/$HOME/projeto" ou "/storage/emulated/0/path")
 * @returns URI content:// compatível com SAF
 * @throws {Error} Se o path for relativo (".", "..", "./") ou vazio
 */
function pathToUri(path: string): string {
  // CORREÇÃO CRÍTICA: Não tenta converter paths relativos.
  // O isomorphic-git pode chamar readFile(".") ou similar, e isso não
  // deve tentar construir uma URI inválida que cause SecurityException.
  if (!path || path === "." || path === ".." || path === "./" || path === "../") {
    throw new Error(
      `Cannot convert relative path "${path}" to URI. ` +
      `Paths must be absolute (starting with "/" or "/$HOME"). ` +
      `This usually happens when isomorphic-git tries to read the current directory.`
    );
  }

  // Normaliza o path para garantir consistência
  const normalizedPath = normalizePath(path);

  if (
    /^\/data\/.*com\.foxdebug\.acode(free)?\/files\/public/.test(normalizedPath) ||
    /^\/storage\/emulated\/0(\/|$)/.test(normalizedPath)
  ) {
    return `file://${normalizedPath}`;
  }

  // === Ramo Termux ($HOME) ===
  //
  // No Termux, a árvore concedida pelo Acode é SEMPRE o home inteiro
  // (`content://com.termux.documents/tree/%2Fdata%2F...%2Fhome`). Não
  // existe "árvore do repo" — o repo vive DENTRO do home, e o sufixo
  // após `::` é o path ABSOLUTO completo a partir de home.
  //
  // Exemplo confirmado no runtime do Acode (Termux):
  //   acode.require("fs")(
  //     "content://...%2Fhome::/data/data/.../home/AcodeCm6/.../repo/.git/HEAD"
  //   ) lê o HEAD corretamente.
  //
  // Regra: remove só o prefixo `/$HOME` (ou `/$HOME_BASEDIR`) do path
  // de entrada. NÃO usa `Path_ProjectRoot` — é irrelevante aqui, porque
  // a árvore concedida é sempre `home`, não o repo.
  if (normalizedPath.startsWith('/$HOME')) {
    let path2 = normalizedPath.replace(/\/\$HOME(_BASEDIR)?/g, '');
    if (!path2.startsWith('/')) path2 = '/' + path2;

    return (
      `content://com.termux.documents/tree/%2Fdata%2Fdata%2Fcom.termux%2Ffiles%2Fhome` +
      `::/data/data/com.termux/files/home` +
      path2
    );
  }

  // === Ramo Android External Storage ===
  //
  // Aqui a árvore concedida PODE ser o repo inteiro (ou um subpath dele),
  // e `Path_ProjectRoot` diz qual. Usamos ele como prefixo da "tree/" E
  // removemos esse prefixo do path de entrada — senão a URI sai com o
  // prefixo duplicado (uma vez %2F-encoded na "tree/", outra vez crua
  // no "::primary:"), e nenhuma IPC contra ela é válida.
  const segments = normalizedPath.split("/");
  const root = localStorage.getItem('Path_ProjectRoot');

  let storedGitRepoDir: string;
  let relativePath: string;

  if (root && normalizedPath.startsWith(root + "/")) {
    // Caso normal: path está DENTRO da raiz concedida.
    storedGitRepoDir = root.slice(1).replace(/\//g, "%2F");
    relativePath = normalizedPath.slice(root.length + 1);
  } else if (root && normalizedPath === root) {
    // O próprio path É a raiz — relativePath vazio é o correto.
    storedGitRepoDir = root.slice(1).replace(/\//g, "%2F");
    relativePath = "";
  } else {
    // Sem raiz persistida (fallback ingênuo, documentado no teste) OU
    // path FORA da raiz persistida. Mantém o comportamento antigo pra
    // não regredir o caso que o teste já cobre.
    storedGitRepoDir = root?.slice(1)?.replace(/\//g, "%2F") || segments[1];
    relativePath = segments.slice(1).join("/");
  }

  return `content://com.android.externalstorage.documents/tree/primary:${storedGitRepoDir}::primary:${relativePath}`;
}

// Interface para o módulo
interface PathUtil {
  dirname: typeof dirname;
  basename: typeof basename;
  join: typeof joinPath;
  split: typeof splitPath;
  resolve: typeof resolvePath;
  normalize: typeof normalizePath;
  uriToPath: typeof uriToPath;
  pathToUri: typeof pathToUri;
}

const pathUtil: PathUtil = {
  dirname,
  basename,
  join: joinPath,
  split: splitPath,
  resolve: resolvePath,
  normalize: normalizePath,
  uriToPath,
  pathToUri
};

export default pathUtil;