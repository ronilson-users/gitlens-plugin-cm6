// import * as FileSystem from "./FileSystem";
// import pathUtil from "./path";
// import { EEXIST, ENOENT, ENOTDIR } from "../utils/error";

// const rawFileSystem = acode.require("fsOperation");

// /**
//  * Liga o log verboso de cada chamada de fs (path/uri/resultado por
//  * operação). Foi essencial pra achar o bug do checkout travado (permitiu
//  * ver a URI exata que gerava SecurityException) — mas em uso normal só
//  * teria poluído o console. Fica atrás dessa flag em vez de removido de
//  * vez: `localStorage.setItem('GitLensAcode_DebugFs', '1')` liga de novo
//  * sem precisar rebuildar nada, se aparecer outro problema parecido.
//  */
// function isFsDebugEnabled(): boolean {
//   try {
//     return localStorage.getItem("GitLensAcode_DebugFs") === "1";
//   } catch {
//     return false;
//   }
// }

// function debugLog(...args: any[]) {
//   if (isFsDebugEnabled()) console.log(...args);
// }

// function debugWarn(...args: any[]) {
//   if (isFsDebugEnabled()) console.warn(...args);
// }

// const FS_CALL_TIMEOUT_MS = 15_000;

// /**
//  * Envolve cada método do objeto que fsOperation(uri) devolve com um
//  * timeout individual. Sem isso, uma IPC nativa que nunca responde trava
//  * aquela chamada pra sempre — e se a ponte processar as IPCs numa fila
//  * sequencial (não em paralelo), toda chamada de fs SEGUINTE fica
//  * pendurada atrás dela, mesmo sem nenhuma relação com o que travou
//  * primeiro. É exatamente esse padrão em cascata que fez a sidebar ficar
//  * presa em "Carregando branches..." pra sempre depois que o checkout
//  * travou: o HeadWatcher tentou reler branches/HEAD e entrou na fila atrás
//  * de uma IPC morta.
//  *
//  * Isso não resolve a causa raiz (a IPC nativa pode continuar presa do
//  * lado Android/SAF), mas garante que cada chamada JS individual rejeita
//  * sozinha em vez de travar o app inteiro, e loga com precisão qual
//  * uri + método nunca respondeu — informação que não tínhamos antes.
//  */

// function fileSystem(uri: string) {
//   const target = rawFileSystem(uri);
//   return new Proxy(target, {
//     get(obj: any, prop: string) {
//       const orig = obj[prop];
//       if (typeof orig !== "function") return orig;
//       return (...args: any[]) => {
//         const label = `${String(prop)}() em uri="${uri}"`;
//         return Promise.race([
//           orig.apply(obj, args),
//           new Promise((_, reject) =>
//             setTimeout(() => {
//               console
//                 .error
//                 // `[fileSystem TIMEOUT] ${label} não respondeu em ${FS_CALL_TIMEOUT_MS / 1000}s — provável IPC nativa presa (SAF).`,
//                 ();
//               reject(
//                 new Error(
//                   `Tempo esgotado: ${label} (${FS_CALL_TIMEOUT_MS / 1000}s)`,
//                 ),
//               );
//             }, FS_CALL_TIMEOUT_MS),
//           ),
//         ]);
//       };
//     },
//   });
// }

// type FileOptions = {
//   encoding?: string;
//   [key: string]: any;
// };

// function cleanParamsFilepathOpts(
//   filepath: string,
//   opts?: FileOptions | string | Function,
//   ...rest: any[]
// ): [string, FileOptions, ...any[]] {
//   filepath = pathUtil.normalize(filepath);

//   // Strip out callbacks
//   if (typeof opts === "undefined" || typeof opts === "function") {
//     opts = {};
//   }

//   if (typeof opts === "string") {
//     opts = {
//       encoding: opts,
//     };
//   }

//   return [filepath, opts as FileOptions, ...rest];
// }

// function cleanParamsFilepathDataOpts(
//   filepath: string,
//   data: any,
//   opts?: FileOptions | string | Function,
//   ...rest: any[]
// ): [string, any, FileOptions, ...any[]] {
//   filepath = pathUtil.normalize(filepath);

//   if (typeof opts === "undefined" || typeof opts === "function") {
//     opts = {};
//   }

//   if (typeof opts === "string") {
//     opts = {
//       encoding: opts,
//     };
//   }

//   return [filepath, data, opts as FileOptions, ...rest];
// }

// function cleanParamsFilepathFilepath(
//   oldFilepath: string,
//   newFilepath: string,
//   ...rest: any[]
// ): [string, string, ...any[]] {
//   return [
//     pathUtil.normalize(oldFilepath),
//     pathUtil.normalize(newFilepath),
//     ...rest,
//   ];
// }

// function convertAcodeToGitStat(
//   acodeStat: FileSystem.AcodeStat,
// ): FileSystem.Stats {
//   // BUG (checkout via sidebar quebrando com "Cannot read properties of
//   // undefined (reading 'valueOf')"): o `stat()` nativo do Acode às vezes
//   // devolve `modifiedDate: undefined` — em especial pra diretórios em
//   // certos provedores SAF, que nem sempre expõem lastModified. Isso
//   // vazava direto pra mtimeMs/ctimeMs, e o isomorphic-git (ao comparar
//   // timestamps durante o checkout, escrevendo o .git/index) chama
//   // `.valueOf()` em cima desse valor — em `undefined`, estoura.
//   // Fallback pra 0 (epoch) garante que é sempre um number de verdade.

//   const modifiedMs = acodeStat.modifiedDate ?? 0;

