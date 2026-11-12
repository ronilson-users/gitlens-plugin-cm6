// // watchers/ActiveFileWatcher.ts
// //
// // Equivalente vanilla do useActiveFile().
// // Baseado na API real confirmada na doc do Acode:
// //   - editorManager.activeFile: EditorFile | null
// //   - evento "switch-file" disparado quando o usuário troca de aba
// // https://docs.acode.app/docs/global-apis/editor-manager

// import { Store } from "../state/Store";

// export interface ActiveFileInfo {
//   uri: string;
//   filename: string;
//   location: string;
// }

// function toActiveFileInfo(): ActiveFileInfo | null {
//   const file = editorManager.activeFile;
//   if (!file) return null;

//   return {
//     uri: file.uri,
//     filename: file.filename,
//     location: file.location,
//   };
// }

// export class ActiveFileWatcher {
//   readonly store: Store<ActiveFileInfo | null>;
//   private onSwitchFile = () => {
//     this.store.set(toActiveFileInfo());
//   };

//   constructor() {
//     this.store = new Store<ActiveFileInfo | null>(toActiveFileInfo());
//     editorManager.on("switch-file", this.onSwitchFile);
//     // "remove-file"/"file-loaded" também podem afetar qual é o arquivo
//     // ativo (ex: fechar a última aba); cobrimos com o mesmo handler.
//     editorManager.on("remove-file", this.onSwitchFile);
//   }

//   get(): ActiveFileInfo | null {
//     return this.store.get();
//   }

//   subscribe(listener: (value: ActiveFileInfo | null) => void) {
//     return this.store.subscribe(listener);
//   }

//   destroy(): void {
//     editorManager.off("switch-file", this.onSwitchFile);
//     editorManager.off("remove-file", this.onSwitchFile);
//   }
// }


// watchers/ActiveFileWatcher.ts
//
// Equivalente vanilla do useActiveFile().
// Baseado na API real confirmada na doc do Acode:
//   - editorManager.activeFile: EditorFile | null
//   - evento "switch-file" disparado quando o usuário troca de aba
// https://docs.acode.app/docs/global-apis/editor-manager

import { Store } from "../state/Store";

export interface ActiveFileInfo {
  uri: string;
  filename: string;
  location: string;
}

function toActiveFileInfo(): ActiveFileInfo | null {
  const file = editorManager.activeFile;
  if (!file) return null;

  return {
    uri: file.uri,
    filename: file.filename,
    location: file.location,
  };
}

export class ActiveFileWatcher {
  readonly store: Store<ActiveFileInfo | null>;
  private onSwitchFile = () => {
    this.store.set(toActiveFileInfo());
  };
  private editorManagerWired = false;
  private destroyed = false;

  constructor() {
    // toActiveFileInfo() já lê editorManager.activeFile — se o global
    // ainda não existir nesse ponto (mesmo caso do RepoWatcher, ver
    // comentário em wireEditorManagerEvents), começa com null e deixa
    // o retry preencher o valor real assim que conseguir.
    let initial: ActiveFileInfo | null = null;
    try {
      initial = toActiveFileInfo();
    } catch (err) {
      console.error(
        "[ActiveFileWatcher] editorManager indisponível no construtor:",
        err,
      );
    }
    this.store = new Store<ActiveFileInfo | null>(initial);
    this.wireEditorManagerEvents();
  }

  /**
   * Mesmo problema do RepoWatcher: `editorManager.on(...)` direto no
   * construtor já derrubou o app inteiro ("editorManager is not
   * defined") quando esse ponto do boot roda antes do global existir.
   * Tenta de novo no próximo tick em vez de propagar a exceção.
   */
  private wireEditorManagerEvents(): void {
    if (this.destroyed) return;
    try {
      editorManager.on("switch-file", this.onSwitchFile);
      // "remove-file"/"file-loaded" também podem afetar qual é o arquivo
      // ativo (ex: fechar a última aba); cobrimos com o mesmo handler.
      editorManager.on("remove-file", this.onSwitchFile);
      this.editorManagerWired = true;
      // Se o valor inicial tinha ficado null por falta de editorManager,
      // agora que ele existe dá pra preencher certo.
      this.store.set(toActiveFileInfo());
    } catch (err) {
      console.error(
        "[ActiveFileWatcher] editorManager indisponível no construtor, tentando de novo:",
        err,
      );
      setTimeout(() => this.wireEditorManagerEvents(), 0);
    }
  }

  get(): ActiveFileInfo | null {
    return this.store.get();
  }

  subscribe(listener: (value: ActiveFileInfo | null) => void) {
    return this.store.subscribe(listener);
  }

  destroy(): void {
    this.destroyed = true;
    if (!this.editorManagerWired) return;
    editorManager.off("switch-file", this.onSwitchFile);
    editorManager.off("remove-file", this.onSwitchFile);
  }
}
