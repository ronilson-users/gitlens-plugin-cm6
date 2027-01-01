// src/utils/setupGitEnv.ts
// Expõe os globals que o isomorphic-git precisa (Buffer, fs, pfs).

import { Buffer } from "buffer";
import { FileSystem } from "../Fs/FileSystem";

// Só o que o plugin criou é removido no unmount.
const created: Array<[string, unknown]> = [];

function define(name: "Buffer" | "fs" | "pfs", value: unknown): void {
  const target = window as unknown as Record<string, unknown>;
  if (target[name]) return;
  target[name] = value;
  created.push([name, value]);
}

export function setupGitEnv() {
  define("Buffer", Buffer);

  if (!window.fs) {
    try {
      const fs = new FileSystem();
      define("fs", fs);
      define("pfs", fs.promises);
      console.log("✅ Git environment configured successfully");
    } catch (error) {
      console.error("❌ Failed to setup Git environment:", error);
      // Fallback: cria um objeto fs mínimo
      define("fs", {
        promises: {
          readFile: async () => { throw new Error('FS not available'); },
          writeFile: async () => { throw new Error('FS not available'); },
        },
      });
    }
  }
}

export function teardownGitEnv(): void {
  const target = window as unknown as Record<string, unknown>;
  for (const [name, value] of created.splice(0)) {
    if (target[name] === value) delete target[name];
  }
}