//   return {
//     type: acodeStat.isDirectory ? "dir" : "file",
//     mode: 0o666, // Default mode 0o777
//     size: acodeStat.size,
//     ino: 0, // Acode stat doesn't provide inode
//     mtimeMs: modifiedMs,
//     ctimeMs: modifiedMs, // Acode API doesn't have creation time, reuse modified time
//     uid: 1, // not provided by Acode API
//     gid: 1, // not provided by Acode API
//     dev: 1, // not provided by Acode API
//     isFile: () => acodeStat.isFile,
//     isDirectory: () => acodeStat.isDirectory,
//     isSymbolicLink: () => false, // Acode API doesn't support symbolic links
//   };
// }

// /**
//  * Normaliza um erro vindo do bridge nativo do Acode (que às vezes rejeita
//  * a Promise com uma STRING crua, ex: "java.lang.SecurityException: ...")
//  * em um objeto Error de verdade, pra podermos anexar propriedades
//  * (como `.caller`) sem estourar "Cannot create property 'x' on string".
//  */
// function normalizeError(
//   err: unknown,
//   caller: string,
// ): Error & { caller?: string; raw?: unknown } {
//   const e: Error & { caller?: string; raw?: unknown } =
//     err instanceof Error ? err : new Error(String(err));
//   e.caller = caller;
//   e.raw = err;
//   console.error(`[PromiseFs.${caller}] erro:`, err);
//   return e;
// }

// function encode(data: string): Uint8Array<ArrayBuffer> {
//   return new Uint8Array(Buffer.from(data, "utf8"));
// }

// function decode(data: ArrayBuffer) {
//   return Buffer.from(data).toString("utf8");
// }

// // TODO: remake it better
// export class PromiseFs implements FileSystem.FsClientPromise {
//   constructor() {
//     this.readFile = this._wrap(this.readFile, cleanParamsFilepathDataOpts);
//     this.writeFile = this._wrap(this.writeFile, cleanParamsFilepathDataOpts);
//     this.unlink = this._wrap(this.unlink, cleanParamsFilepathOpts);
//     this.readdir = this._wrap(this.readdir, cleanParamsFilepathOpts);
//     this.mkdir = this._wrap(this.mkdir, cleanParamsFilepathOpts);
//     this.rmdir = this._wrap(this.rmdir, cleanParamsFilepathOpts);
//     this.rename = this._wrap(this.rename, cleanParamsFilepathFilepath);
//     this.stat = this._wrap(this.stat, cleanParamsFilepathOpts);
//     this.lstat = this._wrap(this.lstat, cleanParamsFilepathOpts);
//     this.readlink = this._wrap(this.readlink, cleanParamsFilepathOpts);
//     this.symlink = this._wrap(this.symlink, cleanParamsFilepathFilepath);
//   }

//   private _wrap<T>(
//     fn: (...args: any[]) => Promise<T>,
//     paramCleaner: (...args: any[]) => any[],
//   ) {
//     return async (...args: any[]): Promise<T> => {
//       const rawArgs = args;
//       args = paramCleaner(...args);
//       try {
//         const result = await fn.apply(this, args);
//         return result;
//       } catch (err) {
//         //  console.error(`[PromiseFs._wrap] ${fn.name}() propagou erro:`, err);
//         throw err;
//       } finally {
//       }
//     };
//   }

//   async readFile(
//     path: string,
//     options?: FileSystem.ReadFileOptions | string,
//   ): Promise<Uint8Array | string> {
//     const encoding = typeof options == "string" ? options : options?.encoding;
//     if (encoding && encoding != "utf8") {
//       throw new Error('Only "utf8" encoding is supported in readFile');
//     }

//     let data: Uint8Array;
//     let stat: FileSystem.AcodeStat | null = null;

//     debugLog(`[PromiseFs.readFile] path="${path}" encoding="${encoding}"`);

//     try {
//       stat = await this._stat(path);
//       if (!stat.exists) {
//         // Não tenta o readFile() nativo num arquivo que _stat() já disse
//         // que não existe — isso é exatamente o caso do ".git/packed-refs"
//         // (opcional, a maioria dos repos pequenos não tem) e de sondagens
//         // internas do isomorphic-git tipo ".". Chamar o nativo aqui sem
//         // essa checagem é pedir pra IPC lidar com um documento que nunca
//         // vai existir — na melhor das hipóteses estoura um erro caro
//         // (SecurityException/FileNotFoundException), na pior fica pendurada.
//         debugLog(
//           `[PromiseFs.readFile] path="${path}" não existe (via _stat) — ENOENT direto, sem chamar o nativo`,
//         );
//         throw new ENOENT(path);
//       }
//       const uri = pathUtil.pathToUri(path);
//       debugLog(`[PromiseFs.readFile] stat=`, stat, `uri="${uri}"`);
//       const result: ArrayBuffer = await fileSystem(uri).readFile();
//       data = new Uint8Array(result);
//       debugLog(`[PromiseFs.readFile] sucesso, ${data.byteLength} bytes lidos`);
//     } catch (err) {
//       //  console.error(`[PromiseFs.readFile] falhou para path="${path}":`, err);
//       if (typeof err == "string" && err.includes("EISDIR")) {
//         throw new ENOENT(path);
//       }
//       throw err;
//     }

//     if (encoding === "utf8") {
//       return decode(data);
//     } else {
//       data.toString = () => decode(data);
//     }

//     return data;
//   }

//   async writeFile(
//     path: string,
//     data: Uint8Array | string,
//     options?: FileSystem.WriteFileOptions | string,
//   ): Promise<void> {
//     if (typeof data === "string") {
//       data = encode(data);
//     }

