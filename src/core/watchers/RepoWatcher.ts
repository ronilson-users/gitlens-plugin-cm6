 // watchers/RepoWatcher.ts
 // # TODO
 // Equivalente vanilla do useRepoWatcher(). Agora com 5 estados
 // explícitos (em vez de dir/isRepo soltos), pra sidebar decidir o
 // que renderizar só olhando o `status`:
 //
 //   loading             -> checando .git ainda em andamento (spinner)
 //   no-folder           -> "Nenhum diretório aberto"
 //   multiple-folders    -> "Vários diretórios abertos"
 //   not-a-repo          -> "Não é um repositório Git" + botão iniciar
 //   ready               -> UI completa (Commits, Branch, etc)
 //
 // Baseado na API real confirmada em acode-plugin-types:
 //   - window.addedFolder: AddedFolder[] (pastas abertas no workspace)
 //   - editorManager.on("add-folder" | "remove-folder" | "update-folder", ...)
 //   - acode.require("fs")(url).lsDir() pra checar se existe ".git"

import { Store } from "../state/Store";
import pathUtil from "../../Fs/path";
import { ACTIVE_FOLDER_EVENT, getActiveFolder } from "./activeFolder";

export type RepoState =
  | { status: "loading" }
  | { status: "no-folder" }
  | { status: "multiple-folders" }
  | { status: "not-a-repo"; dir: string }
  | { status: "linked-worktree"; dir: string }
  | { status: "ready"; dir: string };

function statesEqual(a: RepoState, b: RepoState): boolean {
  if (a.status !== b.status) return false;
  if ("dir" in a && "dir" in b) return a.dir === b.dir;
  return true;
}

export class RepoWatcher {
  /**
   * Backoff exponencial pra rewire do editorManager. Sem isso, se o
   * global nunca existir (rodando fora do Acode, API mudou, boot
   * quebrado), o setTimeout(…, 0) do catch virava loop infinito a
   * 0ms enchendo o console — o app trava de tanto log.
   *
   * 10 tentativas com teto de 2s cobrem ~4s de espera total, que é
   * mais que suficiente pra qualquer boot normal do Acode.
   */
  private static readonly MAX_WIRE_ATTEMPTS = 10;
  private static readonly MAX_WIRE_DELAY_MS = 2_000;

  readonly store: Store<RepoState>;
  
  private onFolderChange = (): void => {
    void this.refresh();
  };
  private editorManagerWired = false;
  private destroyed = false;
  private wireAttempts = 0;
  
  // Incrementado a cada refresh() novo. Uma chamada em andamento que
  // termina DEPOIS de uma mais nova (ex.: checkIsGitRepo() lento na
  // pasta antiga, terminando só depois que o usuário já trocou de
  // pasta) descarta o próprio resultado em vez de sobrescrever o
  // estado com a pasta errada. Mesmo padrão do renderToken já usado em
  // ChangesTile.ts — só que esse aqui não existia, e é exatamente o
  // tipo de corrida que causa "carregando" preso / estado da pasta
  // errada depois de trocar de aba com uma operação em andamento.
 
  private refreshToken = 0;

  constructor() {
    this.store = new Store<RepoState>({ status: "loading" });
    void this.refresh();

    this.wireEditorManagerEvents();
    window.addEventListener?.(ACTIVE_FOLDER_EVENT, this.onFolderChange);
  }

