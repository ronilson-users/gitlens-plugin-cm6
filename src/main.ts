// main.ts
import plugin from "../plugin.json";
import { Sidebar } from "./ui/Sidebar";
import {
  createCommitsGraphPage,
  type CommitsGraphPage,
} from "./ui/CommitsGraphPage";
import { FIELDS } from "./ui/SettingsPage";
import { settingsStore, type GitlensConfig } from "./utils/settingsStore";
import {
  saveToken,
  migrateTokens,
  setSecretStore,
  type SecretStore,
  type TokenKey,
} from "./utils/tokenStore";
import { setupGitEnv, teardownGitEnv } from "./utils/setupGitEnv";
import { registerPaletteCommand } from "./utils/paletteCommand";
import { notifyGitError, notifySuccess, notifyWarning } from "./ui/notify"; // ajuste o path se necessário
import { blockedByUnsaved } from "./ui/unsavedGuard";
import { BlameController, type BlameAppearance } from "./ui/BlameGutter";
import { ChangeController } from "./ui/ChangeGutter";
import { setAvatarPhotosProvider } from "./ui/avatar";
import { RepoWatcher } from "./core/watchers/RepoWatcher";
import { setExcludedDirsProvider } from "./core/git/gitRepo";
import { registerGitlensMcpTools } from "./utils/mcpTools";
// @ts-ignore: o build entrega o CSS compilado como string
import styles from "./css/main.scss";

const STYLE_ID = "gitlens-styles";

// -----------------------------------------------
// Tipagem mínima da API `commands` do Acode (Utilities > Commands).
// Se o projeto já tiver essa interface em globals.d.ts, remova a
// duplicata daqui e importe de lá.
// Referência: https://docs.acode.app/docs/utilities/commands
// ------------------------------------------------

interface CommandDescriptor {
  name: string;
  description?: string;
  bindKey?: string | { win?: string; linux?: string; mac?: string };
  exec: (view?: unknown, args?: unknown) => boolean | void;
}

interface Commands {
  addCommand(descriptor: CommandDescriptor): void;
  removeCommand(name: string): void;
  registry: {
    add(descriptor: CommandDescriptor): void;
    remove(name: string): void;
    execute(name: string, view?: unknown, args?: unknown): void;
    list(): CommandDescriptor[];
  };
}

const GITLENS_OPEN_PAGE_COMMAND = "gitlens.openPage";

// TODO

// -----------------------------------------------------------------
// Tipagem mínima do "Settings Object" nativo do Acode (3º argumento
// de acode.setPluginInit) — a página é renderizada em
// Configurações > Plugins > este plugin.
// Referência: https://docs.acode.app/docs/global-apis/acode#settings-object
// -----------------------------------------------------------------

interface NativeSettingItem {
  key: string;
  text: string;
  icon?: string;
  iconColor?: string;
  info?: string;
  value?: unknown;
  valueText?: (value: unknown) => string;
  checkbox?: boolean;
  select?: Array<[string, string] | string>;
  /** Texto do diálogo: o Acode espera a mensagem, não um boolean. */
  prompt?: string;
  promptType?: "text" | "number" | "email" | "password" | "tel" | "url";
  promptOptions?: ReadonlyArray<{
    match: RegExp;
    required: boolean;
    placeholder: string;
    test: (value: unknown) => boolean;
  }>;
}

const TOKEN_KEYS = new Set<TokenKey>(["githubToken", "gitlabToken"]);
const TOKEN_MASK = "•".repeat(8);

function isTokenKey(key: string): key is TokenKey {
  return TOKEN_KEYS.has(key as TokenKey);
}