//     debugLog(
//       `[PromiseFs.writeFile] path="${path}" bytes=${(data as Uint8Array).byteLength}`,
//     );

//     const uri = pathUtil.pathToUri(path);
//     try {
//       const exists = await fileSystem(uri).exists();
//       debugLog(`[PromiseFs.writeFile] uri="${uri}" exists=${exists}`);
//       if (!exists) {
//         debugLog(
//           `[PromiseFs.writeFile] arquivo não existe, criando via createFile()`,
//         );
//         // IMPORTANTE: passa o path CRU (ex: "/repo/plugin.json"), não a
//         // URI. dirname()/basename() em createFile() fazem split por "/" —
//         // isso só é seguro no path cru, que sempre tem "/" separando os
//         // segmentos. Aplicado direto na URI content://...primary:X::primary:Y,
//         // quebra pra qualquer item na RAIZ do repo (Y sem "/"), porque não
//         // sobra nenhuma "/" pra separar o prefixo "::primary:" do nome —
//         // gera um dirname truncado e um "filename" cheio de lixo, e a
//         // chamada nativa correspondente trava a IPC pra sempre (era a causa
//         // do "Trocando para master..." nunca terminar).
//         await this.createFile(path);
//       }

//       const ab = data.buffer.slice(
//         data.byteOffset,
//         data.byteOffset + data.byteLength,
//       );
//       await fileSystem(uri).writeFile(ab);

//    //   await fileSystem(uri).writeFile(data.buffer);
//       debugLog(`[PromiseFs.writeFile] sucesso`);
//     } catch (err) {
//       console.error(`[PromiseFs.writeFile] falhou para uri="${uri}":`, err);
//       throw err;
//     }
//   }

//   async unlink(path: string, options?: undefined): Promise<void> {
//     debugLog(`[PromiseFs.unlink] path="${path}"`);
//     try {
//       const stat = await this._stat(path);
//       debugLog(`[PromiseFs.unlink] stat=`, stat);
//       if (stat.exists) {
//         const uri = pathUtil.pathToUri(path);
//         debugLog(`[PromiseFs.unlink] deletando uri="${uri}"`);
//         await fileSystem(uri).delete();
//         debugLog(`[PromiseFs.unlink] sucesso`);
//       } else {
//         debugLog(`[PromiseFs.unlink] path não existe, nada a fazer`);
//       }
//     } catch (err: any) {
//       const e = err instanceof Error ? err : new Error(String(err));
//       e.message = `[PromiseFs.unlink()] ${e.message}`;
//       console.error(`[PromiseFs.unlink] erro:`, e);
//       throw e;
//     }
//   }

//   async readdir(path: string, options?: undefined): Promise<string[]> {
//     debugLog(`[PromiseFs.readdir] path="${path}"`);
//     const stat = await this._stat(path);
//     debugLog(`[PromiseFs.readdir] stat=`, stat);
//     if (!stat.isDirectory) throw new ENOTDIR();
//     const uri = pathUtil.pathToUri(path);
//     try {
//       const dirs = await fileSystem(uri).lsDir();
//       const dirnames = dirs.map((obj: any) => obj.name);
//       debugLog(
//         `[PromiseFs.readdir] uri="${uri}" -> ${dirnames.length} itens:`,
//         dirnames,
//       );
//       return dirnames;
//     } catch (err) {
//       console.error(`[PromiseFs.readdir] falhou para uri="${uri}":`, err);
//       throw err;
//     }
//   }

//   async mkdir(
//     path: string,
//     options?: FileSystem.MKDirOptions,
//   ): Promise<string | undefined> {
//     debugLog(`[PromiseFs.mkdir] path="${path}"`);
//     const stat = await this._stat(path);
//     debugLog(`[PromiseFs.mkdir] stat=`, stat);
//     if (stat.exists) throw new EEXIST();

//     // dirname/basename primeiro no path cru (mesmo motivo do createFile:
//     // não é seguro fazer isso em cima da URI content:// já convertida).
//     const dirnamePath = pathUtil.dirname(path);
//     const basename = pathUtil.basename(path);
//     const dirnameUri = pathUtil.pathToUri(dirnamePath);
//     debugLog(
//       `[PromiseFs.mkdir] dirnamePath="${dirnamePath}" dirnameUri="${dirnameUri}" basename="${basename}"`,
//     );

//     try {
//       const result = await fileSystem(dirnameUri).createDirectory(basename);
//       debugLog(`[PromiseFs.mkdir] sucesso, result=`, result);
//       return result;
//     } catch (error) {
//       console.error(
//         `[PromiseFs.mkdir] falhou em dirnameUri="${dirnameUri}" basename="${basename}":`,
//         error,
//       );
//       if (
//         typeof error === "string" &&
//         error.includes("java.io.FileNotFoundException")
//       ) {
//         throw new ENOENT();
//       }
//       throw error;
//     }
//   }

//   async rmdir(path: string, options?: undefined): Promise<void> {
//     debugLog(`[PromiseFs.rmdir] path="${path}" (delegando para unlink)`);
//     return await this.unlink(path, options);
//   }

//   async rename(oldPath: string, newPath: string): Promise<void> {
//     debugLog(`[PromiseFs.rename] oldPath="${oldPath}" newPath="${newPath}"`);
//     const basename = pathUtil.basename(newPath);
//     const entry = await this._stat(oldPath);
//     debugLog(`[PromiseFs.rename] entry=`, entry, `basename="${basename}"`);
//     try {
//       await fileSystem(entry.url).renameTo(basename);
//       debugLog(`[PromiseFs.rename] sucesso`);
//     } catch (err) {
//       console.error(`[PromiseFs.rename] falhou:`, err);
//       throw err;
//     }
//   }

