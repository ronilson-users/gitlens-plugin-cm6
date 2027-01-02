# Roadmap

Ideia nova vai em **Entrada**, em uma linha, sem classificar. Depois ela ganha um critério.
Prioridade: **[agora]** (no máximo três); o resto fica para depois.

## Entrada

## Bugs
- [ ] [agora] Erro ENOENT ao ler `.claude/skills/grill-me` (conferir se é symlink quebrado)

## UX
- [ ] Amend pela linha de WIP do grafo (avisar se o último commit já foi enviado)
- [ ] Aviso de conflito no merge mostrar o nome dos arquivos
- [ ] Criar e remover worktree pelo plugin

## UI
- [ ] [agora] Ajustar a Tile do Branch
- [ ] Ajustar o botão de auth(quando ter um usuario botao desabilitado e backgorund azul)
- [ ] Alinhar cores secundárias igual ao worktree
- [ ] Aumentar o ícone do botão da sidebar (pequeno demais)
- [ ] Analisar cores dos botões
- [ ] Topo do grafo: encurtar "(since last fetch)" para não quebrar a linha

### Redesenho do Commit Graph
- [x] Linha compacta, com o avatar como nó do grafo
- [ ] Working Changes com círculo tracejado ligado ao HEAD

## Desempenho

Problema: ao entrar no grafo e depois de fetch ou push, o histórico de todas as branches é relido e a tela é redesenhada inteira. Não precisa de React. Fazer nesta ordem:

- [x] 1. Não apagar a tela: mostrar o último grafo na hora e atualizar por trás
- [x] 2. Impressão digital do repositório (HEAD, branches, remotas e tags): se nada mudou, usar o grafo guardado
- [ ] Medir no celular antes de seguir para os itens 3 e 4
- [ ] 3. Guardar os commits já lidos e buscar só os novos (commit não muda)
- [ ] 4. Redesenhar só as linhas alteradas (identificar pelo hash; conferir badge, seta e desenho das linhas)
- [ ] 5. Loading do WIP: quando há mudanças, demora para aparecer

Cuidados:
- O WIP fica fora do cache: editar arquivo não muda nenhuma branch, então o status continua sendo conferido à parte.
- Testar com rebase e com branch apagada, para não mostrar dado velho.
- O tempo de rede do fetch e do push não diminui.

## Funcionalidades

### Grafo e busca
- [ ] Stashes no grafo
- [ ] Filtros por data, arquivo e conteúdo
- [ ] Focus/Solo de branch
- [ ] Tags e ahead/behind no grafo (conferir)
- [ ] Histórico de linhas (conferir)

### Configurações
- [ ] Ferramentas MCP (opção para permitir ou não a leitura do repositório pela IA)
- [ ] Fetch automático (desligado por padrão)
- [ ] Nome e e-mail do Git (ligar ao código)
- [ ] Remote e branch padrão (ligar ao código)
- [ ] Host do GitLab (ligar ao código)
- [ ] Intervalo do fetch automático, em minutos (hoje: 3000 ms, sem uso)
- [ ] Ferramenta de diff (esconder até existir outra além da nativa)

### Integrações e IA
- [ ] Pull Requests no grafo
- [ ] Worktrees no grafo
- [ ] Composer de commits, review e explicações
- [ ] Busca em linguagem natural

### Textos da interface
- [ ] Traduzir para inglês os textos em português, à medida que cada código for alterado

## Baixa prioridade
- [ ] Resolução de conflitos com IA
- [ ] Colunas configuráveis e minimap
- [ ] Visual History e saúde do repositório
- [ ] Limpeza de branches mergeadas
- [ ] GitHub Merge Queue e monitoramento de agents

## CONCLUÍDAS

### Commit Graph
- [x] Histórico com branches
- [x] Busca por mensagem, autor, hash, branch e tag
- [x] Filtro por autor
- [x] Detalhes do commit, arquivos alterados e diff
- [x] Copiar hash e link
- [x] Checkout de commit
- [x] Merge, cherry-pick, rebase e revert
- [x] Resolução manual de merge, cherry-pick e rebase
- [x] Badges no lugar das etiquetas, com ícone e cor da linha
- [x] Branch local e remota na mesma badge, com nuvem e ↑ ↓ (branch atual)

### Branches e sincronização
- [x] Criar branch a partir de um commit, pelo grafo
- [x] Trocar de branch pelo grafo
- [x] Apagar branch (no painel Branch)
- [x] Push, pull e publish pelo grafo
- [x] Bloquear troca de branch com abas não salvas
- [x] Recarregar as abas após trocar de branch (conferir como o Acode reage)

### Mudanças em andamento (WIP)
- [x] Linha de WIP no topo do grafo
- [x] Stage, unstage, discard e stash pela linha de WIP
- [x] Linhas adicionadas e removidas
- [x] Comparar branches e commits pelo grafo
- [x] Commitar vários arquivos pela linha de WIP

### Painel lateral
- [x] Criar e trocar de branch
- [x] Stage, unstage e discard
- [x] Commit, Amend, Push e Sync
- [x] Fetch, pull e push em Remote
- [x] Stash, tags e comparação entre referências
- [x] Lista de worktrees (somente leitura)

### Configurações
- [x] Blame no editor e no fim da linha
- [x] Marcas de mudança no editor
- [x] Fotos dos autores
- [x] Status bar (esconde o rodapé do painel)
- [x] Notificações (desligado, os avisos usam só o toast do plugin)
- [x] Tokens do GitHub e GitLab
- [x] Posição das barras do blame
- [x] Pastas fora do scan
