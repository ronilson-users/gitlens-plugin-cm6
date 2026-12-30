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
  showAvatarPhotos: true,
  enableStatusBar: true,
  enableNotifications: true,
  diffTool: "native",
  excludeGlobs: "node_modules,dist,.git",
};

const KEY = "gitlens.config";

export const settingsStore = {
  getAll(): GitlensConfig {
    const raw = acodeSettings().get(KEY);
    return { ...DEFAULTS, ...(raw ?? {}) };
  },

  get<K extends keyof GitlensConfig>(key: K): GitlensConfig[K] {
    return this.getAll()[key];
  },

  set<K extends keyof GitlensConfig>(key: K, value: GitlensConfig[K]): void {
    const next = { ...this.getAll(), [key]: value };
    acodeSettings().update({ [KEY]: next });
  },

  setMany(patch: Partial<GitlensConfig>): void {
    const next = { ...this.getAll(), ...patch };
    acodeSettings().update({ [KEY]: next });
  },

  reset(): void {
    acodeSettings().update({ [KEY]: DEFAULTS });
  },

  defaults: DEFAULTS,
};