//   private async _stat(
//     path: string,
//   ): Promise<FileSystem.AcodeStat & { exists: boolean }> {
//     let uri: string;
//     try {
//       uri = pathUtil.pathToUri(path);
//     } catch (err) {
//       // path não resolvível (ex.: "." vindo de uma sondagem interna do
//       // isomorphic-git, ou qualquer path não-absoluto) — trata como "não
//       // existe", que é a semântica que quem chama _stat() já espera pra
//       // esse caso, sem gastar uma IPC real contra uma URI inválida/errada.
//       debugWarn(
//         `[PromiseFs._stat] path não resolvível ("${path}"), tratando como inexistente:`,
//         (err as Error)?.message ?? err,
//       );
//       return {
//         name: pathUtil.basename(path),
//         url: "",
//         isFile: false,
//         isDirectory: false,
//         isLink: false,
//         size: 0,
//         modifiedDate: 0,
//         canRead: false,
//         canWrite: false,
//         exists: false,
//       };
//     }

//     debugLog(`[PromiseFs._stat] path="${path}" uri="${uri}"`);
//     const fsObj = fileSystem(uri);
//     let exists: boolean;
//     try {
//       exists = await fsObj.exists();
//       debugLog(`[PromiseFs._stat] exists()="${exists}" para uri="${uri}"`);
//     } catch (err) {
//       // IMPORTANTE: o exists() NATIVO do Acode (SAF/Termux) frequentemente
//       // LANÇA em vez de resolver `false` pra um path que simplesmente não
//       // existe (comum em providers Android pra caminhos opcionais como
//       // .gitignore, .git/packed-refs, ou qualquer arquivo que o
//       // statusMatrix esteja sondando). Esse erro nativo não tem
//       // `.code === 'ENOENT'` — se deixado subir cru, o isomorphic-git não
//       // reconhece como "não existe", loga
//       // `Unhandled error in "FileSystem.exists()" function` e derruba a
//       // operação inteira (é a causa de "[ChangesTile] falha ao carregar
//       // status" / "[BranchTile] ... NotFoundError").
//       // Tratar QUALQUER falha do exists() nativo como "não existe" é a
//       // semântica seguro aqui: stat()/readFile() acima já checam
//       // `.exists` no resultado e lançam o NOSSO ENOENT (com `.code`
//       // correto) quando for o caso — é isso que o isomorphic-git sabe
//       // interpretar.
//       debugWarn(
//         `[PromiseFs._stat] fsObj.exists() falhou (tratando como inexistente) para uri="${uri}":`,
//         err,
//       );
//       return {
//         name: pathUtil.basename(path),
//         url: uri,
//         isFile: false,
//         isDirectory: false,
//         isLink: false,
//         size: 0,
//         modifiedDate: 0,
//         canRead: false,
//         canWrite: false,
//         exists: false,
//       };
//     }
//     if (!exists) {
//       // Item não existe — retorna um stat "vazio" com exists: false, no
//       // formato que o resto do código (unlink, mkdir, stat, lstat) espera.
//       return {
//         name: pathUtil.basename(path),
//         url: uri,
//         isFile: false,
//         isDirectory: false,
//         isLink: false,
//         size: 0,
//         modifiedDate: 0,
//         canRead: false,
//         canWrite: false,
//         exists: false,
//       };
//     }
//     let stat: FileSystem.AcodeStat;
//     try {
//       stat = await fsObj.stat();
//       debugLog(`[PromiseFs._stat] stat() ok para uri="${uri}":`, stat);
//     } catch (err) {
//       //   console.error(`[PromiseFs._stat] fsObj.stat() falhou para uri="${uri}":`, err);
//       throw err;
//     }
//     return { ...stat, exists: true };
//   }

//   async stat(path: string, options?: undefined): Promise<FileSystem.Stats> {
//     debugLog(`[PromiseFs.stat] path="${path}"`);
//     const acodeStat = await this._stat(path);
//     if (!acodeStat.exists) throw new ENOENT();
//     return convertAcodeToGitStat(acodeStat);
//   }

//   async lstat(path: string, options?: undefined): Promise<FileSystem.Stats> {
//     return await this.stat(path);
//   }

//   symlink(target: string, path: string): Promise<void> {
//     throw new Error("symlink not supported.");
//   }

//   readlink(path: string, options?: undefined): Promise<string> {
//     throw new Error("readlink not supported");
//   }

//   async createFile(path: string): Promise<string> {
//     // path aqui DEVE ser o path cru (ex: "/repo/plugin.json"), não uma URI
//     // content://. dirname()/basename() dependem de split por "/" — só é
//     // seguro fazer isso no path cru; a URI composta (primary:X::primary:Y)
//     // não tem "/" garantido separando o final quando Y é um item de raiz.
//     const dirnamePath = pathUtil.dirname(path);
//     const filename = pathUtil.basename(path);
//     const dirnameUri = pathUtil.pathToUri(dirnamePath);
//     debugLog(
//       `[PromiseFs.createFile] path="${path}" dirnamePath="${dirnamePath}" dirnameUri="${dirnameUri}" filename="${filename}"`,
//     );
//     try {
//       const result = await fileSystem(dirnameUri).createFile(filename, "");
//       debugLog(`[PromiseFs.createFile] sucesso, result=`, result);
//       return result;
//     } catch (err) {
//       console.error(
//         `[PromiseFs.createFile] falhou em dirnameUri="${dirnameUri}" filename="${filename}":`,
//         err,
//       );
//       throw err;
//     }
//   }
// }