  /**
   * `editorManager.on(...)` direto no construtor já derrubou o app
   * inteiro ("Acode failed to start... editorManager is not defined")
   * — RepoWatcher é construído bem cedo no boot (comentário no
   * main.ts: "assim que a aba é registrada"), e nesse ponto o global
   * pode ainda não existir. Em vez de propagar a exceção e travar o
   * boot do plugin (e do app) inteiro, tenta de novo no próximo tick.
   *
   * Backoff exponencial (10ms, 20ms, 40ms, …, teto de 2s) evita o
   * loop a 0ms que só serve pra travar o console. Após
   * MAX_WIRE_ATTEMPTS desistimos — se o Acode subiu até aqui sem
   * editorManager, esperar mais não vai ajudar.
   */
  
private wireEditorManagerEvents(): void {
    if (this.destroyed) return;
    try {
      editorManager.on("add-folder", this.onFolderChange);
      editorManager.on("remove-folder", this.onFolderChange);
      editorManager.on("update-folder", this.onFolderChange);
      this.editorManagerWired = true;
    } catch (err) {
      this.wireAttempts++;
      if (this.wireAttempts >= RepoWatcher.MAX_WIRE_ATTEMPTS) {
        console.error(
          `[RepoWatcher] desistindo de wirar editorManager após ${this.wireAttempts} tentativas:`,
          err,
        );
        return;
      }
      const delay = Math.min(
        10 * 2 ** (this.wireAttempts - 1),
        RepoWatcher.MAX_WIRE_DELAY_MS,
      );
      console.error(
        `[RepoWatcher] editorManager indisponível no construtor, tentando de novo em ${delay}ms:`,
        err,
      );
      setTimeout(() => this.wireEditorManagerEvents(), delay);
    }
  }
  /**
   * set() que só notifica os subscribers quando o estado realmente
   * mudou (status ou dir diferentes). Sem isso, TODO refresh() —
   * inclusive os disparados por "update-folder" durante uma operação
   * git nossa mesmo (checkout escrevendo/apagando muitos arquivos) —
   * notifica a Sidebar, que destrói e reconstrói a UI inteira no meio
   * de uma troca de branch em andamento.
   */
private setIfChanged(next: RepoState): void {
    if (statesEqual(this.store.get(), next)) return;
    this.store.set(next);
  }

private async refresh(): Promise<void> {
  const myToken = ++this.refreshToken;
  const previous = this.store.get();
  const addedFolder = window.addedFolder;

  if (!addedFolder || addedFolder.length === 0) {
    this.setIfChanged({ status: "no-folder" });
    return;
  }

  // Com várias pastas abertas, vale a escolhida na tile Repositories.
  const folderUrl = getActiveFolder()?.url ?? "";

  // 🔧 VALIDAÇÃO DO CAMINHO
  // Verifica se o caminho é válido e acessível
  if (!folderUrl || folderUrl.length === 0 || folderUrl.length > 200) {
    console.warn('Invalid directory path:', folderUrl);
    this.setIfChanged({ status: "no-folder" });
    return;
  }

  // 🔧 CONVERSÃO URI -> path abstrato + persistência da árvore concedida.
  //
  // `folderUrl` é a URI content:// REAL que o Android concedeu via SAF
  // (ex: "content://com.android.externalstorage.documents/tree/primary%3AAcodeCm6%2Fgitlens-acode-tscm6").
  // `GitRepo`/isomorphic-git esperam um path abstrato (ex: "/AcodeCm6/gitlens-acode-tscm6"),
  // e é a partir dele que `pathUtil.pathToUri()` reconstrói URIs válidas
  // mais tarde — usando `localStorage.Path_ProjectRoot` como referência da árvore
  // concedida. Sem isso, `pathToUri()` não tem como saber qual árvore foi
  // autorizada e monta URIs "adivinhadas" que o Android rejeita com
  // SecurityException.
  let dir: string;
  try {
    dir = pathUtil.uriToPath(folderUrl);
  } catch (error) {
    console.error('[RepoWatcher] falha ao converter folderUrl em path:', folderUrl, error);
    this.setIfChanged({ status: "no-folder" });
    return;
  }

  // Já confirmamos que esse exato dir é um repo pronto — um novo
  // "update-folder" pro MESMO dir não justifica re-checar .git nem
  // notificar a UI. Isso evita, por exemplo, que um checkout nosso
  // (que reescreve/apaga muitos arquivos no workdir e dispara vários
  // "update-folder" seguidos) derrube a Sidebar no meio da operação.
  if (previous.status === "ready" && previous.dir === dir) {
    return;
  }

  try {
    localStorage.setItem('Path_ProjectRoot', dir);
    // 🔧 Verificação de leitura: em alguns WebViews o setItem pode falhar
    // silenciosamente (modo privado, quota, storage bloqueado). Sem essa
    // checagem, pathToUri() cairia no fallback quebrado (segments[1]) sem
    // nenhum aviso e o erro voltaria a ser um SecurityException confuso.
    const readBack = localStorage.getItem('Path_ProjectRoot');
    if (readBack !== dir) {
      // 🔧 Falha DURA, não só log. Antes o fluxo seguia em frente e o
      // pathToUri() depois montava URIs erradas (fallback segments[1]),
      // resultando em SecurityException confuso no próximo git call.
      // Melhor abortar aqui com um estado consistente: a UI mostra
      // "Não é um repositório Git" com botão de iniciar, e o usuário
      // vê o erro real no console em vez de um crash tardio.
      console.error(
        `[RepoWatcher] Path_ProjectRoot NÃO foi persistido corretamente! ` +
        `Tentei salvar "${dir}" mas localStorage.getItem() devolveu "${readBack}". ` +
        `localStorage pode estar bloqueado/indisponível neste WebView. ` +
        `Abortando refresh pra evitar SecurityException no próximo git call.`
      );
      this.setIfChanged({ status: "not-a-repo", dir });
      return;
    } else {
      console.log(`[RepoWatcher] folderUrl="${folderUrl}" -> dir="${dir}" (Path_ProjectRoot salvo e confirmado)`);
    }
  } catch (error) {
    // 🔧 Mesma lógica do readBack acima: se setItem lançou, o
    // Path_ProjectRoot não está confiável e pathToUri() vai montar
    // URIs erradas. Aborta em vez de seguir com estado inconsistente.
    console.error(
      `[RepoWatcher] localStorage.setItem('Path_ProjectRoot', "${dir}") lançou erro:`, error
    );
    this.setIfChanged({ status: "not-a-repo", dir });
    return;
  }

  try {
    const kind = await this.checkGitEntry(folderUrl);
    // Ponto crítico: entre o início do await acima e agora, outro
    // refresh() pode ter começado (nova pasta, ou o mesmo "update-folder"
    // disparando de novo). Se não formos mais o mais recente, a pasta que
    // essa chamada checou já não é a que está aberta — aplicar o
    // resultado agora sobrescreveria o estado certo com o errado.
    if (myToken !== this.refreshToken) return;
    const status =
      kind === "repo" ? "ready" : kind === "linked" ? "linked-worktree" : "not-a-repo";
    this.setIfChanged({ status, dir });
  } catch (error) {
    console.error('Error checking repo status:', error);
    if (myToken !== this.refreshToken) return;
    // Em caso de erro, trata como "no-folder" para evitar loops
    this.setIfChanged({ status: "no-folder" });
  }
}

/** ".git" pasta = repositório; ".git" arquivo = worktree ligada. */
private async checkGitEntry(
  folderUrl: string,
): Promise<"repo" | "linked" | "none"> {
  try {
    const fs = acode.require("fs");
    const folder = await fs(folderUrl);
    
    // Timeout de segurança: acode.require("fs") é uma ponte DIFERENTE
    // da acode.require("fsOperation") usada no resto do plugin (ver
    // PromiseFs.ts), que já tem timeout por chamada desde que caçamos
    // o hang do checkout. Essa aqui não tinha nenhuma proteção — se o
    // lsDir() travar na ponte SAF, ficava pendurado pra sempre, sem
    // nunca rejeitar nem resolver. É um dos jeitos mais prováveis de
    // explicar "carregando" preso por muito tempo mesmo em repo pequeno.
    //
    // Nota: `Promise.race` desbloqueia o await mas NÃO cancela a
    // operação nativa por baixo — o lsDir() original segue rodando na
    // ponte SAF até resolver/rejeitar por conta própria. Se isso
    // acontecer repetidamente, podem acumular operações pendentes. A
    // API atual do fs do Acode não expõe AbortSignal, então não dá pra
    // cancelar de fato; ao menos o await não fica preso pra sempre.
   
    const entries = await Promise.race([
      folder.lsDir(),
      new Promise<never>((_, reject) =>
        setTimeout(
          () => reject(new Error(`Tempo esgotado ao listar "${folderUrl}" (15s)`)),
          15_000,
        ),
      ),
    ]);
    const git = entries.find((entry) => entry.name === ".git");
    if (!git) return "none";
    // No Terminal Public o Git real entende worktrees (.git é um arquivo).
    const terminal = folderUrl.includes("com.foxdebug.acode/files/public");
    return git.isDirectory || terminal ? "repo" : "linked";
  } catch (error) {
    // 🔧 TRATAMENTO ESPECÍFICO PARA ERRO DE PERMISSÃO
    if (typeof error === 'string' && 
        (error.includes('Permission Denial') || 
         error.includes('SecurityException'))) {
      console.warn('Permission denied accessing:', folderUrl);
      return "none";
    }
    console.error('Error checking .git folder:', error);
    return "none";
  }
}
  get(): RepoState {
    return this.store.get();
  }

  subscribe(listener: (value: RepoState) => void) {
    return this.store.subscribe(listener);
  }

  refreshNow(): Promise<void> {
    return this.refresh();
  }

  destroy(): void {
    this.destroyed = true;
    window.removeEventListener?.(ACTIVE_FOLDER_EVENT, this.onFolderChange);
    if (!this.editorManagerWired) return; // nunca conseguiu wire; nada a desfazer
    // 🔧 try/catch porque editorManager.off() pode lançar se o global
    // foi desmontado antes (app fechando). Mesmo raciocínio do
    // wireEditorManagerEvents(): não deixar o teardown explodir por
    // causa de um global que sumiu no meio do caminho.
    try {
      editorManager.off("add-folder", this.onFolderChange);
      editorManager.off("remove-folder", this.onFolderChange);
      editorManager.off("update-folder", this.onFolderChange);
    } catch (err) {
      console.warn("[RepoWatcher] erro ao desregistrar editorManager:", err);
    }
  }
}