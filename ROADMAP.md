# Roadmap

Itens marcados já existem no código. Itens sem marca faltam ou ainda não foram conferidos.

## Commit Graph

- [x] Histórico com branches
- [x] Busca por mensagem, autor, hash, branch e tag
- [x] Filtro por autor
- [x] Detalhes do commit, arquivos alterados e diff
- [x] Copiar hash e link
- [x] Checkout de commit
- [x] Merge, cherry-pick, rebase e revert

## Painel lateral

- [x] Criar e trocar de branch
- [x] Stage, unstage e discard
- [x] Commit, Amend, Push e Sync
- [x] Fetch, pull e push em Remote
- [x] Stash, tags e comparação entre referências
- [x] Lista de worktrees (somente leitura)
- [ ] Criar e remover worktree pelo plugin

## Próximos passos

### 1. Branches e sincronização
- [x] Criar branch a partir de um commit, pelo grafo
- [x] Trocar de branch pelo grafo
- [x] Apagar branch (no painel Branch)
- [x] Push, pull e publish pelo grafo
- [x] Bloquear troca de branch com abas não salvas
- [X] Recarregar as abas após trocar de branch (conferir como o Acode reage)

### 2. Mudanças em andamento (WIP)
- [x] Linha de WIP no topo do grafo
- [x] Stage, unstage, discard e stash pela linha de WIP
- [x] Linhas adicionadas e removidas
- [x] Comparar branches e commits pelo grafo
- [ ] Commitar vários arquivos pela linha de WIP (marcar arquivos, mensagem e Commit)

### Redesenho do Commit Graph (prioridade em avaliação)
- [ ] Badges no lugar das etiquetas, com ícone e cor da linha (sem montar HTML com nomes do repositório)
- [ ] Branch local e remota na mesma badge, com nuvem e ↑ ↓
- [ ] Linha compacta, com o avatar como nó do grafo
- [ ] Working Changes com círculo tracejado ligado ao HEAD
- [ ] Stashes no grafo

### 3. Conflitos
- [x] Resolução manual de merge, cherry-pick e rebase


### 4. Busca e visualização
- [ ] Filtros por data, arquivo e conteúdo
- [ ] Focus/Solo de branch
- [ ] Tags e ahead/behind no grafo (conferir)
- [ ] Histórico de linhas (conferir)

### 5. Textos da interface
- [ ] Traduzir para inglês os textos em português, à medida que cada código for alterado

### 6. Configurações

Ativar ou desativar:
- [x] Blame no editor
- [x] Blame no fim da linha
- [x] Marcas de mudança no editor
- [x] Fotos dos autores
- [x] Status bar (esconde o rodapé do painel)
- [x] Notificações (desligado, os avisos usam só o toast do plugin)
- [ ] Ferramentas MCP (criar opção para permitir ou não a leitura do repositório pela IA)
- [ ] Fetch automático (desligado por padrão)

Configurar:
- [x] Tokens do GitHub e GitLab
- [x] Posição das barras do blame
- [x] Pastas fora do scan
- [ ] Nome e e-mail do Git (ligar ao código)
- [ ] Remote e branch padrão (ligar ao código)
- [ ] Host do GitLab (ligar ao código)
- [ ] Intervalo do fetch automático, em minutos (hoje: 3000 ms, sem uso)
- [ ] Ferramenta de diff (esconder até existir outra além da nativa)

### 7. Integrações e IA
- [ ] Pull Requests no grafo
- [ ] Worktrees no grafo
- [ ] Composer de commits, review e explicações
- [ ] Busca em linguagem natural

### Baixa prioridade
- [ ] Resolução de conflitos com IA
- [ ] Colunas configuráveis e minimap
- [ ] Visual History e saúde do repositório
- [ ] Limpeza de branches mergeadas
- [ ] GitHub Merge Queue e monitoramento de agents
