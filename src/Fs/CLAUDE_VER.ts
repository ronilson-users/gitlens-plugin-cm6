function uriToPath(uri: string): string {
  try {
    if (typeof uri !== 'string' || !uri) {
      throw new Error(`URI inválida: ${String(uri)}`);
    }

    // === External Storage (qualquer volume: primary, 8A1A-18F1, etc.) ===
    if (uri.startsWith('content://com.android.externalstorage.documents/tree/')) {
      // Caso 1: URI sem "::" (só a árvore raiz concedida)
      if (uri.indexOf('::') === -1) {
        const decoded = decodeURIComponent(uri);
        const afterTree = decoded.split('/tree/')[1];
        if (!afterTree) {
          throw new Error(`URI externalstorage sem segmento /tree/: ${uri}`);
        }
        const treePart = afterTree.split(':')[1] || '';
        if (!treePart) {
          throw new Error(`URI externalstorage sem tree após volume: ${uri}`);
        }
        return treePart.startsWith('/') ? treePart : '/' + treePart;
      }

      // Caso 2: URI com "::" (arquivo dentro da árvore)
      // Formato: .../tree/<volume>:<tree>::<volume>:<path>
      const afterDoubleColon = uri.split('::')[1];
      if (!afterDoubleColon) {
        throw new Error(`URI externalstorage com "::" mas sem sufixo: ${uri}`);
      }
      const pathPart = afterDoubleColon.split(':').slice(1).join(':');
      if (!pathPart) {
        throw new Error(`URI externalstorage sem path após volume no sufixo: ${uri}`);
      }
      return pathPart.startsWith('/') ? pathPart : '/' + pathPart;
    }

    // === Termux ===
    if (uri.startsWith('content://com.termux.documents/tree')) {
      if (uri.indexOf('::') === -1) {
        const path = decodeURIComponent(uri)
          .split('//')[2]
          ?.replace('data/data/com.termux/files/home', '/$HOME');
        if (!path) {
          throw new Error(`URI Termux sem path decodificável: ${uri}`);
        }
        return path.startsWith('/') ? path : '/' + path;
      }

      const suffix = uri.split('::')[1];
      if (!suffix) {
        throw new Error(`URI Termux com "::" mas sem sufixo: ${uri}`);
      }
      const path = suffix.replace('/data/data/com.termux/files/home', '/$HOME');
      if (!path) {
        throw new Error(`URI Termux sem path após substituição: ${uri}`);
      }
      return path;
    }

    // === file:// ===
    if (uri.startsWith('file:///storage/emulated/0/')) {
      return uri.replace('file:///storage/emulated/0/', '');
    }

    throw new Error(`Unsupported URI: ${uri}`);
  } catch (err) {
    // Reempacota preservando a URI original pra facilitar diagnóstico
    const e = err instanceof Error ? err : new Error(String(err));
    e.message = `[path.uriToPath] ${e.message} (uri="${uri}")`;
    throw e;
  }
}

function pathToUri(path: string): string {
  try {
    if (!path || path === '.' || path === '..' || path === './' || path === '../') {
      throw new Error(
        `Cannot convert relative path "${path}" to URI. ` +
        `Paths must be absolute (starting with "/" or "/$HOME").`
      );
    }

    const normalizedPath = normalizePath(path);

    // === Ramo Termux ($HOME) ===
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
    const segments = normalizedPath.split('/');
    const root = localStorage.getItem('Path_ProjectRoot');
    // Volume persistido (primary, 8A1A-18F1, etc.). Fallback "primary".
    const volume = localStorage.getItem('Path_ProjectVolume') || 'primary';

    let storedGitRepoDir: string;
    let relativePath: string;

    if (root && normalizedPath.startsWith(root + '/')) {
      storedGitRepoDir = root.slice(1).replace(/\//g, '%2F');
      relativePath = normalizedPath.slice(root.length + 1);
    } else if (root && normalizedPath === root) {
      storedGitRepoDir = root.slice(1).replace(/\//g, '%2F');
      relativePath = '';
    } else {
      storedGitRepoDir = root?.slice(1)?.replace(/\//g, '%2F') || segments[1] || '';
      relativePath = segments.slice(1).join('/');
    }

    if (!storedGitRepoDir) {
      throw new Error(
        `Não foi possível determinar o diretório raiz do repo (Path_ProjectRoot ausente e path sem segmento). path="${path}"`
      );
    }

    return `content://com.android.externalstorage.documents/tree/${volume}:${storedGitRepoDir}::${volume}:${relativePath}`;
  } catch (err) {
    const e = err instanceof Error ? err : new Error(String(err));
    e.message = `[path.pathToUri] ${e.message} (path="${path}")`;
    throw e;
  }
} 
// Ao abrir o projeto com folderUrl = "content://.../tree/8A1A-18F1%3AACODE_ROOT::..."
function persistProjectRoot(folderUrl: string) {
  try {
    // Extrai volume e tree do URI
    const match = folderUrl.match(
      /externalstorage\.documents\/tree\/([^:]+)(?::|%3A)([^:]+)(?:::.*)?$/
    );
    if (match) {
      const [, volume, tree] = match;
      localStorage.setItem('Path_ProjectVolume', volume); // "8A1A-18F1"
      localStorage.setItem('Path_ProjectRoot', '/' + tree); // "/ACODE_ROOT"
    } else {
      // Termux ou outro formato
      localStorage.removeItem('Path_ProjectVolume');
      localStorage.setItem('Path_ProjectRoot', pathUtil.uriToPath(folderUrl));
    }
  } catch (err) {
    console.error('[persistProjectRoot] falhou:', err);
  }
}