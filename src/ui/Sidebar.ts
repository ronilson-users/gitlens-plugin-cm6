// ui/Sidebar.ts

/**
 * TODO 
 * CLAUDE  TEXTOS PARA O USUáRIO DEIXAR EM INGLÊS
 *
 */
import { RepoWatcher, RepoState } from "../core/watchers/RepoWatcher";
import { HeadWatcher } from "../core/watchers/HeadWatcher";
import { ActiveFileWatcher } from "../core/watchers/ActiveFileWatcher";
import { GitRepo, DEFAULT_BRANCH_NAME } from "../core/git/gitRepo";
import { Tile, TileOptions } from "./Tile";
import { createLoading } from "./Loading";
import { mountStatusBar, StatusBarHandle } from "./StatusBar";
import { readSyncState } from "../core/git/syncState";
import { createSyncSource } from "../core/git/syncSource";
import { mountBranchTile } from "./BranchTile";
import { mountChangesTiles, ChangesTilesHandle } from "./ChangesTile";
import { mountAuthorTile } from "./AuthorTile";
import { mountCommitTile } from "./CommitTile";
import { mountCommitsTile } from "./CommitsTile";
import { mountFileHistoryTile } from "./FileHistoryTile";
import { mountTagsTile } from "./TagsTile";
import { mountRemoteTile } from "./RemoteTile";
import { mountStashesTile } from "./StashesTile";
import { mountStartGuideTile } from "./StartGuideTile";
import { mountWorktreeTile } from "./WorktreeTile";
import { mountContributorsTile } from "./ContributorsTile";
import { mountRepositoriesTile } from "./RepositoriesTile";
import { getActiveFolder } from "../core/watchers/activeFolder";
import { mountSearchCompareTile } from "./SearchCompareTile";

import {
  ICON_START_GUIDE,
  ICON_BRANCH,
  ICON_EDIT,
  ICON_COMMIT,
  ICON_HISTORY,
  ICON_AUTHOR,
  ICON_TAG,
  ICON_STASH,
  ICON_CHECK_SQUARE,
  ICON_FOLDER,
  ICON_WARNING,
  ICON_REMOTE,
  ICON_FILE_HISTORY,
  // ICON_COMMIT_MERGE,
  // ICON_MERGE,
  ICON_SEARCH,
  // ICON_COMPARE, // TODO criar
  // os proximos
} from "./icons";

import { notifyError } from "./notify";

export class Sidebar {
  private container: HTMLElement;
  
  /** Avisa quem está fora da UI (ex.: blame do editor) que um commit foi criado. */
  private onCommitHook?: () => void;
  private repoWatcher: RepoWatcher;
  private unsubscribeRepo: () => void;
  private headWatcher: HeadWatcher | null = null;
  private activeFileWatcher: ActiveFileWatcher | null = null;
 
  /**
   * Guardado aqui (não só dentro do array de unsubscribers) pra que
   * refreshHeadNow() também possa forçar um reload de Changes/Staged
   * quando o usuário volta pra aba do plugin — cobre o caso "mexi em
   * arquivos pelo terminal (AcodeX) ou fora do editor do Acode", que
   * não dispara nem HEAD change nem o evento "save-file".
   */
  private changesHandle: ChangesTilesHandle | null = null;

  /**
   * Cleanups de tudo que foi montado em renderReady: subscriptions de
   * watchers (retorno de mount*), hooks de evento de domínio (onCommit)
   * e no-ops defensivos (Author). Um array único em vez de campos
   * nomeados por tile — a lista de tiles tende a crescer e campos
   * individuais viram manutenção tediosa (todo novo tile exige
   * declarar campo, inicializar, chamar no teardown). Com array, o
   * mount* empurra o cleanup e o teardown só itera.
   *
   * A ordem de iteração é a ordem de registro — matar subscriptions
   * antes dos hooks que as referenciam via closure evita callbacks
   * disparando em handles mortos.
   *
   * REGRA: todo `mount*` retorna `{ unsubscribe }` — inclusive os que
   * hoje são no-op (AuthorTile). Isso é defesa em profundidade: se um
   * deles passar a registrar listener global amanhã, o Sidebar não
   * precisa saber.
   */
  
  private cleanups: (() => void)[] = [];

  private isVisible = false;

