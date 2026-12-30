# Plano: checkout de commit pelo Commits Graph (fase 4, parte 2)

## Objetivo
Abrir o código de um commit antigo direto pelo grafo, e melhorar os botões do painel.

## Regras
- Botão "Checkout" ao lado de "Copy hash" e "Copy link". Textos em inglês.
- Não aparece no commit que já é o HEAD (exceção: HEAD solto na ponta de uma branch, para voltar a ela).
- Se o commit é a ponta de uma branch local, o checkout entra na branch (preferindo `main`) em vez de soltar o HEAD.
- Bloqueado com mudanças não commitadas (inclui arquivos novos).
- Confirmação com o diálogo do Acode, avisando que o HEAD ficará solto e que se volta pela tile Branch.
- Reaproveitar `GitRepo.checkoutBranch(oid)`, que grava só os arquivos diferentes (não varre `node_modules`).
- Depois do checkout: recarregar o grafo e o rodapé.

## Casos de erro
- Conflito com arquivo local ignorado ou falha de escrita: avisar e manter o grafo.
- Toque duplo: desativar o botão enquanto a operação roda.

## Tarefas (uma por commit)
1. Estilo dos botões: classes `gl-btn` das tiles, mesma linha com quebra se faltar espaço, área de toque maior e cores do tema. Vale também para "Show all" e "Load more".
2. Checkout com testes (bloqueio, cancelar, sucesso, HEAD atual sem botão).

## Como conferir
No repo de teste: fazer checkout de um commit antigo, `git status -sb` deve mostrar `## HEAD (no branch)` sem arquivos modificados. Voltar pela tile Branch.
