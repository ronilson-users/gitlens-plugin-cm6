// ui/icons.ts - Ícones otimizados para alto contraste

const svg = (path: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" ` +
  `stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;

// Guia de início (livro aberto) — precisa ficar DEPOIS do helper svg.
export const ICON_START_GUIDE = svg(`
  <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/>
  <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>
`);

// ============================================================================
// GIT & REPOSITÓRIO
// ============================================================================

export const ICON_BRANCH = svg(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="6" cy="18" r="3"/>
  <path d="M6 9v6"/>
  <path d="M18 9a9 9 0 0 1-9 9"/>
  <circle cx="18" cy="6" r="3"/>
`);

export const ICON_COMMIT = svg(`
  <circle cx="12" cy="12" r="4"/>
  <line x1="2" y1="12" x2="8" y2="12"/>
  <line x1="16" y1="12" x2="22" y2="12"/>
`);

export const ICON_HISTORY = svg(`
  <circle cx="12" cy="12" r="10"/>
  <polyline points="12 6 12 12 16 14"/>
`);

export const ICON_REMOTE = svg(`
  <rect x="2" y="4" width="20" height="6" rx="2"/>
  <rect x="2" y="14" width="20" height="6" rx="2"/>
  <line x1="6" y1="7" x2="6.01" y2="7"/>
  <line x1="6" y1="17" x2="6.01" y2="17"/>
`);

export const ICON_CLOUD = svg(`
  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
`);

export const ICON_AUTHOR = svg(`
  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
  <circle cx="12" cy="7" r="4"/>
`);

export const ICON_TAG = svg(`
  <path d="M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3.24H4a1 1 0 0 0-1 1v5.59a2 2 0 0 0 .59 1.41l9.58 9.59a2 2 0 0 0 2.82 0l4.59-4.59a2 2 0 0 0 .01-2.83Z"/>
  <circle cx="7.5" cy="7.5" r="1.5"/>
`);

export const ICON_STASH = svg(`
  <rect x="3" y="4" width="18" height="4" rx="1"/>
  <path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/>
  <line x1="10" y1="12" x2="14" y2="12"/>
`);

export const ICON_MERGE = svg(`
  <circle cx="18" cy="18" r="3"/>
  <circle cx="6" cy="6" r="3"/>
  <path d="M6 9v12"/>
  <path d="M18 15V9a9 9 0 0 0-9-9"/>
`);

export const ICON_PULL_REQUEST = svg(`
  <circle cx="18" cy="18" r="3"/>
  <circle cx="6" cy="6" r="3"/>
  <path d="M13 6h3a2 2 0 0 1 2 2v7"/>
  <line x1="6" y1="9" x2="6" y2="21"/>
`);

// ============================================================================
// AÇÕES & ALTERAÇÕES
// ============================================================================

export const ICON_PLUS = svg(`
  <path d="M12 5v14M5 12h14"/>
`);

export const ICON_EDIT = svg(`
  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
`);

export const ICON_CHECK_SQUARE = svg(`
  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
  <polyline points="9 12 11 14 15 10"/>
`);

export const ICON_ARROW_UP = svg(`
  <line x1="12" y1="19" x2="12" y2="5"/>
  <polyline points="5 12 12 5 19 12"/>
`);

export const ICON_ARROW_DOWN = svg(`
  <line x1="12" y1="5" x2="12" y2="19"/>
  <polyline points="19 12 12 19 5 12"/>
`);

export const ICON_REFRESH = svg(`
  <path d="M21.5 2v6h-6"/>
  <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
`);

export const ICON_SEARCH = svg(`
  <circle cx="11" cy="11" r="8"/>
  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
`);

// ============================================================================
// AÇÕES GLOBAIS
// ============================================================================

export const ICON_COPY = svg(`
  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
`);

export const ICON_SETTINGS = svg(`
  <circle cx="12" cy="12" r="3"/>
  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
`);

export const ICON_TRASH = svg(`
  <polyline points="3 6 5 6 21 6"/>
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
`);

export const ICON_SUCCESS =
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" ` +
  `stroke-linecap="round" stroke-linejoin="round">` +
  `<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>` +
  `<polyline points="22 4 12 14.01 9 11.01"/>` +
  `</svg>`;