class GitScopeLens {
  baseUrl = "";
  sidebarAppId = plugin.id;
  iconClass = "Gitlens_Acode";
  private sidebar: Sidebar | null = null;
  private visibilityObserver: IntersectionObserver | null = null;
  private commitsGraphPage: CommitsGraphPage | null = null;
  /** Watcher próprio: o blame funciona sem a aba da sidebar ter sido aberta. */
  private blameRepoWatcher: RepoWatcher | null = null;
  /** Aparência do blame, atualizada por applyBlameSettings() (evita ler settings a cada frame). */
  private blameAppearance: BlameAppearance = { gutter: "left", inline: true };
  private blame = new BlameController({
    getRepo: () => this.getBlameRepo(),
    getAppearance: () => this.blameAppearance,
  });
  /** Marcas de mudança no editor (git gutter). Divide o espaço da margem com o blame. */
  private changeMarks = new ChangeController({
    getRepo: () => this.getBlameRepo(),
    getInnerShift: () =>
      this.blame.isEnabled && this.blameAppearance.gutter === "inner" ? 14 : 0,
  });

  private sidebarApps: Acode.SidebarApps | null = null;

  /** cleanup do comando de checkout via palette */
  private cleanupCheckoutCommand: (() => void) | null = null;

  /** cleanup das ferramentas expostas ao Claude (plugin Claude MCP Bridge) */
  private cleanupMcpTools: (() => void) | null = null;

  constructor() {
    // Nada a fazer aqui: settingsStore.getAll() já mescla DEFAULTS.
  }

  async init(
    _page: Acode.WCPage,
    _cacheFile: Acode.FileSystem,
    _cacheFileUrl: string,
  ): Promise<void> {
    //  console.log("Plugin Gitlens inicializado");

    // 🔧 Configura o ambiente Git ANTES de qualquer coisa que possa
    // precisar de window.fs/window.pfs.
    document.getElementById(STYLE_ID)?.remove();
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = styles;
    document.head.appendChild(style);

    await setupGitEnv();

    this.sidebarApps = acode.require("sidebarApps");

    acode.addIcon(this.iconClass, `${this.baseUrl}assets/icon.svg`);

    this.addSidebarApp();
    this.registerCommands();

    // Blame: watcher próprio de repo + liga sozinho ao carregar o plugin.
    this.blameRepoWatcher = new RepoWatcher();

    // "Pastas fora do scan": lida a cada status(), então vale já no próximo reload.
    setExcludedDirsProvider(() => settingsStore.get("excludeGlobs"));
    setAvatarPhotosProvider(() => settingsStore.get("showAvatarPhotos"));
    this.applyBlameSettings();
    this.applyChangeSettings();

    // Ferramentas de leitura para o Claude (no-op se o bridge não existir).
    this.cleanupMcpTools = registerGitlensMcpTools(
      () => this.getBlameRepo()?.dir ?? null,
    );
  }

