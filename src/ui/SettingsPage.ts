// src/ui/SettingsPage.ts

/**
 * TODO 
 * CLAUDE  TEXTOS PARA O USUáRIO DEIXAR EM INGLÊS
 */

import type { GitlensConfig } from "../utils/settingsStore";

export const FIELDS: Array<{
  key: keyof GitlensConfig;
  label: string;
  type: "text" | "email" | "number" | "boolean" | "password" | "select";
  /** só para type "select": [valor, rótulo] */
  options?: Array<[string, string]>;
}> = [
  { key: "userName",         label: "Name (git config)",     type: "text" },
  { key: "userEmail",        label: "Email (git config)",    type: "email" },
  { key: "defaultRemote",    label: "Default remote",        type: "text" },
  { key: "defaultBranch",    label: "Default branch",        type: "text" },
  { key: "gitlabHost",       label: "GitLab host",           type: "text" },
  { key: "autoFetchInterval",label: "Fetch interval (ms)",   type: "number" },
  { key: "diffTool",         label: "Diff tool",             type: "text" },
  { key: "excludeGlobs",     label: "Folders excluded from scan", type: "text" },
  { key: "blameEnabled",     label: "Editor blame",          type: "boolean" },
  { key: "changeMarks",      label: "Editor change markers", type: "boolean" },
  { key: "showBlameInline",  label: "End-of-line blame",     type: "boolean" },
  {
    key: "blameGutterPosition",
    label: "Blame gutter bars",
    type: "select",
    options: [
      ["left", "Left edge"],
      ["inner", "Next to code"],
      ["off", "Hidden"],
    ],
  },
  {
    key: "graphStyle",
    label: "Graph style",
    type: "select",
    options: [
      ["compact", "Compact"],
      ["detailed", "Detailed"],
    ],
  },
  {
    key: "graphCommitMeta",
    label: "Commit details line (hash · author · date)",
    type: "select",
    options: [
      ["auto", "Detailed style only"],
      ["show", "Always show"],
      ["hide", "Hidden"],
    ],
  },
  { key: "showAvatarPhotos", label: "Author photos (Gravatar / GitHub)", type: "boolean" },
  { key: "enableStatusBar",  label: "Status bar",            type: "boolean" },
  { key: "enableNotifications", label: "Notifications",      type: "boolean" },
  { key: "githubToken",      label: "GitHub token",          type: "password" },
  { key: "gitlabToken",      label: "GitLab token",          type: "password" },
];

// NOTA: com FIELDS exportado, a página nativa de Settings do Acode
// (Configurações > Plugins > este plugin, ver main.ts -> get setting())
// já cobre os mesmos campos via prompt/checkbox — inclusive os tokens,
// como password. Esta função só é necessária se você quiser uma UI
// própria (dentro do plugin, fora do menu nativo); do contrário pode
// ser removida.
export function createSettingsPage() {
  return {
    async open() {
      // Aqui você monta um <div> com um <input> por campo
      // e um botão "Salvar" que chama settingsStore.setMany(...)
      // Para os tokens, chama saveToken("githubToken" | "gitlabToken", await prompt(...)).
      // Ver seu CommitsGraphPage.ts como referência de estrutura.
    },
    close() { /* ... */ },
  };
}