export const ICON_INFO =
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" ` +
  `stroke-linecap="round" stroke-linejoin="round">` +
  `<circle cx="12" cy="12" r="10"/>` +
  `<line x1="12" y1="16" x2="12" y2="12"/>` +
  `<line x1="12" y1="8" x2="12.01" y2="8"/>` +
  `</svg>`;

export const ICON_WARNING =
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" ` +
  `stroke-linecap="round" stroke-linejoin="round">` +
  `<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>` +
  `<line x1="12" y1="9" x2="12" y2="13"/>` +
  `<line x1="12" y1="17" x2="12.01" y2="17"/>` +
  `</svg>`;

export const ICON_ERROR =
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" ` +
  `stroke-linecap="round" stroke-linejoin="round">` +
  `<circle cx="12" cy="12" r="10"/>` +
  `<line x1="15" y1="9" x2="9" y2="15"/>` +
  `<line x1="9" y1="9" x2="15" y2="15"/>` +
  `</svg>`;

// ============================================================================
// ESTRUTURA DE ARQUIVOS
// ============================================================================

export const ICON_FILE = svg(`
  <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
  <polyline points="13 2 13 9 20 9"/>
`);

export const ICON_FILE_PLUS = svg(`
  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
  <polyline points="14 2 14 8 20 8"/>
  <line x1="12" y1="18" x2="12" y2="12"/>
  <line x1="9" y1="15" x2="15" y2="15"/>
`);

export const ICON_FOLDER = svg(`
  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
`);

// ============================================================================
// AÇÕES DE LINHA
// ============================================================================

export const ICON_LINE_HISTORY = svg(`
  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
`);

// ============================================================================
// REPOSITÓRIOS / WORKTREE
// ============================================================================

export const ICON_REPO = svg(`
  <path d="M4 4h6l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>
`);

export const ICON_WORKTREE = svg(`
  <circle cx="6" cy="6" r="2.5"/>
  <circle cx="6" cy="18" r="2.5"/>
  <circle cx="18" cy="8" r="2.5"/>
  <path d="M6 8.5v7"/>
  <path d="M18 10.5c0 4-4 5-8.5 5"/>
`);

export const ICON_CHECK = svg(`
  <polyline points="20 6 9 17 4 12"/>
`);

export const ICON_MORE = svg(`
  <circle cx="5" cy="12" r="1.5"/>
  <circle cx="12" cy="12" r="1.5"/>
  <circle cx="19" cy="12" r="1.5"/>
`);

// ============================================================================
// NAVEGAÇÃO
// ============================================================================

export const ICON_CHEVRON_CLOSED = svg(`
  <polyline points="9 6 15 12 9 18"/>
`);

export const ICON_CHEVRON_OPEN = svg(`
  <polyline points="6 9 12 15 18 9"/>
`);

export const ICON_CHEVRON = ICON_CHEVRON_OPEN;

// ============================================================================
// ÍCONES DO GRAFO / HISTÓRICO VISUAL (baseados na imagem)
// ============================================================================

export const ICON_COMMIT_GRAPH = svg(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="6" cy="18" r="3"/>
  <circle cx="18" cy="12" r="3"/>
  <path d="M6 9v6"/>
  <path d="M6 12h9"/>
`);

export const ICON_COMMIT_NODE = svg(`
  <circle cx="12" cy="12" r="4"/>
  <line x1="12" y1="2" x2="12" y2="8"/>
  <line x1="12" y1="16" x2="12" y2="22"/>
`);

export const ICON_COMMIT_MERGE = svg(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="18" cy="18" r="3"/>
  <path d="M6 9v9"/>
  <path d="M6 12h6a3 3 0 0 1 3 3v3"/>
`);

export const ICON_FOCUS = svg(`
  <circle cx="12" cy="12" r="10"/>
  <circle cx="12" cy="12" r="6"/>
  <circle cx="12" cy="12" r="2"/>
`);

export const ICON_FILE_HISTORY = svg(`
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
  <path d="M3 3v5h5"/>
  <path d="M12 7v5l4 2"/>
`);

// ============================================================================
// DIFF / COMPARE
// ============================================================================

export const ICON_DIFF = svg(`
  <path d="M4 4h6v16H4z"/>
  <path d="M14 4h6v16h-6z"/>
  <line x1="16" y1="8" x2="18" y2="8"/>
  <line x1="16" y1="12" x2="18" y2="12"/>
  <line x1="16" y1="16" x2="18" y2="16"/>
`);