  /**
   * dir atualmente renderizado no estado "ready". Usado pra curto-circuitar
   * re-renders redundantes: se o RepoWatcher notificar "ready" pro MESMO dir
   * já renderizado, não vale a pena destruir e remontar toda a árvore.
   *
   * Note que este campo é zerado quando o estado NÃO é "ready" — ou seja,
   * se a sidebar sai de "ready" (ex.: usuário fecha a pasta) e volta pro
   * mesmo dir depois, ela REMONTA. Isso é intencional: o estado interno
   * dos tiles (branch atual, lista de changes) pode ter mudado enquanto
   * estava fora, e o custo de remontar é baixo.
   */
  
  private renderedReadyDir: string | null = null;

  private statusBarHandle: StatusBarHandle | null = null;
  /** Relê branch e sincronização; null fora do estado "ready". */
  private reloadSync: (() => void) | null = null;
  private contentEl: HTMLElement | null = null;

  /**
   * Repo atualmente ativo (só existe enquanto o estado é "ready").
   * Exposto via getActiveRepo() pra quem precisa do repo fora da
   * árvore de tiles (ex.: comando de checkout via palette em main.ts).
   */
  private activeRepo: GitRepo | null = null;

  constructor(container: HTMLElement, options: { onCommit?: () => void } = {}) {
    this.container = container;
    this.onCommitHook = options.onCommit;
    this.repoWatcher = new RepoWatcher();
    this.unsubscribeRepo = this.repoWatcher.subscribe((state) =>
      this.render(state),
    );
    this.render(this.repoWatcher.get());
  }

  private render(state: RepoState): void {
    if (state.status === "ready" && this.renderedReadyDir === state.dir) {
      return;
    }

    this.teardownReady();
    this.container.innerHTML = "";
    this.renderedReadyDir = state.status === "ready" ? state.dir : null;

    // Layout fixo: content (scroll) + footer
    this.container.classList.add("gl-sidebar");
    this.container.style.display = "flex";
    this.container.style.flexDirection = "column";
    this.container.style.height = "100%";
    this.container.style.overflow = "hidden";

    this.contentEl = document.createElement("div");
    this.contentEl.className = "gl-sidebar__content scroll";
    this.contentEl.style.flex = "1";
    this.contentEl.style.overflowY = "auto";
    this.contentEl.style.minHeight = "0"; // importante pro flex + overflow

    this.statusBarHandle = mountStatusBar();
    this.container.appendChild(this.contentEl);
    this.container.appendChild(this.statusBarHandle.element);

    switch (state.status) {
      case "loading":
        this.contentEl.appendChild(createLoading("Checking repository..."));
        this.statusBarHandle.setStatus("Checking repository...", "info");
        break;

      case "no-folder":
        this.contentEl.appendChild(
          this.renderMessage(
            "No directory open. Open a project.",
            "info",
            ICON_FOLDER,
          ),
        );
        this.statusBarHandle.setStatus("No folder open", "info");
        break;

      case "multiple-folders":
        this.contentEl.appendChild(
          this.renderMessage(
            "Multiple directories open. Select only one.",
            "warning",
            ICON_WARNING,
          ),
        );
        this.statusBarHandle.setStatus("Multiple folders open", "warning");
        break;

      case "not-a-repo":
        this.contentEl.appendChild(this.renderNotARepo(state.dir));
        this.statusBarHandle.setStatus("Not a Git repository", "warning");
        break;

      case "linked-worktree":
        this.contentEl.appendChild(
          this.renderMessage(
            "Linked worktrees are not supported yet. Open the main repository.",
            "warning",
            ICON_WARNING,
          ),
        );
        this.statusBarHandle.setStatus("Linked worktree", "warning");
        break;

      case "ready":
        this.contentEl.appendChild(this.renderReady(state.dir));
        break;
    }

    // Sem isso, escolher uma pasta sem Git deixaria o usuário preso nela.
    if (
      (state.status === "not-a-repo" || state.status === "linked-worktree") &&
      (window.addedFolder?.length ?? 0) > 1
    ) {
      this.contentEl.prepend(this.createRepositoriesTile(true));
    }
  }