  // ==========================================================
  // Page — página nativa do Acode.
  // ==========================================================
  private registerCommands(): void {
    this.commitsGraphPage = createCommitsGraphPage(() => this.getActiveRepo());

    /** NOTE WARING
     *  Avaliar  atalho conflito com outros plugin
     */
    const commands = acode.require("commands") as unknown as Commands;
    commands.addCommand({
      name: GITLENS_OPEN_PAGE_COMMAND,
      description: "Git Scope Lens: Open Commits Graph",
      bindKey: { win: "Ctrl-Alt-G", mac: "Command-Alt-G" },
      exec: () => {
        this.commitsGraphPage?.open();
        return true;
      },
    });
    // em registerCommands():
    commands.addCommand({
      name: "gitlens.toggleBlame",
      description: "Git Scope Lens: Toggle Blame",
      bindKey: { win: "Ctrl-Alt-B" },
      exec: () => {
        const on = this.blame.toggle();
        settingsStore.set("blameEnabled", on);
        window.toast?.(on ? "Blame on" : "Blame off", 1500);
        return true;
      },
    });
    commands.addCommand({
      name: "gitlens.blameNext",
      description: "Git Scope Lens: Next Blame Block",
      //  BUG  atalho nao estava funcionando
      //    bindKey: { win: "Ctrl-Alt-J" },
      exec: () => {
        this.blame.jumpBlock(1);
        return true;
      },
    });
    commands.addCommand({
      name: "gitlens.blameDiagnose",
      description: "Git Scope Lens: Blame Diagnose",
      exec: () => {
        window.toast?.(this.blame.diagnose(), 6000);
        return true;
      },
    });
    commands.addCommand({
      name: "gitlens.blamePrev",
      description: "Git Scope Lens: Previous Blame Block",
      //  BUG  atalho nao estav funcionando
      // FIXME deixar sem atalho
      bindKey: { win: "Ctrl-Alt-K" },
      exec: () => {
        this.blame.jumpBlock(-1);
        return true;
      },
    });
    commands.addCommand({
      name: "gitlens.toggleChangeMarks",
      description: "Git Scope Lens: Toggle Change Marks",
      exec: () => {
        const on = this.changeMarks.toggle();
        settingsStore.set("changeMarks", on);
        window.toast?.(
          on ? "Change marks on" : "Change marks off",
          1500,
        );
        return true;
      },
    });
    commands.addCommand({
      name: "gitlens.changeNext",
      description: "Git Scope Lens: Next Change",
      bindKey: { win: "Ctrl-Alt-N" },
      exec: () => {
        this.changeMarks.jump(1);
        return true;
      },
    });
    commands.addCommand({
      name: "gitlens.changePrev",
      description: "Git Scope Lens: Previous Change",
      bindKey: { win: "Ctrl-Alt-P" },
      exec: () => {
        this.changeMarks.jump(-1);
        return true;
      },
    });
    commands.addCommand({
      name: "gitlens.changeToggleBase",
      description: "Git Scope Lens: Change Marks — compare with index / HEAD",
      exec: () => {
        this.changeMarks.toggleBase();
        return true;
      },
    });

    // Trocar branch via Palette (Ctrl+Shift+P do próprio Acode — sem bindKey)
    this.cleanupCheckoutCommand = registerPaletteCommand({
      name: "gitlens.checkoutBranch",
      description: "Git Scope Lens: Switch branches",
      placeholder: "Select the branch...",
      getItems: async () => {
        const repo = this.getActiveRepo();
        if (!repo) {
          window.toast?.("No active Git", 2500);
          return [];
        }
        return repo.listBranches();
      },
      onSelect: async (branchName) => {
        const repo = this.getActiveRepo();
        if (!repo) return;
        if (blockedByUnsaved(repo.dir)) return;

        try {
          await repo.checkoutBranch(branchName);
          window.toast?.(`Branch: ${branchName}`, 2000);
        } catch (err) {
          notifyGitError(err);
        }
      },
    });
  }

  /**
   * Ponto único de acesso ao repo ativo.
   * Não depende só de this.sidebar (ele só existe depois que a aba abre).
   */
  private async saveAuthorSetting(key: "userName" | "userEmail", value: string): Promise<void> {
    // Campo vazio não apaga o que já existe no Git.
    if (!value) return;
    if (key === "userEmail" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      notifyWarning("Invalid email.");
      return;
    }
    const repo = this.getActiveRepo();
    if (!repo) {
      notifyWarning("Open a repository to set the Git author.");
      return;
    }
    try {
      await repo.setAuthorField(key === "userName" ? "name" : "email", value);
      settingsStore.set(key, value);
      notifySuccess("Git author updated.");
      document.dispatchEvent(new Event("gl:author-changed"));
    } catch (err) {
      notifyGitError(err);
    }
  }

  /** Volta as settings do plugin ao padrão e aplica na hora. */
  private async resetSettings(): Promise<void> {
    const confirm = acode.require("confirm") as unknown as (
      title: string,
      message: string,
    ) => Promise<boolean>;
    const ok = await confirm(
      "Reset settings",
      "Restore Git Scope Lens defaults? Saved GitHub and GitLab tokens are deleted.",
    );
    if (!ok) return;
    // Apaga o segredo guardado, não só a marca nas settings.
    const cleared = await Promise.all([
      saveToken("githubToken", ""),
      saveToken("gitlabToken", ""),
    ]);
    if (cleared.includes(false)) notifyWarning("Could not delete a saved token.");
    settingsStore.reset();
    this.applyBlameSettings();
    this.applyChangeSettings();
    this.sidebar?.applyStatusBar();
    notifySuccess("Settings restored. Reopen this page to see them.");
  }

