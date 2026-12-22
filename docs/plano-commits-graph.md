# Plano: Commits Graph

A GitlensPage passa a se chamar Commits Graph. Evoluímos o grafo existente
(`src/ui/CommitGraph`), sem reescrever.

## Fases
1. Renomear, busca e filtro de autor.
2. Entradas e saídas pendentes (reaproveita `syncState`).
3. Fetch, pull e push.
4. Copiar hash/link e checkout.
5. Cherry-pick, revert e reset, com confirmação. Antes, conferir o que o
   isomorphic-git permite.

## Fase 1
### Regras
- Título da página: "Commits Graph".
- Busca por mensagem, autor, hash, branch ou tag, sem diferenciar maiúsculas.
- Filtro "Todos os autores", agrupando por e-mail.
- Busca e autor valem juntos.
- Procura só nos commits já carregados, mostrando "N de M commits".
- "Carregar mais" mantém a busca e o autor escolhidos.

### Casos de erro
- Nada encontrado: aviso com o total pesquisado.

### A decidir na tarefa 2
- Como desenhar as linhas do grafo com commits ocultos pelo filtro.

### Tarefas (uma por commit)
1. Renomear a página e o título.
2. Filtro em função pura, com testes.
3. Campo de busca e seletor de autor na tela.

### Como conferir
No Termux: `git log --all --oneline --grep=<texto>` e `--author=<nome>`.
