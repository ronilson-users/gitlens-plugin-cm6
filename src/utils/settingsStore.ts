// src/utils/settingsStore.ts
// A tipagem oficial só aceita chaves de ISettings; a nossa é própria do plugin.
// Lido só no uso: importar este módulo fora do Acode (testes) não pode quebrar.
const acodeSettings = () =>
  acode.require("settings") as unknown as {
    get(key: string): Partial<GitlensConfig> | undefined;
    update(settings: Record<string, unknown>): Promise<void>;
  };

export type BlameGutterPosition = "left" | "inner" | "off";

export interface GitlensConfig {
  githubToken: string;
  gitlabToken: string;
  gitlabHost: string;
  defaultRemote: string;
  defaultBranch: string;
  userName: string;
  userEmail: string;
  autoFetchInterval: number;
  blameEnabled: boolean;
  showBlameInline: boolean;
  blameGutterPosition: BlameGutterPosition;
  changeMarks: boolean;
  showAvatarPhotos: boolean;
  enableStatusBar: boolean;
  /** Desenho das linhas do Commits Graph. */
  graphStyle: "compact" | "detailed";
  /** Linha hash · autor · data; "auto" mostra só no Detailed. */
  graphCommitMeta: "auto" | "show" | "hide";
  enableNotifications: boolean;
  diffTool: string;
  excludeGlobs: string;
}

const DEFAULTS: GitlensConfig = {
  githubToken: "",
  gitlabToken: "",
  gitlabHost: "https://gitlab.com",
  defaultRemote: "origin",
  defaultBranch: "main",
  userName: "",
  userEmail: "",
  autoFetchInterval: 3000,
  blameEnabled: true,
  showBlameInline: true,
  blameGutterPosition: "left",
  changeMarks: true,
  showAvatarPhotos: false,
  enableStatusBar: true,
  graphStyle: "compact",
  graphCommitMeta: "auto",
  enableNotifications: true,
  diffTool: "native",
  excludeGlobs: "node_modules,dist,.git",
};

const KEY = "gitlens.config";

// Campo de plugin é criado direto em `value` (docs do Acode); o update() salva.
function persist(config: GitlensConfig): void {
  const settings = acodeSettings() as ReturnType<typeof acodeSettings> & {
    value?: Record<string, unknown>;
  };
  if (settings.value) settings.value[KEY] = config;
  settings.update({ [KEY]: config });
}

export const settingsStore = {
  getAll(): GitlensConfig {
    const raw = acodeSettings().get(KEY);
    return { ...DEFAULTS, ...(raw ?? {}) };
  },

  get<K extends keyof GitlensConfig>(key: K): GitlensConfig[K] {
    return this.getAll()[key];
  },

  set<K extends keyof GitlensConfig>(key: K, value: GitlensConfig[K]): void {
    persist({ ...this.getAll(), [key]: value });
  },

  setMany(patch: Partial<GitlensConfig>): void {
    persist({ ...this.getAll(), ...patch });
  },

  /** Volta tudo ao padrão; só o autor fica, pois o valor dele está no Git. */
  reset(): void {
    const { userName, userEmail } = this.getAll();
    persist({ ...DEFAULTS, userName, userEmail });
  },

  defaults: DEFAULTS,
};