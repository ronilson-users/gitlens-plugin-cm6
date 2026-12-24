# Plano: tile Contributors (v1, somente leitura)

## Objetivo
Mostrar quem contribuiu nos últimos 200 commits da branch atual.

## Regras
- Cada pessoa: avatar, nome, número de commits e data do último.
- Agrupar por e-mail, sem diferenciar maiúsculas. O nome é o do commit mais recente.
- Ordenar por número de commits; empate pelo commit mais recente.
- A tile avisa: "nos últimos 200 commits" (ou o total lido, se for menor).
- Contar o autor do commit, não o committer. Merges contam.

## Casos de erro
- Repositório sem commits: aviso, sem tratar como erro.
- Falha ao ler o histórico: mensagem na tile.

## Fora da v1
"Carregar tudo", filtrar por pessoa, unir e-mails diferentes, co-autores.

## Tarefas (uma por commit)
1. Agrupamento em `src/core/git/contributors.ts` (função pura), com testes.
2. `src/ui/ContributorsTile.ts` no lugar do placeholder, carregando ao abrir a tile, com estilo. Reaproveitar `avatar.ts`.

## Como conferir
No Termux: `git log -200 --format=%ae | tr A-Z a-z | sort | uniq -c | sort -rn`