  /** Liga/desliga as marcas de mudança conforme a setting "Marcas de mudança no editor". */
  private applyChangeSettings(): void {
    const on = settingsStore.getAll().changeMarks;
    if (on && !this.changeMarks.isEnabled) this.changeMarks.start();
    else if (!on && this.changeMarks.isEnabled) this.changeMarks.stop();
  }

  /** Aplica as settings do blame: liga/desliga e redesenha com a aparência atual. */
  private applyBlameSettings(): void {
    const cfg = settingsStore.getAll();
    this.blameAppearance = {
      gutter: cfg.blameGutterPosition,
      inline: cfg.showBlameInline,
    };
    if (cfg.blameEnabled && !this.blame.isEnabled) this.blame.start();
    else if (!cfg.blameEnabled && this.blame.isEnabled) this.blame.stop();
    else this.blame.redraw();
    this.changeMarks.redraw(); // a posição do blame muda o espaço das marcas
  }

  /**
   * Repo para o blame: usa o da sidebar se ela já foi aberta; senão cai no
   * RepoWatcher próprio (que também grava Path_ProjectRoot para o SAF).
   */
  private getBlameRepo(): { dir: string } | null {
    const repo = this.getActiveRepo();
    if (repo) return repo;
    const state = this.blameRepoWatcher?.get();
    return state?.status === "ready" ? { dir: state.dir } : null;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private getActiveRepo(): /* GitRepo */ any | null {
    return this.sidebar?.getActiveRepo?.() ?? null;
    // Ideal: resolver pelo workspace/folder, independente da UI
  }

  // ==========================================================
  // Sidebar — conteúdo do plugin, ocupa 100% do espaço.
  // ==========================================================
  private addSidebarApp(): void {
    if (!this.sidebarApps) return;

    this.sidebarApps.add(
      this.iconClass,
      this.sidebarAppId,
      "Git Scope Acode",
      (container: HTMLElement) => {
        container.className = "container-sidebar-lens";

        const body = document.createElement("div");
        body.className = "container-sidebar-lens__body";

        body.addEventListener("touchstart", (e) => e.stopPropagation(), {
          passive: true,
        });
        body.addEventListener("touchmove", (e) => e.stopPropagation(), {
          passive: true,
        });

        body.innerHTML = "";
        // Commit feito pelo plugin: atualiza o blame do editor na hora
        // (sem isso ele só notaria o HEAD novo no próximo poll, ~3 s).
        this.sidebar = new Sidebar(body, {
          onCommit: () => {
            this.blame.refresh();
          },
        });

        container.appendChild(body);

        this.visibilityObserver = new IntersectionObserver(([entry]) => {
          this.sidebar?.setVisible(entry.isIntersecting);
        });
        this.visibilityObserver.observe(container);
      },
      false,
      () => {
        this.sidebar?.refreshHeadNow();
      },
    );
  }

  // ==========================================================
  // Settings — página NATIVA do Acode.
  // ⚠️ Deve ser um GETTER na INSTÂNCIA (não dentro de um método),
  // por isso foi movido pra fora de qualquer método.
  // ==========================================================
  get setting() {
    const config = settingsStore.getAll();

    const list: NativeSettingItem[] = FIELDS.map((field) => {
      if (field.type === "boolean") {
        return {
          key: field.key,
          text: field.label,
          checkbox: !!config[field.key],
        };
      }

      if (field.type === "select") {
        const opts = field.options ?? [];
        return {
          key: field.key,
          text: field.label,
          select: opts,
          value: config[field.key],
          valueText: (v: unknown) =>
            opts.find(([val]) => val === v)?.[1] ?? String(v),
        };
      }

      if (field.type === "password") {
        return {
          key: field.key,
          text: field.label,
          prompt: field.label,
          promptType: "password",
          // O token nunca vai para a tela: a máscara só indica que há um salvo.
          value: config[field.key] ? TOKEN_MASK : "",
          valueText: (v: unknown) => (v ? TOKEN_MASK : "Not set"),
        };
      }

      return {
        key: field.key,
        text: field.label,
        prompt: field.label,
        promptType: field.type,
        value: config[field.key],
      };
    });

    list.push({ key: "resetDefaults", text: "Reset settings to default" });

    return {
      list,
      cb: (key: string, value: unknown) => {
        if (key === "resetDefaults") {
          void this.resetSettings();
          return;
        }
        if (isTokenKey(key)) {
          const raw = String(value ?? "");
          // Confirmou sem trocar (ou só mexeu na máscara): mantém o salvo.
          const token = raw.replace(/•/g, "").trim();
          if (raw && !token) return;
          void saveToken(key, token).then((ok) => {
            if (!ok)
              window.toast?.(
                "Could not save the token securely.",
                3000,
              );
          });
          // Só o saveToken grava: o token puro não pode ir para o settings.
          return;
        }

        // Autor: vale o que está no Git; só entra no settings depois de gravado.
        if (key === "userName" || key === "userEmail") {
          void this.saveAuthorSetting(key, String(value ?? "").trim());
          return;
        }

        const field = FIELDS.find((f) => f.key === key);
        const parsed = field?.type === "number" ? Number(value) : value;
        settingsStore.set(
          key as keyof GitlensConfig,
          parsed as GitlensConfig[keyof GitlensConfig],
        );
        if (
          key === "blameEnabled" ||
          key === "showBlameInline" ||
          key === "blameGutterPosition"
        ) {
          this.applyBlameSettings();
        }
        if (key === "changeMarks") this.applyChangeSettings();
        if (key === "enableStatusBar") this.sidebar?.applyStatusBar();
      },
    };
  }

  async destroy(): Promise<void> {
    this.visibilityObserver?.disconnect();
    this.visibilityObserver = null;
    if (this.sidebarApps) {
      this.sidebarApps.remove(this.sidebarAppId);
    }
    this.sidebar?.destroy();

    const commands = acode.require("commands") as unknown as Commands;
    commands.removeCommand(GITLENS_OPEN_PAGE_COMMAND);
    for (const name of [
      "gitlens.toggleBlame",
      "gitlens.blameNext",
      "gitlens.blamePrev",
      "gitlens.blameDiagnose",
      "gitlens.toggleChangeMarks",
      "gitlens.changeNext",
      "gitlens.changePrev",
      "gitlens.changeToggleBase",
    ]) {
      try {
        commands.removeCommand(name);
      } catch {
        /* já removido */
      }
    }
    this.blame.stop();
    this.changeMarks.stop();
    this.blameRepoWatcher?.destroy();
    this.blameRepoWatcher = null;

    this.cleanupCheckoutCommand?.();
    this.cleanupCheckoutCommand = null;

    this.cleanupMcpTools?.();
    this.cleanupMcpTools = null;

    this.commitsGraphPage?.close();
    this.commitsGraphPage = null;

    teardownGitEnv();
    document.getElementById(STYLE_ID)?.remove();
  }
}

if (window.acode) {
  const acodePlugin = new GitScopeLens();

  acode.setPluginInit(
    plugin.id,
    async (baseUrl, $page, options) => {
      const { cacheFileUrl, cacheFile, ctx } = options as typeof options & {
        ctx?: SecretStore;
      };
      setSecretStore(ctx);
      void migrateTokens();
      acodePlugin.baseUrl = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
      await acodePlugin.init($page, cacheFile, cacheFileUrl);
    },
    acodePlugin.setting,
  );

  acode.setPluginUnmount(plugin.id, () => {
    void acodePlugin.destroy();
  });
}
