# Git Scope Lens

Plugin para o Acode que traz recursos inspirados no GitLens para o celular.

## Funcionalidades

### Commit Graph
- Histórico com branches e tags
- Busca por mensagem, autor, hash, branch e tag, com filtro por autor
- Detalhes do commit, arquivos alterados, linhas adicionadas e removidas e diff
- Linha de WIP com stage, unstage, descarte e stash
- Contagem de commits para enviar e receber, com Fetch, Pull, Push e Publish
- Copiar hash e link
- Checkout e criação de branch a partir de um commit
- Merge, cherry-pick, rebase e revert
- Resolução manual de conflitos de merge, cherry-pick e rebase, com Continue, Skip (no rebase) e Abort
- Comparação de um commit com a branch atual

Nas pastas do terminal do Acode, conflitos de merge, cherry-pick e rebase podem ser resolvidos à mão ou abortados, e o stage recusa arquivos que ainda têm marcadores de conflito. Nas demais pastas, o conflito não altera a branch, assim como no revert. Revert está disponível apenas nas pastas do terminal do Acode, e commits de merge não podem ser revertidos.

### Painel lateral
- Start Guide para iniciar um repositório, com modelos de projeto
- Criar, trocar e apagar branch
- Stage, unstage e descarte de alterações
- Diff de um arquivo em uma aba do editor, para revisar antes do commit
- Commit, Commit (Amend), Commit & Push e Commit & Sync
- Autor dos commits (nome e e-mail)
- Commits recentes, histórico de arquivo e contribuidores
- Tags: criar e apagar
- Remotes: adicionar, remover, fetch, pull e push
- Stashes: salvar, aplicar, pop e apagar
- Comparação entre referências (Search & Compare)
- Seções de repositórios e worktrees

### No editor e na barra de status
- Blame e marcas de alteração no editor
- Branch atual na barra de status

### Git nativo
Nas pastas do terminal do Acode, o plugin usa o Git do terminal. Nas demais pastas, usa o isomorphic-git.

### Token
Para enviar a um repositório remoto, cadastre o token nas configurações do plugin. No GitHub, um token fine-grained precisa de **Contents: Read and write** no repositório.

## Roadmap

Veja o [ROADMAP.md](ROADMAP.md).
