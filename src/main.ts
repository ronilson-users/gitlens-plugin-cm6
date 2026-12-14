/* TODO  */

// main.ts
import plugin from "../plugin.json";
import { Sidebar } from "./ui/Sidebar";
import { createGitlensPage, type GitlensPage } from "./ui/GitlensPage";
import { FIELDS } from "./ui/SettingsPage";
import { settingsStore, type GitlensConfig } from "./utils/settingsStore";
import { saveToken, type TokenKey } from "./utils/tokenStore";
import { setupGitEnv } from "./utils/setupGitEnv";
import { registerPaletteCommand } from "./utils/paletteCommand";
import { notifyGitError } from "./ui/notify"; // ajuste o path se necessário

import "./css/main.scss";

// -----------------------------------------------------------------
// Tipagem mínima da API `commands` do Acode (Utilities > Commands).
// Se o projeto já tiver essa interface em globals.d.ts, remova a
// duplicata daqui e importe de lá.
// Referência: https://docs.acode.app/docs/utilities/commands
// -----------------------------------------------------------------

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
  prompt?: boolean;
  promptType?: "text" | "number" | "email" | "password" | "tel" | "url";
  promptOptions?: {
    match?: RegExp;
    required?: boolean;
    placeholder?: string;
    test?: (value: unknown) => boolean;
  };
}

const TOKEN_KEYS = new Set<TokenKey>(["githubToken", "gitlabToken"]);

function isTokenKey(key: string): key is TokenKey {
  return TOKEN_KEYS.has(key as TokenKey);
}

class GitlensPlugin {
  baseUrl = "";
  sidebarAppId = plugin.id;
  iconClass = "Gitlens_Acode";
  private sidebar: Sidebar | null = null;
  private visibilityObserver: IntersectionObserver | null = null;
  private gitlensPage: GitlensPage | null = null;

  private sidebarApps: Acode.SidebarApps | null = null;

  /** cleanup do comando de checkout via palette */
  private cleanupCheckoutCommand: (() => void) | null = null;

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
    await setupGitEnv();

    this.sidebarApps = acode.require("sidebarApps");

    acode.addIcon(this.iconClass, `${this.baseUrl}assets/icon.svg`);

    this.addSidebarApp();
    this.registerCommands();
  }

  // ==========================================================
  // Page — página nativa do Acode.
  // ==========================================================
  private registerCommands(): void {
    this.gitlensPage = createGitlensPage(() => this.getActiveRepo());

    const commands = acode.require("commands") as Commands;
    commands.addCommand({
      name: GITLENS_OPEN_PAGE_COMMAND,
      description: "GitLens: Open Commits Graph",
      bindKey: { win: "Ctrl-Alt-G", mac: "Command-Alt-G" },
      exec: () => {
        this.gitlensPage?.open();
        return true;
      },
    });

    // Trocar branch via Palette (Ctrl+Shift+P do próprio Acode — sem bindKey)
    this.cleanupCheckoutCommand = registerPaletteCommand({
      name: "gitlens.checkoutBranch",
      description: "GitLens: Switch branches",
      placeholder: "Select the branch...",
      getItems: async () => {
        const repo = this.getActiveRepo();
        if (!repo) {
          window.toast?.("Nenhum repositório Git ativo", 2500);
          return [];
        }
        return repo.listBranches();
      },
      onSelect: async (branchName) => {
        const repo = this.getActiveRepo();
        if (!repo) return;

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
      "Git Lens Acode",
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
        this.sidebar = new Sidebar(body);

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

      if (field.type === "password") {
        const hasValue = !!config[field.key];
        return {
          key: field.key,
          text: field.label,
          prompt: true,
          promptType: "password",
          value: "",
          valueText: () => (hasValue ? "•".repeat(8) : "Não definido"),
        };
      }

      return {
        key: field.key,
        text: field.label,
        prompt: true,
        promptType: field.type,
        value: config[field.key],
      };
    });

    return {
      list,
      cb: (key: string, value: unknown) => {
        if (isTokenKey(key)) {
          void saveToken(key, String(value ?? ""));
          return;
        }

        const field = FIELDS.find((f) => f.key === key);
        const parsed = field?.type === "number" ? Number(value) : value;
        settingsStore.set(
          key as keyof GitlensConfig,
          parsed as GitlensConfig[keyof GitlensConfig],
        );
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

    const commands = acode.require("commands") as Commands;
    commands.removeCommand(GITLENS_OPEN_PAGE_COMMAND);

    this.cleanupCheckoutCommand?.();
    this.cleanupCheckoutCommand = null;

    this.gitlensPage?.close();
    this.gitlensPage = null;

    console.log("Plugin destruído");
  }
}

if (window.acode) {
  const acodePlugin = new GitlensPlugin();

  acode.setPluginInit(
    plugin.id,
    async (baseUrl, $page, { cacheFileUrl, cacheFile }) => {
      acodePlugin.baseUrl = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
      await acodePlugin.init($page, cacheFile, cacheFileUrl);
    },
    // ⚠️ Acesso via getter da instância (não é método).
    acodePlugin.setting,
  );

  acode.setPluginUnmount(plugin.id, () => {
    void acodePlugin.destroy();
  });
}