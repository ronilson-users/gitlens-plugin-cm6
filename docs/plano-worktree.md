# Plano: tile Worktree (v1, somente leitura)

## Objetivo
Listar as worktrees do repositório aberto, sem escrever nada no `.git`.

## Regras
- A worktree principal vem no topo, marcada como **atual**.
- Cada worktree ligada mostra: nome da pasta, branch (ou hash curto se o HEAD estiver solto) e o caminho gravado pelo Git.
- Os dados vêm de `.git/worktrees/<nome>/HEAD` e `.git/worktrees/<nome>/gitdir`.
- Sem worktree ligada: aviso com o comando `git worktree add`.

## Casos de erro
- `.git/worktrees` não existe: tratar como lista vazia.
- Uma entrada ilegível: mostrar "não foi possível ler" só nela.
- Outro erro de leitura: mensagem na tile, sem fingir que a lista está vazia.
- Pasta aberta é uma worktree ligada (`.git` é arquivo): aviso de "ainda não suportado".

## Fora da v1
Abrir, criar, remover e podar worktrees. Converter caminhos para `content://`.

## Tarefas (uma por commit)
1. Leitura em `src/core/git/worktrees.ts`, com testes (lista vazia, branch, HEAD solto, entrada quebrada).
2. `src/ui/WorktreeTile.ts` no lugar do placeholder "Worktree" na `Sidebar.ts`, carregando ao abrir a tile, com estilo.
3. Aviso para pasta que é worktree ligada. Antes, conferir como o `RepoWatcher` trata `.git` como arquivo.

## Como conferir
No Termux: `git worktree add ../teste-wt -b teste-wt`, abrir a tile e comparar com `git worktree list`.