import * as FileSystem from "./FileSystem";
import pathUtil from './path';
import { EEXIST, ENOENT, ENOTDIR } from '../utils/error';


const rawFileSystem = acode.require('fsOperation');

/**
 * Liga o log verboso de cada chamada de fs (path/uri/resultado por
 * operação). Foi essencial pra achar o bug do checkout travado (permitiu
 * ver a URI exata que gerava SecurityException) — mas em uso normal só
 * teria poluído o console. Fica atrás dessa flag em vez de removido de
 * vez: `localStorage.setItem('GitLensAcode_DebugFs', '1')` liga de novo
 * sem precisar rebuildar nada, se aparecer outro problema parecido.
 */
function isFsDebugEnabled(): boolean {
  try {
    return localStorage.getItem('GitLensAcode_DebugFs') === '1';
  } catch {
    return false;
  }
}

function debugLog(...args: any[]) {
  if (isFsDebugEnabled()) console.log(...args);
}

function debugWarn(...args: any[]) {
  if (isFsDebugEnabled()) console.warn(...args);
}

const FS_CALL_TIMEOUT_MS = 15_000;

/** true se o erro veio do timeout do fileSystem() (IPC que não respondeu). */
function isTimeoutError(err: unknown): boolean {
  return (err as { code?: string } | null)?.code === "ETIMEDOUT";
}

/**
 * Envolve cada método do objeto que fsOperation(uri) devolve com um
 * timeout individual. Sem isso, uma IPC nativa que nunca responde trava
 * aquela chamada pra sempre — e se a ponte processar as IPCs numa fila
 * sequencial (não em paralelo), toda chamada de fs SEGUINTE fica
 * pendurada atrás dela, mesmo sem nenhuma relação com o que travou
 * primeiro. É exatamente esse padrão em cascata que fez a sidebar ficar
 * presa em "Carregando branches..." pra sempre depois que o checkout
 * travou: o HeadWatcher tentou reler branches/HEAD e entrou na fila atrás
 * de uma IPC morta.
 *
 * Isso não resolve a causa raiz (a IPC nativa pode continuar presa do
 * lado Android/SAF), mas garante que cada chamada JS individual rejeita
 * sozinha em vez de travar o app inteiro, e loga com precisão qual
 * uri + método nunca respondeu — informação que não tínhamos antes.
 */

function fileSystem(uri: string) {
  const target = rawFileSystem(uri);
  return new Proxy(target, {
    get(obj: any, prop: string) {
      const orig = obj[prop];
      if (typeof orig !== "function") return orig;
      return (...args: any[]) => {
        const label = `${String(prop)}() em uri="${uri}"`;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const timeout = new Promise<never>((_, reject) => {
          timer = setTimeout(() => {
            console.error(
              `[fileSystem TIMEOUT] ${label} não respondeu em ${FS_CALL_TIMEOUT_MS / 1000}s — provável IPC nativa presa (SAF).`,
            );
            const err: Error & { code?: string } = new Error(
              `Tempo esgotado: ${label} (${FS_CALL_TIMEOUT_MS / 1000}s)`,
            );
            // Marca o erro pra o _stat() NÃO confundir timeout com
            // "arquivo não existe" (ver isTimeoutError).
            err.code = "ETIMEDOUT";
            reject(err);
          }, FS_CALL_TIMEOUT_MS);
        });
        // Limpa o timer quando a chamada termina — sem isso, todo timer
        // ficava vivo por 15s e (com o log acima) geraria falso
        // "TIMEOUT" em chamadas que já tinham respondido.
        return Promise.race([
          new Promise((resolve) => resolve(orig.apply(obj, args))),
          timeout,
        ]).finally(() => clearTimeout(timer));
      };
    },
  });
}

type FileOptions = {
  encoding?: string;
  [key: string]: any;
};

function cleanParamsFilepathOpts(
  filepath: string,
  opts?: FileOptions | string | Function,
  ...rest: any[]
): [string, FileOptions, ...any[]] {

  filepath = pathUtil.normalize(filepath);

  // Strip out callbacks
  if (typeof opts === "undefined" || typeof opts === "function") {
    opts = {};
  }

  if (typeof opts === "string") {
    opts = {
      encoding: opts,
    };
  }

  return [filepath, opts as FileOptions, ...rest];
}

function cleanParamsFilepathDataOpts(
  filepath: string,
  data: any,
  opts?: FileOptions | string | Function,
  ...rest: any[]
): [string, any, FileOptions, ...any[]] {

  filepath = pathUtil.normalize(filepath);

  if (typeof opts === "undefined" || typeof opts === "function") {
    opts = {};
  }

  if (typeof opts === "string") {
    opts = {
      encoding: opts,
    };
  }

  return [filepath, data, opts as FileOptions, ...rest];
}

function cleanParamsFilepathFilepath(
  oldFilepath: string,
  newFilepath: string,
  ...rest: any[]
): [string, string, ...any[]] {
  return [
    pathUtil.normalize(oldFilepath),
    pathUtil.normalize(newFilepath),
    ...rest
  ];
}

