// statusMap.ts
//
// Mapeia o código de status de 3 dígitos do isomorphic-git
// (formato "HEAD-WORKDIR-STAGE") para símbolo/cor/descrição exibidos na UI.
// https://isomorphic-git.org/docs/en/statusMatrix
//
// Dígitos (cada um é o ÍNDICE da primeira versão igual, não um "estado"):
//   HEAD:    0 = ausente no commit atual   | 1 = presente
//   WORKDIR: 0 = ausente                   | 1 = idêntico ao HEAD    | 2 = diferente do HEAD
//   STAGE:   0 = ausente no index          | 1 = idêntico ao HEAD
//            2 = idêntico ao WORKDIR       | 3 = diferente de HEAD e do WORKDIR
//
// Atenção: o statusMatrix compara só o CONTEÚDO (hash). Mudança apenas de
// modo (ex.: 100755 -> 100644) não aparece aqui, mesmo que o git nativo
// (Termux) a mostre como "modified".
//
// As cores usam as variáveis semânticas da paleta git definida em
// index.scss (--git-added/modified/deleted/...), as mesmas usadas em
// Tile/Sidebar, para manter consistência visual com o tema.

type StatusInfo = { symbol: string; color: string; desc: string };

const statusMap = new Map<string, StatusInfo>([
  // --- Arquivo novo (ausente no HEAD) ---
  ['0-2-0', { symbol: 'U', color: 'var(--git-untracked)', desc: 'Untracked' }],
  ['0-2-2', { symbol: 'A', color: 'var(--git-added)', desc: 'Added' }],
  ['0-2-3', { symbol: 'A', color: 'var(--git-added)', desc: 'Added, with unstaged changes' }],
  ['0-0-3', { symbol: 'D', color: 'var(--git-deleted)', desc: 'Added, then deleted from disk' }],

  // --- Arquivo rastreado, modificado ---
  ['1-2-1', { symbol: 'M', color: 'var(--git-modified)', desc: 'Modified (unstaged)' }],
  ['1-2-2', { symbol: 'M', color: 'var(--git-modified)', desc: 'Modified (staged)' }],
  ['1-2-3', { symbol: 'M', color: 'var(--git-modified)', desc: 'Modified (staged) with unstaged' }],
  ['1-1-3', { symbol: 'M', color: 'var(--git-modified)', desc: 'Staged change reverted on disk' }],

  // --- Arquivo rastreado, apagado / removido do index ---
  ['1-0-1', { symbol: 'D', color: 'var(--git-deleted)', desc: 'Deleted (unstaged)' }],
  ['1-0-0', { symbol: 'D', color: 'var(--git-deleted)', desc: 'Deleted (staged)' }],
  ['1-0-3', { symbol: 'D', color: 'var(--git-deleted)', desc: 'Modified (staged), then deleted from disk' }],
  ['1-1-0', { symbol: 'D', color: 'var(--git-deleted)', desc: 'Removed from index (file kept on disk)' }],
  ['1-2-0', { symbol: 'D', color: 'var(--git-deleted)', desc: 'Removed from index (file modified on disk)' }],

  ['default', { symbol: '??', color: 'var(--git-ignored)', desc: 'Unknown' }],
]);

export function getStatusSymbolAndColor(key: string): StatusInfo {
  return statusMap.get(key) ?? statusMap.get('default')!;
}
