// src/utils/setupGitEnv.ts
// /**
//  * @file Configura o ambiente global necessário para o isomorphic-git no navegador
//  * @module setupGitEnv
//  * @description Expõe APIs globais necessárias para o funcionamento do isomorphic-git
//  */


/**
 * NOTE
 * BUG
 * TODO
 * FIXME
 * INFO
 * HACK
 * XXX
 * CLAUDE AGENTE
 */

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