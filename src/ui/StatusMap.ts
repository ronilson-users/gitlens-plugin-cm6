// statusMap.ts
//
// Mapeia o código de status de 3 dígitos do isomorphic-git
// (formato "HEAD-WORKDIR-STAGE", cada um 0..3 conforme a doc do
// `statusMatrix`) para símbolo/cor/descrição exibidos na UI.
//
// Dígitos:
//   HEAD:    0 = ausente no commit atual         | 1 = presente
//   WORKDIR: 0 = ausente | 2 = idêntico ao HEAD   | 3 = diferente do HEAD
//   STAGE:   0 = ausente | 2 = idêntico ao HEAD   | 3 = idêntico ao WORKDIR (staged)
//
// As cores usam as variáveis semânticas da paleta git definida em
// index.scss (--git-added/modified/deleted/...), as mesmas usadas em
// Tile/Sidebar, para manter consistência visual com o tema.
const statusMap = new Map<string, { symbol: string; color: string; desc: string }>([
  ['0-2-0', { symbol: 'U', color: 'var(--git-untracked)', desc: 'Untracked' }],
  ['0-2-2', { symbol: 'A', color: 'var(--git-added)', desc: 'Added' }],
  ['0-0-3', { symbol: 'D', color: 'var(--git-deleted)', desc: 'Deleted' }],
  ['0-2-3', { symbol: 'M', color: 'var(--git-modified)', desc: 'Modified' }],
  ['1-2-1', { symbol: 'M', color: 'var(--git-modified)', desc: 'Modified (unstaged)' }],
  ['1-2-2', { symbol: 'M', color: 'var(--git-modified)', desc: 'Modified (staged)' }],
  ['1-2-3', { symbol: 'M', color: 'var(--git-modified)', desc: 'Modified (staged) with unstaged' }],
  ['1-0-1', { symbol: 'D', color: 'var(--git-deleted)', desc: 'Deleted (unstaged)' }],
  ['1-0-0', { symbol: 'D', color: 'var(--git-deleted)', desc: 'Deleted (staged)' }],
  ['default', { symbol: '??', color: 'var(--git-ignored)', desc: 'Unknown' }],
]);

export function getStatusSymbolAndColor(key: string) {
  return statusMap.get(key) ?? statusMap.get('default')!;
}