function convertAcodeToGitStat(acodeStat: FileSystem.AcodeStat): FileSystem.Stats {
  // BUG (checkout via sidebar quebrando com "Cannot read properties of
  // undefined (reading 'valueOf')"): o `stat()` nativo do Acode às vezes
  // devolve `modifiedDate: undefined` — em especial pra diretórios em
  // certos provedores SAF, que nem sempre expõem lastModified. Isso
  // vazava direto pra mtimeMs/ctimeMs, e o isomorphic-git (ao comparar
  // timestamps durante o checkout, escrevendo o .git/index) chama
  // `.valueOf()` em cima desse valor — em `undefined`, estoura.
  // Fallback pra 0 (epoch) garante que é sempre um number de verdade.
  
  const modifiedMs = acodeStat.modifiedDate ?? 0;

  return {
    type: acodeStat.isDirectory ? 'dir' : 'file',
    mode: 0o666, // Default mode 0o777
    size: acodeStat.size,
    ino: 0, // Acode stat doesn't provide inode
    mtimeMs: modifiedMs,
    ctimeMs: modifiedMs, // Acode API doesn't have creation time, reuse modified time
    uid: 1, // not provided by Acode API
    gid: 1, // not provided by Acode API
    dev: 1, // not provided by Acode API
    isFile: () => acodeStat.isFile,
    isDirectory: () => acodeStat.isDirectory,
    isSymbolicLink: () => false, // Acode API doesn't support symbolic links
  };
}

/**
 * Normaliza um erro vindo do bridge nativo do Acode (que às vezes rejeita
 * a Promise com uma STRING crua, ex: "java.lang.SecurityException: ...")
 * em um objeto Error de verdade, pra podermos anexar propriedades
 * (como `.caller`) sem estourar "Cannot create property 'x' on string".
 */
function normalizeError(err: unknown, caller: string): Error & { caller?: string; raw?: unknown } {
  const e: Error & { caller?: string; raw?: unknown } =
    err instanceof Error ? err : new Error(String(err));
  e.caller = caller;
  e.raw = err;
  console.error(`[PromiseFs.${caller}] erro:`, err);
  return e;
}

function encode(data: string): Uint8Array<ArrayBuffer> {
  return new Uint8Array(Buffer.from(data, 'utf8'));
}

function decode(data: ArrayBuffer) {
  return Buffer.from(data).toString('utf8');
}

// TODO: remake it better
export class PromiseFs implements FileSystem.FsClientPromise {

  constructor() {
    this.readFile = this._wrap(this.readFile, cleanParamsFilepathDataOpts);
    this.writeFile = this._wrap(this.writeFile, cleanParamsFilepathDataOpts);
    this.unlink = this._wrap(this.unlink, cleanParamsFilepathOpts);
    this.readdir = this._wrap(this.readdir, cleanParamsFilepathOpts);
    this.mkdir = this._wrap(this.mkdir, cleanParamsFilepathOpts);
    this.rmdir = this._wrap(this.rmdir, cleanParamsFilepathOpts);
    this.rename = this._wrap(this.rename, cleanParamsFilepathFilepath);
    this.stat = this._wrap(this.stat, cleanParamsFilepathOpts);
    this.lstat = this._wrap(this.lstat, cleanParamsFilepathOpts);
    this.readlink = this._wrap(this.readlink, cleanParamsFilepathOpts);
    this.symlink = this._wrap(this.symlink, cleanParamsFilepathFilepath);
  }

  private _wrap<T>(
    fn: (...args: any[]) => Promise<T>,
    paramCleaner: (...args: any[]) => any[]
  ) {
    return async (...args: any[]): Promise<T> => {
      const rawArgs = args;
      args = paramCleaner(...args);
      try {
        const result = await fn.apply(this, args);
        return result;
      } catch (err) {
      //  console.error(`[PromiseFs._wrap] ${fn.name}() propagou erro:`, err);
        throw err;
      } finally { }
    };
  }

  async readFile(
    path: string,
    options?: FileSystem.ReadFileOptions | string
  ): Promise<Uint8Array | string> {
    const encoding = typeof options == 'string' ? options : options?.encoding;
    if (encoding && encoding != 'utf8') {
      throw new Error('Only "utf8" encoding is supported in readFile');
    }

    let data: Uint8Array;
    let stat: FileSystem.AcodeStat | null = null;

    debugLog(`[PromiseFs.readFile] path="${path}" encoding="${encoding}"`);

    try {
      stat = await this._stat(path);
      if (!stat.exists) {
        // Não tenta o readFile() nativo num arquivo que _stat() já disse
        // que não existe — isso é exatamente o caso do ".git/packed-refs"
        // (opcional, a maioria dos repos pequenos não tem) e de sondagens
        // internas do isomorphic-git tipo ".". Chamar o nativo aqui sem
        // essa checagem é pedir pra IPC lidar com um documento que nunca
        // vai existir — na melhor das hipóteses estoura um erro caro
        // (SecurityException/FileNotFoundException), na pior fica pendurada.
        debugLog(`[PromiseFs.readFile] path="${path}" não existe (via _stat) — ENOENT direto, sem chamar o nativo`);
        throw new ENOENT(path);
      }
      const uri = pathUtil.pathToUri(path);
      debugLog(`[PromiseFs.readFile] stat=`, stat, `uri="${uri}"`);
      const result: ArrayBuffer = await fileSystem(uri).readFile();
      data = new Uint8Array(result);
      debugLog(`[PromiseFs.readFile] sucesso, ${data.byteLength} bytes lidos`);
    } catch (err) {
    //  console.error(`[PromiseFs.readFile] falhou para path="${path}":`, err);
      if (typeof err == 'string' && err.includes('EISDIR')) {
        throw new ENOENT(path);
      }
      throw err;
    }

    if (encoding === 'utf8') {
      return decode(data);
    } else {
      data.toString = () => decode(data);
    }

    return data;
  }

