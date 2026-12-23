# Plano: StatusBar da sidebar (v1, somente leitura)

## Objetivo
Mostrar no rodapé da sidebar o estado Git do repositório aberto.

## Regras
- Branch atual, com `*` se houver mudanças (`main*`).
- HEAD solto: hash curto no lugar da branch.
- Sem upstream: ícone de nuvem "publicar" (só indica, não faz push).
- Com upstream: `↑N ↓M`. Sem diferença, não mostra nada.
- Comparar só com o ref local `refs/remotes/...` (sem fetch).
- Ler no máximo 200 commits de cada lado; se não der para calcular, mostrar `↕`.
- O `*` reaproveita o resultado da tile Changes, sem um segundo `statusMatrix` (caro via SAF).
- Sem pasta, várias pastas, carregando ou sem repositório: mensagens atuais.
- Tocar no rodapé abre a tile Changes.

## Casos de erro
- Repositório sem commits: só o nome da branch.
- Upstream configurado, mas sem o ref remoto local: `↕`.
- Falha de leitura: manter a branch e omitir o indicador, com `console.warn`.

## Fora da v1
Publicar, push/pull, fetch, erros/avisos, Ln/Col, espaços, encoding, fim de linha e notificações.

## Tarefas (uma por commit)
1. `src/core/git/syncState.ts`: upstream e ahead/behind, com testes (sem upstream, iguais, à frente, atrás, divergente, sem ref remoto, HEAD solto).
2. `src/ui/StatusBar.ts`: mostrar branch e sincronização, atualizando quando o HEAD mudar.
3. Ligar o `*` à tile Changes.

## Como conferir
No Termux: `git status -sb` e comparar com o rodapé.