export const ICON_COMPARE = svg(`
  <path d="M12 3v18"/>
  <path d="M7 8 3 12l4 4"/>
  <path d="M17 8l4 4-4 4"/>
  <line x1="3" y1="12" x2="21" y2="12"/>
`);

// ============================================================================
// ÍCONES EXTRAS PARA BADGES DO GRAFO
// ============================================================================

// Monitor com check (branch local / main)
export const ICON_LOCAL_BRANCH = svg(`
  <rect x="2" y="3" width="20" height="14" rx="2"/>
  <path d="M8 21h8"/>
  <path d="M12 17v4"/>
  <polyline points="9 10 11 12 15 8"/>
`);

// GitHub (octocat simplificado)
export const ICON_GITHUB = svg(`
  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
`);

// Círculo tracejado (Working Changes)
export const ICON_WORKING_CHANGES = svg(`
  <circle cx="12" cy="12" r="9" stroke-dasharray="4 4"/>
`);

// Nuvem com seta para baixo (fetch/pull)
export const ICON_CLOUD_DOWN = svg(`
  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
  <polyline points="12 11 12 17"/>
  <polyline points="9 14 12 17 15 14"/>
`);

// Nuvem com seta para cima (push)
export const ICON_CLOUD_UP = svg(`
  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
  <polyline points="12 17 12 11"/>
  <polyline points="9 14 12 11 15 14"/>
`);

// ============================================================================
// TYPES & UTILITY FUNCTIONS
// ============================================================================

export type IconName =
  | "branch"
  | "commit"
  | "history"
  | "remote"
  | "cloud"
  | "author"
  | "tag"
  | "stash"
  | "merge"
  | "pull-request"
  | "plus"
  | "edit"
  | "check-square"
  | "arrow-up"
  | "arrow-down"
  | "refresh"
  | "search"
  | "copy"
  | "settings"
  | "trash"
  | "file"
  | "file-plus"
  | "folder"
  | "chevron"
  | "line-history"
  | "commit-graph"
  | "commit-node"
  | "commit-merge"
  | "focus"
  | "file-history" // Novos
  | "start-guide" // Novos
  | "repo"
  | "worktree"
  | "check"
  | "more"
  | "diff"
  | "compare"
  | "local-branch"
  | "github"
  | "working-changes"
  | "cloud-down"
  | "cloud-up";


export const ICONS: Record<IconName, string> = {
  branch: ICON_BRANCH,
  commit: ICON_COMMIT,
  history: ICON_HISTORY,
  remote: ICON_REMOTE,
  cloud: ICON_CLOUD,
  author: ICON_AUTHOR,
  tag: ICON_TAG,
  repo: ICON_REPO,
  worktree: ICON_WORKTREE,
  check: ICON_CHECK,
  more: ICON_MORE,
  stash: ICON_STASH,
  merge: ICON_MERGE,
  "pull-request": ICON_PULL_REQUEST,
  plus: ICON_PLUS,
  edit: ICON_EDIT,
  "check-square": ICON_CHECK_SQUARE,
  "arrow-up": ICON_ARROW_UP,
  "arrow-down": ICON_ARROW_DOWN,
  refresh: ICON_REFRESH,
  search: ICON_SEARCH,
  copy: ICON_COPY,
  settings: ICON_SETTINGS,
  trash: ICON_TRASH,
  file: ICON_FILE,
  "file-plus": ICON_FILE_PLUS,
  folder: ICON_FOLDER,
  chevron: ICON_CHEVRON,
  "line-history": ICON_LINE_HISTORY,
  "commit-graph": ICON_COMMIT_GRAPH,
  "commit-node": ICON_COMMIT_NODE,
  "commit-merge": ICON_COMMIT_MERGE,
  focus: ICON_FOCUS,
  "file-history": ICON_FILE_HISTORY,
  "start-guide": ICON_START_GUIDE,
  diff: ICON_DIFF,
  compare: ICON_COMPARE,
  "local-branch": ICON_LOCAL_BRANCH,
  github: ICON_GITHUB,
  "working-changes": ICON_WORKING_CHANGES,
  "cloud-down": ICON_CLOUD_DOWN,
  "cloud-up": ICON_CLOUD_UP,
};

export const getIcon = (name: IconName): string | undefined => ICONS[name];