  async writeFile(
    path: string,
    data: Uint8Array | string,
    options?: FileSystem.WriteFileOptions | string
  ): Promise<void> {
    if (typeof data === 'string') {
      data = encode(data);
    }

    debugLog(`[PromiseFs.writeFile] path="${path}" bytes=${(data as Uint8Array).byteLength}`);

    const uri = pathUtil.pathToUri(path);
    try {
      const exists = await fileSystem(uri).exists();
      debugLog(`[PromiseFs.writeFile] uri="${uri}" exists=${exists}`);
      if (!exists) {
        debugLog(`[PromiseFs.writeFile] arquivo não existe, criando via createFile()`);
        // IMPORTANTE: passa o path CRU (ex: "/repo/plugin.json"), não a
        // URI. dirname()/basename() em createFile() fazem split por "/" —
        // isso só é seguro no path cru, que sempre tem "/" separando os
        // segmentos. Aplicado direto na URI content://...primary:X::primary:Y,
        // quebra pra qualquer item na RAIZ do repo (Y sem "/"), porque não
        // sobra nenhuma "/" pra separar o prefixo "::primary:" do nome —
        // gera um dirname truncado e um "filename" cheio de lixo, e a
        // chamada nativa correspondente trava a IPC pra sempre (era a causa
        // do "Trocando para master..." nunca terminar).
        await this.createFile(path)
      }
      // `data.buffer` é o ArrayBuffer INTEIRO por trás da view. Se `data`
      // for um subarray/slice (byteOffset != 0 ou menor que o buffer),
      // gravaria bytes extras. Copia só a janela da view.
      const bytes = data as Uint8Array;
      const exact =
        bytes.byteOffset === 0 && bytes.byteLength === bytes.buffer.byteLength
          ? bytes.buffer
          : bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
      await fileSystem(uri).writeFile(exact);
      debugLog(`[PromiseFs.writeFile] sucesso`);
    } catch (err) {
      console.error(`[PromiseFs.writeFile] falhou para uri="${uri}":`, err);
      throw err;
    }
  }

  async unlink(path: string, options?: undefined): Promise<void> {
    debugLog(`[PromiseFs.unlink] path="${path}"`);
    try {
      const stat = await this._stat(path);
      debugLog(`[PromiseFs.unlink] stat=`, stat);
      if (stat.exists) {
        const uri = pathUtil.pathToUri(path);
        debugLog(`[PromiseFs.unlink] deletando uri="${uri}"`);
        await fileSystem(uri).delete();
        debugLog(`[PromiseFs.unlink] sucesso`);
      } else {
        debugLog(`[PromiseFs.unlink] path não existe, nada a fazer`);
      }
   } catch (err: any) {
  const e = err instanceof Error ? err : new Error(String(err));
  e.message = `[PromiseFs.unlink()] ${e.message}`;
  console.error(`[PromiseFs.unlink] erro:`, e);
  throw e;
}
  }

  async readdir(path: string, options?: undefined): Promise<string[]> {
    debugLog(`[PromiseFs.readdir] path="${path}"`);
    const stat = await this._stat(path);
    debugLog(`[PromiseFs.readdir] stat=`, stat);
    if (!stat.isDirectory) throw new ENOTDIR();
    const uri = pathUtil.pathToUri(path);
    try {
      const dirs = await fileSystem(uri).lsDir();
      const dirnames = dirs.map((obj: any) => obj.name);
      debugLog(`[PromiseFs.readdir] uri="${uri}" -> ${dirnames.length} itens:`, dirnames);
      return dirnames;
    } catch (err) {
      console.error(`[PromiseFs.readdir] falhou para uri="${uri}":`, err);
      throw err;
    }
  }

  async mkdir(path: string, options?: FileSystem.MKDirOptions): Promise<string | undefined> {
    debugLog(`[PromiseFs.mkdir] path="${path}"`);
    const stat = await this._stat(path);
    debugLog(`[PromiseFs.mkdir] stat=`, stat);
    if (stat.exists) throw new EEXIST();

    // dirname/basename primeiro no path cru (mesmo motivo do createFile:
    // não é seguro fazer isso em cima da URI content:// já convertida).
    const dirnamePath = pathUtil.dirname(path);
    const basename = pathUtil.basename(path);
    const dirnameUri = pathUtil.pathToUri(dirnamePath);
    debugLog(`[PromiseFs.mkdir] dirnamePath="${dirnamePath}" dirnameUri="${dirnameUri}" basename="${basename}"`);

    try {
      const result = await fileSystem(dirnameUri).createDirectory(basename);
      debugLog(`[PromiseFs.mkdir] sucesso, result=`, result);
      return result;
    } catch (error) {
      console.error(`[PromiseFs.mkdir] falhou em dirnameUri="${dirnameUri}" basename="${basename}":`, error);
      if (typeof error === 'string' && error.includes('java.io.FileNotFoundException')) {
        throw new ENOENT();
      }
      throw error;
    }
  }

  async rmdir(path: string, options?: undefined): Promise<void> {
    debugLog(`[PromiseFs.rmdir] path="${path}" (delegando para unlink)`);
    return await this.unlink(path, options);
  }

  async rename(oldPath: string, newPath: string): Promise<void> {
    debugLog(`[PromiseFs.rename] oldPath="${oldPath}" newPath="${newPath}"`);
    const basename = pathUtil.basename(newPath);
    const entry = await this._stat(oldPath);
    debugLog(`[PromiseFs.rename] entry=`, entry, `basename="${basename}"`);
    try {
      await fileSystem(entry.url).renameTo(basename);
      debugLog(`[PromiseFs.rename] sucesso`);
    } catch (err) {
      console.error(`[PromiseFs.rename] falhou:`, err);
      throw err;
    }
  }

