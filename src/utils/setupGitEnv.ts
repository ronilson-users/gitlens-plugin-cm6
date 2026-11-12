// /**
//  * @file Configura o ambiente global necessário para o isomorphic-git no navegador
//  * @module setupGitEnv
//  * @description Expõe APIs globais necessárias para o funcionamento do isomorphic-git
//  */

// import { Buffer } from "buffer";
// import { FileSystem } from "../Fs/FileSystem";
// //src/Fs/FileSystem.ts
// /**
//  * Configura o ambiente global com polyfills necessários para o isomorphic-git
//  * @function setupGitEnv
//  * @throws {Error} Se a importação do Buffer ou FileSystem falhar
//  * @example
//  * // Configura o ambiente antes de usar isomorphic-git
//  * setupGitEnv();
//  * 
//  * // Agora pode usar isomorphic-git no navegador
//  * git.clone({ fs: window.fs, dir: '/repo' });
//  */
// export function setupGitEnv() {
//   if (!window.Buffer) window.Buffer = Buffer;

//   if (!window.fs) {
//     const fs = new FileSystem();
//     window.fs = fs;
//     window.pfs = fs.promises;
//   }
// }






// setupGitEnv.ts
import { Buffer } from "buffer";
import { FileSystem } from "../Fs/FileSystem";

export function setupGitEnv() {
  if (!window.Buffer) window.Buffer = Buffer;

  if (!window.fs) {
    try {
      const fs = new FileSystem();
      window.fs = fs;
      window.pfs = fs.promises;
      console.log("✅ Git environment configured successfully");
    } catch (error) {
      console.error("❌ Failed to setup Git environment:", error);
      // Fallback: cria um objeto fs mínimo
      window.fs = {
        promises: {
          readFile: async () => { throw new Error('FS not available'); },
          writeFile: async () => { throw new Error('FS not available'); },
          // ... outros métodos mínimos
        }
      } as any;
    }
  }
}