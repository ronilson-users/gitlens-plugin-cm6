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
  { key: "userName",         label: "Nome (git config)",     type: "text" },
  { key: "userEmail",        label: "Email (git config)",    type: "email" },
  { key: "defaultRemote",    label: "Remote padrão",         type: "text" },
  { key: "defaultBranch",    label: "Branch padrão",         type: "text" },
  { key: "gitlabHost",       label: "Host do GitLab",        type: "text" },
  { key: "autoFetchInterval",label: "Intervalo de fetch (ms)", type: "number" },
  { key: "diffTool",         label: "Ferramenta de diff",    type: "text" },
  { key: "excludeGlobs",     label: "Pastas fora do scan",   type: "text" },
  { key: "blameEnabled",     label: "Blame no editor",       type: "boolean" },
  { key: "changeMarks",      label: "Marcas de mudança no editor", type: "boolean" },
  { key: "showBlameInline",  label: "Blame no fim da linha", type: "boolean" },
  {
    key: "blameGutterPosition",
    label: "Barras do blame na margem",
    type: "select",
    options: [
      ["left", "Borda esquerda"],
      ["inner", "Junto ao código"],
      ["off", "Ocultas"],
    ],
  },
  { key: "showAvatarPhotos", label: "Author photos (Gravatar / GitHub)", type: "boolean" },
  { key: "enableStatusBar",  label: "Status bar",            type: "boolean" },
  { key: "enableNotifications", label: "Notificações",       type: "boolean" },
  { key: "githubToken",      label: "Token do GitHub",       type: "password" },
  { key: "gitlabToken",      label: "Token do GitLab",       type: "password" },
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