  private async _stat(
    path: string,
  ): Promise<FileSystem.AcodeStat & { exists: boolean }> {
    let uri: string;
    try {
      uri = pathUtil.pathToUri(path);
    } catch (err) {
      // path não resolvível (ex.: "." vindo de uma sondagem interna do
      // isomorphic-git, ou qualquer path não-absoluto) — trata como "não
      // existe", que é a semântica que quem chama _stat() já espera pra
      // esse caso, sem gastar uma IPC real contra uma URI inválida/errada.
      debugWarn(`[PromiseFs._stat] path não resolvível ("${path}"), tratando como inexistente:`, (err as Error)?.message ?? err);
      return {
        name: pathUtil.basename(path),
        url: "",
        isFile: false,
        isDirectory: false,
        isLink: false,
        size: 0,
        modifiedDate: 0,
        canRead: false,
        canWrite: false,
        exists: false,
      };
    }

    debugLog(`[PromiseFs._stat] path="${path}" uri="${uri}"`);
    const fsObj = fileSystem(uri);
    let exists: boolean;
    try {
      exists = await fsObj.exists();
      debugLog(`[PromiseFs._stat] exists()="${exists}" para uri="${uri}"`);
    } catch (err) {
      
      // IMPORTANTE: o exists() NATIVO do Acode (SAF/Termux) frequentemente
      // LANÇA em vez de resolver `false` pra um path que simplesmente não
      // existe (comum em providers Android pra caminhos opcionais como
      // .gitignore, .git/packed-refs, ou qualquer arquivo que o
      // statusMatrix esteja sondando). Esse erro nativo não tem
      // `.code === 'ENOENT'` — se deixado subir cru, o isomorphic-git não
      // reconhece como "não existe", loga
      // `Unhandled error in "FileSystem.exists()" function` e derruba a
      // operação inteira (é a causa de "[ChangesTile] falha ao carregar
      // status" / "[BranchTile] ... NotFoundError").
      // Tratar QUALQUER falha do exists() nativo como "não existe" é a
      // semântica seguro aqui: stat()/readFile() acima já checam
      // `.exists` no resultado e lançam o NOSSO ENOENT (com `.code`
      // correto) quando for o caso — é isso que o isomorphic-git sabe
      // interpretar.
      // EXCEÇÃO: timeout NÃO é "não existe" — relança. Antes, uma IPC
      // presa virava ENOENT e o statusMatrix concluía que o arquivo
      // sumiu (ou que o .git/index estava vazio), dando status errado
      // sem nenhum erro visível.
      if (isTimeoutError(err)) throw err;
      debugWarn(`[PromiseFs._stat] fsObj.exists() falhou (tratando como inexistente) para uri="${uri}":`, err);
      return {
        name: pathUtil.basename(path),
        url: uri,
        isFile: false,
        isDirectory: false,
        isLink: false,
        size: 0,
        modifiedDate: 0,
        canRead: false,
        canWrite: false,
        exists: false,
      };
    }
    if (!exists) {
      // Item não existe — retorna um stat "vazio" com exists: false, no
      // formato que o resto do código (unlink, mkdir, stat, lstat) espera.
      return {
        name: pathUtil.basename(path),
        url: uri,
        isFile: false,
        isDirectory: false,
        isLink: false,
        size: 0,
        modifiedDate: 0,
        canRead: false,
        canWrite: false,
        exists: false,
      };
    }
    let stat: FileSystem.AcodeStat;
    try {
      stat = await fsObj.stat();
      debugLog(`[PromiseFs._stat] stat() ok para uri="${uri}":`, stat);
    } catch (err) {
   //   console.error(`[PromiseFs._stat] fsObj.stat() falhou para uri="${uri}":`, err);
      throw err;
    }
    return { ...stat, exists: true };
  }

  async stat(path: string, options?: undefined): Promise<FileSystem.Stats> {
    debugLog(`[PromiseFs.stat] path="${path}"`);
    const acodeStat = await this._stat(path);
    if (!acodeStat.exists) throw new ENOENT();
    return convertAcodeToGitStat(acodeStat);
  }

  async lstat(path: string, options?: undefined): Promise<FileSystem.Stats> {
    return await this.stat(path);
  }

  symlink(target: string, path: string): Promise<void> {
    throw new Error("symlink not supported.");
  }

  readlink(path: string, options?: undefined): Promise<string> {
    throw new Error("readlink not supported");
  }

  async createFile(path: string): Promise<string> {
    // path aqui DEVE ser o path cru (ex: "/repo/plugin.json"), não uma URI
    // content://. dirname()/basename() dependem de split por "/" — só é
    // seguro fazer isso no path cru; a URI composta (primary:X::primary:Y)
    // não tem "/" garantido separando o final quando Y é um item de raiz.
    const dirnamePath = pathUtil.dirname(path);
    const filename = pathUtil.basename(path);
    const dirnameUri = pathUtil.pathToUri(dirnamePath);
    debugLog(`[PromiseFs.createFile] path="${path}" dirnamePath="${dirnamePath}" dirnameUri="${dirnameUri}" filename="${filename}"`);
    try {
      const result = await fileSystem(dirnameUri).createFile(filename, '');
      debugLog(`[PromiseFs.createFile] sucesso, result=`, result);
      return result;
    } catch (err) {
      console.error(`[PromiseFs.createFile] falhou em dirnameUri="${dirnameUri}" filename="${filename}":`, err);
      throw err;
    }
  }
}
