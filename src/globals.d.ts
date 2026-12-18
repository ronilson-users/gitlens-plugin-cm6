// Globais que o plugin usa/instala em runtime.
interface Window {
  fs: import("./Fs/FileSystem").FileSystem;
  pfs: import("./Fs/FileSystem").FsClientPromise;
  Buffer: typeof import("buffer").Buffer;
}

/** Container raiz do app do Acode. */
declare const app: HTMLElement;