  private createRepositoriesTile(open = false): HTMLElement {
    const tile = new Tile({
      title: "Repositories",
      defaultOpen: open,
      icon: ICON_FOLDER,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    this.cleanups.push(mountRepositoriesTile(tile).unsubscribe);
    return tile.element;
  }

  private renderMessage(
    text: string,
    variant: "info" | "warning" | "error" | "success" = "info",
    icon?: string,
  ): HTMLElement {
    const el = document.createElement("div");
    el.className = `gl-message gl-message--${variant}`;

    if (icon) {
      const iconEl = document.createElement("span");
      iconEl.className = "gl-message__icon";
      iconEl.innerHTML = icon;
      iconEl.setAttribute("aria-hidden", "true");
      el.appendChild(iconEl);
    }

    const textEl = document.createElement("span");
    textEl.className = "gl-message__text";
    textEl.textContent = text;
    el.appendChild(textEl);

    return el;
  }

//   private renderNotARepo(dir: string): HTMLElement {
//     const wrapper = document.createElement("div");
//     wrapper.className = "gl-not-a-repo";

//     wrapper.appendChild(
//       this.renderMessage(
//         "The current directory is not a Git repository.",
//         "warning",
//         ICON_WARNING,
//       ),
//     );

// const button = document.createElement("button");
//  button.type = "button";
//  button.className = "gl-btn gl-btn--secondary";
//  button.textContent = "Initialize repository";
//  button.addEventListener("click", () => this.handleInit(dir, button));
//  wrapper.appendChild(button);
//  return wrapper;
//   }

private renderNotARepo(dir: string): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.className = "gl-not-a-repo";
  wrapper.textContent = "The folder currently open doesn't have a Git repository.";
  // 1. Ícone grande de merge no topo (novo)
  const icon = document.createElement("div");
  icon.className = "gl-not-a-repo__icon";
  icon.innerHTML = ICON_BRANCH; // seu SVG de merge/branch
  wrapper.appendChild(icon);

  // 2. Mensagem (mantida)
  // wrapper.appendChild(
  //   this.renderMessage(
  //     "The folder currently open doesn't have a Git repository.",
  //     "warning",
  //     ICON_WARNING,
  //   ),
  // );


  // 3. Botão "Inicializar repositório" (mantido)
  const button = document.createElement("button");
  button.type = "button";
  button.className = "gl-btn gl-btn--secondary";
  button.textContent = "Inicializar repositório";
  button.addEventListener("click", () => this.handleInit(dir, button));
  wrapper.appendChild(button);

  //  TODO  ver depois aqui

  // 4. Botão "Clonar repositório" já existe em outro lugar — NÃO recriar aqui
  // (se ele for renderizado depois, apenas garanta que o wrapper tenha o layout em coluna)

  return wrapper;
}

  private async handleInit(
    dir: string,
    button: HTMLButtonElement,
  ): Promise<void> {
    button.disabled = true;
    button.textContent = "Starting...";

    try {
      const repo = new GitRepo(dir);
      await repo.initRepository(DEFAULT_BRANCH_NAME);
      await this.repoWatcher.refreshNow();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      notifyError(`Error while starting: ${message}`);
    } finally {
      // Só reabilita o botão se ele AINDA estiver no DOM. Se o
      // refreshNow() acima disparou um re-render (que é o caminho
      // feliz), o container foi limpo e este botão é um nó órfão —
      // reabilitar um nó desconectado é inofensivo, mas evita
      // confusão em debug (botão "vivo" que ninguém vê).
      //
      // Em erro, o re-render NÃO aconteceu (o repo não foi criado),
      // então o botão continua no DOM e precisa ser reabilitado pra
      // o usuário poder tentar de novo. Este é o caso que importa.
      if (button.isConnected) {
        button.disabled = false;
        button.textContent = "Initialize repository";
      }
    }
  }

  /** Mantém a StatusBar em dia com o HEAD. Devolve o cleanup. */
  private bindStatusBar(repo: GitRepo, watcher: HeadWatcher): () => void {
    const bar = this.statusBarHandle;
    const source = createSyncSource(repo);
    let disposed = false;
    let token = 0;

    const reload = async (): Promise<void> => {
      const mine = ++token;
      try {
        const state = await readSyncState(source);
        if (disposed || mine !== token) return;
        // Com várias pastas, o nome do projeto evita push no lugar errado.
        const project =
          (window.addedFolder?.length ?? 0) > 1 ? getActiveFolder()?.title : undefined;
        bar?.showSync(project ? { ...state, label: `${project} · ${state.label}` } : state);
      } catch (err) {
        console.warn("[Git Scope Lens] statusbar:", err);
      }
    // eslint-disable-next-line no-extra-semi
    };

    const unsubscribe = watcher.store.subscribe(() => void reload());
    this.reloadSync = () => void reload();
    void reload();

    return () => {
      disposed = true;
      this.reloadSync = null;
      unsubscribe();
    };
  }

  private renderReady(dir: string): HTMLElement {
    const wrapper = document.createElement("div");
    wrapper.className = "gl-ready";

    const repo = new GitRepo(dir);
    this.activeRepo = repo;

    this.headWatcher = new HeadWatcher(repo);
    if (this.isVisible) this.headWatcher.start();
    this.cleanups.push(this.bindStatusBar(repo, this.headWatcher));

    // ActiveFileWatcher vive no mesmo escopo do HeadWatcher: só existe
    // enquanto estamos em "ready". Não depende de isVisible porque não
    // faz polling — só reage a eventos do editorManager (troca de aba),
    // que são baratos e esporádicos.
    this.activeFileWatcher = new ActiveFileWatcher();

    const guideTile = new Tile({
      title: "Start Guide",
      defaultOpen: false,
      icon: ICON_START_GUIDE,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    wrapper.appendChild(guideTile.element);
    wrapper.appendChild(this.createRepositoriesTile());
    const guideHandle = mountStartGuideTile(guideTile, repo, {
      onFilesChanged: () => changesHandle.reload(), // ajuste ao nome que o seu handle expõe
    });
    this.cleanups.push(guideHandle.unsubscribe);

    // ---------------------------------------------------------------
    // Branch
    // ---------------------------------------------------------------
    const branchTile = new Tile({
      title: "Branch",
      defaultOpen: false,
      icon: ICON_BRANCH,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    branchTile.setContent(createLoading("Loading branches..."));
    wrapper.appendChild(branchTile.element);
    this.cleanups.push(mountBranchTile(branchTile, repo, this.headWatcher));

    // ---------------------------------------------------------------
    // Changes + Staged Files (fonte do stagedStore)
    // ---------------------------------------------------------------
    const changesTile = new Tile({
      title: "Changes",
      defaultOpen: false,
      icon: ICON_EDIT,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    changesTile.setContent(createLoading("Loading changes..."));
    wrapper.appendChild(changesTile.element);

    const stagedTile = new Tile({
      title: "Staged Files",
      defaultOpen: false,
      icon: ICON_CHECK_SQUARE,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    stagedTile.setContent(createLoading("Loading staged..."));
    wrapper.appendChild(stagedTile.element);

    const changesHandle = mountChangesTiles(
      changesTile,
      stagedTile,
      repo,
      this.headWatcher,
    );
    this.changesHandle = changesHandle;
    this.cleanups.push(changesHandle.unsubscribe);

    // Tocar no rodapé abre a tile Changes. O rodapé sobrevive às
    // remontagens, por isso usamos onclick (não acumula listeners).
    const barEl = this.statusBarHandle?.element;
    if (barEl) {
      barEl.style.cursor = "pointer";
      barEl.onclick = () => {
        changesTile.toggle(true);
        changesTile.element.scrollIntoView({ block: "nearest" });
      };
      this.cleanups.push(() => {
        barEl.style.cursor = "";
        barEl.onclick = null;
      });
    }

    // `*` na StatusBar: reaproveita o resultado da tile Changes.
    const bar = this.statusBarHandle;
    bar?.setDirty(changesHandle.dirtyStore.get());
    this.cleanups.push(
      changesHandle.dirtyStore.subscribe((dirty) => bar?.setDirty(dirty)),
    );

    // ---------------------------------------------------------------
    // Author (antes do Commit — fornece isConfigured())
    // ---------------------------------------------------------------
    const authorTile = new Tile({
      title: "Author",
      defaultOpen: false,
      icon: ICON_AUTHOR,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    wrapper.appendChild(authorTile.element);
    const authorHandle = mountAuthorTile(authorTile, repo);
    // Hoje é no-op, mas empurramos mesmo assim: a regra do array é
    // "todo mount* empurra" — sem exceções que viram bug quando o
    // mount* deixa de ser stateless.
    this.cleanups.push(authorHandle.unsubscribe);

    // ---------------------------------------------------------------
    // Commit (consome stagedStore + isConfigured)
    // ---------------------------------------------------------------
    const commitTile = new Tile({
      title: "Commit",
      defaultOpen: false,
      icon: ICON_COMMIT,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    wrapper.appendChild(commitTile.element);
    const commitHandle = mountCommitTile(
      commitTile,
      repo,
      changesHandle.stagedStore,
      authorHandle.isConfigured,
      () => this.reloadSync?.(),
    );
    this.cleanups.push(commitHandle.unsubscribe);

    // ---------------------------------------------------------------
    // Commits recentes
    // ---------------------------------------------------------------
    const commitsTile = new Tile({
      title: "Commits Recentes",
      defaultOpen: false,
      icon: ICON_HISTORY,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    wrapper.appendChild(commitsTile.element);
    const commitsHandle = mountCommitsTile(commitsTile, repo);
    this.cleanups.push(commitsHandle.unsubscribe);

    // Após commit, refaz status (staged virou HEAD) e log (commit novo
    // entrou). ChangesTile é pull-based — esse reload explícito é o que
    // fecha o ciclo sem depender do botão de refresh.
    //
    // O retorno de onCommit é o unsubscribe do callback: sem empurrar
    // no array, remontar o Sidebar acumularia callbacks antigos
    // apontando pra handles mortos (changesHandle/commitsHandle velhos).
    this.cleanups.push(
      commitHandle.onCommit(() => {
        void changesHandle.reload();
        void commitsHandle.reload();
      }),
    );

    // ---------------------------------------------------------------
    // File History (arquivo ativo)
    // ---------------------------------------------------------------
    const fileHistoryTile = new Tile({
      title: "File History",
      defaultOpen: false,
      icon: ICON_FILE_HISTORY,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    wrapper.appendChild(fileHistoryTile.element);
    const fileHistoryHandle = mountFileHistoryTile(
      fileHistoryTile,
      repo,
      this.activeFileWatcher,
    );
    this.cleanups.push(fileHistoryHandle.unsubscribe);

    // ---------------------------------------------------------------
    // Tags
    // ---------------------------------------------------------------
    const tagsTile = new Tile({
      title: "Tags",
      defaultOpen: false,
      icon: ICON_TAG,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    wrapper.appendChild(tagsTile.element);
    tagsTile.setContent(createLoading("Loading tags..."));
    const tagsHandle = mountTagsTile(tagsTile, repo);
    this.cleanups.push(tagsHandle.unsubscribe);
   
    /* TODO   */
    // Tags não recarrega sozinha depois de um commit (não existe
    // "tagging automático" aqui), mas registramos um reload defensivo
    // por segurança. Separado do onCommit lá em cima porque tagsHandle
    // só existe depois de commitHandle já ter sido montado (ordem de
    // montagem dos tiles) — não dá pra referenciar tagsHandle de dentro
    // daquele callback.
    this.cleanups.push(
      commitHandle.onCommit(() => {
        void tagsHandle.reload();
      }),
    );

    // ---------------------------------------------------------------
    //   Remote (list/add/delete — sem push/pull ainda, ver RemoteTile.ts)
    //    ---------------------------------------------------------------
    const remoteTile = new Tile({
      title: "Remote",
      defaultOpen: false,
      icon: ICON_REMOTE,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    wrapper.appendChild(remoteTile.element);
    // Fetch muda só refs/remotes: o HeadWatcher não vê.
    const remoteHandle = mountRemoteTile(remoteTile, repo, () =>
      this.reloadSync?.(),
    );
    this.cleanups.push(remoteHandle.unsubscribe);

    //  ---------------------------------------------------------------
    //  Stashes
    //  ---------------------------------------------------------------
    const stashesTile = new Tile({
      title: "Stashes",
      defaultOpen: false,
      icon: ICON_STASH,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    wrapper.appendChild(stashesTile.element);
    const stashesHandle = mountStashesTile(stashesTile, repo);
    this.cleanups.push(stashesHandle.unsubscribe);

    //  ---------------------------------------------------------------
    //  Worktree (somente leitura)
    //  ---------------------------------------------------------------
    const worktreeTile = new Tile({
      title: "Worktree",
      defaultOpen: false,
      icon: ICON_BRANCH,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    wrapper.appendChild(worktreeTile.element);
    this.cleanups.push(mountWorktreeTile(worktreeTile, repo).unsubscribe);

    //  ---------------------------------------------------------------
    //  Contributors (somente leitura)
    //  ---------------------------------------------------------------
    const contributorsTile = new Tile({
      title: "Contributors",
      defaultOpen: false,
      icon: ICON_AUTHOR,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    wrapper.appendChild(contributorsTile.element);
    this.cleanups.push(mountContributorsTile(contributorsTile, repo).unsubscribe);

    // ---------------------------------------------------------------
    ///  Placeholders Nunca remover sempre deixar um — próximas sessões)
    // ---------------------------------------------------------------
    const placeholderTiles: TileOptions[] = [];

    for (const options of placeholderTiles) {
      const tile = new Tile(options);
      tile.setContent("Em construção...");
      wrapper.appendChild(tile.element);
    }

    const compareTile = new Tile({
      title: "Search & Compare",
      defaultOpen: false,
      icon: ICON_SEARCH,
      accentColor: "var(--accent-color)",
      highlightOpen: true,
    });
    wrapper.appendChild(compareTile.element);
    this.cleanups.push(mountSearchCompareTile(compareTile, repo).unsubscribe);

    // ---------------------------------------------------------------
    // Reload pós-commit — registrado aqui, DEPOIS que todos os handles
    // existem (changesHandle, commitsHandle, tagsHandle). Isso elimina a
    // duplicação de `commitHandle.onCommit()` que existia antes e o
    // comentário que justificava a divisão por ordem de declaração.
    //
    // Após commit, refaz status (staged virou HEAD), log (commit novo
    // entrou) e tags (defensivo). ChangesTile é pull-based — esse reload
    // explícito é o que fecha o ciclo sem depender do botão de refresh.
    //
    // O retorno de onCommit é o unsubscribe do callback: sem empurrar
    // no array, remontar o Sidebar acumularia callbacks antigos
    // apontando pra handles mortos.
    // ---------------------------------------------------------------
    // this.cleanups.push(
    //   commitHandle.onCommit(() => {
    //     void changesHandle.reload();
    //     void commitsHandle.reload();
    //     void tagsHandle.reload();
    //   }),
    // );

    this.cleanups.push(
      commitHandle.onCommit(() => {
        void changesHandle.reload();
        void commitsHandle.reload();
        void tagsHandle.reload();
        this.onCommitHook?.();
      }),
    );

    return wrapper;
  }

  /**
   * Desmonta tudo que foi montado em renderReady: subscriptions,
   * watchers e callbacks. Chamado antes de reconstruir a UI (mudou
   * de dir, saiu de "ready") e no destroy() do Sidebar.
   *
   * Itera o array de cleanups — a ordem de chamada é a ordem de
   * registro, que coincide com a ordem de montagem. Se algum mount*
   * depender de outro estar vivo (não é o caso hoje), a ordem reversa
   * seria mais segura; mantemos direta enquanto não houver dependência.
   */

  private teardownReady(): void {
    for (const cleanup of this.cleanups) {
      try {
        cleanup();
      } catch (err) {
        // Um cleanup problemático não pode impedir os outros de
        // rodarem — senão a sidebar vaza silenciosamente.
        console.warn("[Sidebar] erro em cleanup:", err);
      }
    }
    this.cleanups = [];

    this.activeFileWatcher?.destroy();
    this.activeFileWatcher = null;

    this.headWatcher?.destroy();
    this.headWatcher = null;

    this.changesHandle = null;
    this.activeRepo = null;
  }

  /**
   * Chamado pelo host do plugin quando a sidebar é mostrada/escondida.
   *
   * Sobre a race com renderReady: se setVisible(true) chegar enquanto
   * renderReady está no meio da execução (antes de this.headWatcher
   * ser atribuído), o start() aqui é no-op. Isso é OK — renderReady
   * lê this.isVisible logo depois e chama start() se for o caso. A
   * única garantia necessária é que setVisible e renderReady rodem no
   * mesmo thread (o que é verdade: ambos são chamados do main thread
   * do WebView), então não há interleaving real.
   */

  setVisible(visible: boolean): void {
    this.isVisible = visible;
    if (visible) {
      this.headWatcher?.start();
    } else {
      this.headWatcher?.stop();
    }
  }

  /**
   * Repo ativo agora, ou null se o estado não é "ready" (ou a sidebar
   * ainda não foi aberta ao menos uma vez — ver ressalva no main.ts).
   */
  getActiveRepo(): GitRepo | null {
    return this.activeRepo;
  }

  refreshHeadNow(): void {
    void this.headWatcher?.tick();
    // Cobre mudanças feitas fora do editor do Acode (terminal AcodeX,
    // outro app, um agente externo) enquanto a aba do plugin estava
    // fechada — sem isso, Changes/Staged só atualizam se o HEAD mudou,
    // se houve um "save-file" pelo editor, ou refresh manual.
    void this.changesHandle?.reload();
    // Push/fetch no terminal não mudam o HEAD.
    this.reloadSync?.();
  }

  destroy(): void {
    this.teardownReady();
    this.unsubscribeRepo();
    this.repoWatcher.destroy();
  }
}
