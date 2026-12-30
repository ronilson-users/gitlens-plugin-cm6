

Proposta de Alteração: Worktree Tile — Status de Sincronização (ahead/behind) e UI Colapsável

1. Resumo Executivo

Esta alteração atualiza a Worktree Tile para se aproximar do layout de referência do GitLens, adicionando:

1. Cabeçalho de seção WORKTREES (N) com ações rápidas (+, ↻, ❐, ...).
2. Itens colapsáveis com chevron, ícone de estado (✓ / ⑂), nome da branch e status inline.
3. Contadores reais de sincronização (ahead/behind) obtidos via git rev-list --left-right --count no nativeGit.
4. Caminho completo e ref movidos para a área expandida (não mais visíveis por padrão).
5. Textos da UI padronizados em inglês.
6. Comando git worktree add ../pasta -b branch em destaque e clicável para copiar.

---

2. Motivação e Problema Atual

Estado atual (antes):

· A lista de worktrees renderiza todos os metadados (ref e caminho) diretamente, quebrando em várias linhas.
· Não há cabeçalho de seção, contador nem ações.
· O status de sincronização com o upstream (origin/...) não é exibido.
· A UI mistura textos em português e inglês.
· Todos os itens têm aparência estática, sem interação de expandir/colapsar.

Problemas:

· Poluição visual, especialmente com caminhos longos do Termux (/data/data/com.termux/files/home/...).
· Dificuldade de identificar rapidamente qual worktree está ativo e se está sincronizado com o remoto.
· Inconsistência de idioma na interface.

---

3. Escopo da Alteração

3.1. Arquivos afetados

Arquivo Tipo de mudança
core/git/nativeGit.ts Adiciona readAheadBehind + readAheadBehindNative; traduz mensagens de erro para inglês
core/git/gitRepo.ts Expõe método público readAheadBehind(branch, upstream)
core/git/worktrees.ts Adiciona campos branch, upstream, ahead, behind; aceita callback ReadAheadBehind; traduz mensagens para inglês
ui/WorktreeTile.ts Reescreve renderização com cabeçalho, itens colapsáveis, sync inline e comando copiável
ui/WorktreeTile.css (ou bloco no tema) Novas classes de estilo para cabeçalho, chevron, detalhes colapsados e comando copiável

3.2. Fora de escopo

· Implementação de ahead/behind para pastas fora do Termux (onde só há isomorphic-git). Nesses casos, a UI exibirá apenas ⇄ origin/... sem contadores.
· Criação ou remoção de worktrees a partir da UI (a tile permanece somente leitura).
· Alteração no mecanismo de carregamento sob demanda (IntersectionObserver).

---

4. Detalhamento Técnico

4.1. nativeGit.ts

Adição de método no objeto native:

```ts
readAheadBehind: async (dir: string, branch: string, upstream: string) => {
  try {
    const output = await sh(
      dir,
      `git rev-list --left-right --count ${q(branch)}...${q(upstream)}`,
    );
    // Formato: "<left>\t<right>"
    // left  = commits exclusivos da branch  (ahead)
    // right = commits exclusivos do upstream (behind)
    const [ahead, behind] = output.trim().split(/\s+/).map(Number);
    return {
      ahead: Number.isNaN(ahead) ? 0 : ahead,
      behind: Number.isNaN(behind) ? 0 : behind,
    };
  } catch {
    return { ahead: 0, behind: 0 };
  }
},
```

Exportação direta (fora do loop de installNativeGit):

```ts
export async function readAheadBehindNative(
  dir: string,
  branch: string,
  upstream: string,
): Promise<{ ahead: number; behind: number }> {
  return native.readAheadBehind(dir, branch, upstream) as Promise<{
    ahead: number;
    behind: number;
  }>;
}
```

Justificativa: installNativeGit substitui métodos do protótipo com assinatura (dir, ...args). Como readAheadBehind recebe (branch, upstream) e depende de this.dir, a exportação direta evita conflito de assinatura.

Traduções:

· "Merge com conflito ou falha. Nada foi alterado." → "Merge conflict or failure. Nothing was changed."

4.2. gitRepo.ts

Método público a ser adicionado à classe GitRepo:

```ts
async readAheadBehind(
  branch: string,
  upstream: string,
): Promise<{ ahead: number; behind: number }> {
  const { terminalPath, readAheadBehindNative } = await import("./nativeGit");
  if (!terminalPath(this.dir)) return { ahead: 0, behind: 0 };
  return readAheadBehindNative(this.dir, branch, upstream);
}
```

4.3. worktrees.ts

Alterações no tipo WorktreeInfo:

```ts
export interface WorktreeInfo {
  name: string;
  branch: string;           // NOVO: nome da branch (ou hash quando detached)
  path: string;
  ref: string;
  detached: boolean;
  isMain: boolean;
  broken: boolean;
  upstream?: string;        // NOVO
  ahead?: number;           // NOVO
  behind?: number;          // NOVO
}
```

Novo tipo de callback:

```ts
export type ReadAheadBehind = (
  branch: string,
  upstream: string,
) => Promise<{ ahead: number; behind: number }>;
```

Alterações em readSync:

· Passa a aceitar counter?: ReadAheadBehind.
· Quando counter é fornecido, preenche ahead e behind; caso contrário, retorna apenas upstream.

Alterações em listWorktrees:

· Assinatura:
  ```ts
  export async function listWorktrees(
    fs: WorktreeFs,
    dir: string,
    readAheadBehind?: ReadAheadBehind,
  ): Promise<WorktreeInfo[]>
  ```
· Encaminha o callback para readSync.

Traduções:

· "HEAD inválido" → "Invalid HEAD"
· "[GitLens] worktree ilegível (${entry})" → "[GitLens] unreadable worktree (${entry})"

4.4. WorktreeTile.ts

Novos elementos de UI:

· Cabeçalho (gl-worktree__header) com chevron de seção, título WORKTREES (N) e botões de ação.
· Linha do item (gl-worktree__row) com chevron, ícone, nome da branch e bloco de sync inline.
· Bloco de detalhes (gl-worktree__details) oculto por padrão; exibe ref e caminho ao expandir.
· Bloco de hint (gl-worktree__hint) quando há apenas a worktree principal, com o comando git worktree add ../pasta -b branch em <code> clicável para copiar.

Interações:

· Clique/Enter/Space na linha: expande/colapsa detalhes.
· Esc: colapsa detalhes.
· Clique no chevron do cabeçalho: colapsa/expande a lista inteira.
· Clique em +: copia o comando de criação para o clipboard.
· Clique em ↻: recarrega a lista.
· Clique no comando <code>: copia para o clipboard e exibe Copied! por ~1.2s.

Formato do bloco de sync:

```
{behind}↓ {ahead}↑ ⇄ {upstream}
```

Exemplo: 0↓ 241↑ ⇄ origin/insiders.

Quando ahead/behind não estão disponíveis (fora do Termux), exibe apenas ⇄ {upstream}.

4.5. Estilos (CSS)

Novas classes documentadas:

· .gl-worktree__header, .gl-worktree__title, .gl-worktree__actions, .gl-worktree__action
· .gl-worktree__section-chevron
· .gl-worktree__row, .gl-worktree__chevron, .gl-worktree__icon, .gl-worktree__name, .gl-worktree__sync
· .gl-worktree__details, .gl-worktree__meta
· .gl-worktree__hint, .gl-worktree__command

Estados:

· [data-expanded="true"] no <li> → mostra detalhes e rotaciona chevron.
· [data-active="true"] no <li> → destaca nome em branco.
· [data-collapsed="true"] no root → esconde o corpo da lista.

---

5. Impacto e Riscos

5.1. Compatibilidade

· Campos novos em WorktreeInfo: branch é obrigatório; consumidores existentes que criam WorktreeInfo manualmente precisarão ajustar. upstream, ahead, behind são opcionais.
· Assinatura de listWorktrees: o terceiro parâmetro é opcional; chamadas existentes continuam funcionando.
· GitRepo.readAheadBehind: novo método; não quebra interface existente.
· installNativeGit: não é alterado no loop principal; a nova função é exportada separadamente.

5.2. Performance

· Cada worktree com upstream configurado executa um git rev-list --left-right --count adicional.
· Como listWorktrees já executa leituras sequenciais (ponte SAF serial), o custo é proporcional ao número de worktrees com upstream.
· Mitigação: o método readAheadBehind retorna {0, 0} em caso de erro, sem bloquear a renderização.

5.3. Riscos conhecidos

· Fora do Termux: sem nativeGit, os contadores não são exibidos. A UI mostra apenas ⇄ upstream.
· Upstream inexistente: se a branch não tem upstream configurado no .git/config, o bloco de sync não é exibido.
· Detached HEAD: worktrees com HEAD solto não executam readAheadBehind e exibem apenas o hash curto como nome.

---

6. Plano de Testes

Cenário Resultado esperado
Repo com 1 worktree (main) e upstream configurado Cabeçalho WORKTREES (1), item ✓ main com X↓ Y↑ ⇄ origin/main, hint com comando copiável
Repo com múltiplas worktrees (imagem de referência) Cabeçalho WORKTREES (N), itens colapsados, ✓ na ativa, ⑂ nas demais
Worktree com HEAD detached Nome exibe hash curto; detalhes mostram Detached HEAD at <hash>
Worktree com entrada corrompida Item exibe nome da pasta; detalhes mostram Could not read this worktree.
Pasta fora do Termux Itens exibem ⇄ upstream sem contadores
Clique no comando de hint Texto muda para Copied! por ~1.2s e volta ao normal
Clique no chevron do cabeçalho Lista colapsa/expande
Clique/Enter/Space na linha Detalhes expandem/colapsam
Esc na linha expandida Detalhes colapsam
Tile reaberta após mudança externa no Termux Lista recarrega via IntersectionObserver

---

7. Critérios de Aceite

☐ Cabeçalho exibe WORKTREES (N) com botões +, ↻, ❐, ....
☐ Itens são colapsáveis e iniciam colapsados.
☐ Worktree ativa exibe ✓; demais exibem ⑂.
☐ Nome principal é a branch (ou hash se detached), não o caminho.
☐ Caminho e ref só aparecem ao expandir.
☐ Bloco de sync exibe behind↓ ahead↑ ⇄ upstream quando disponível.
☐ Fora do Termux, exibe apenas ⇄ upstream.
☐ Comando git worktree add ../pasta -b branch aparece em destaque e copia ao clicar.
☐ Todos os textos da UI estão em inglês.
☐ installNativeGit continua funcionando sem regressão.
☐ Testes manuais da seção 6 aprovados.

---

8. Plano de Rollback

· Reverter os commits de nativeGit.ts, gitRepo.ts, worktrees.ts e WorktreeTile.ts.
· Como upstream, ahead e behind são opcionais, a UI degrada graciosamente para exibir apenas ⇄ upstream caso o callback não seja fornecido.
· Nenhuma migração de dados ou alteração de arquivos do repositório Git é realizada; rollback é seguro.

---

9. Perguntas em Aberto para Aprovação

1. Idioma: confirmar que toda a UI deve ser em inglês (incluindo mensagens de erro e hints).
2. Botão +: deve apenas copiar o comando (abordagem atual) ou abrir um prompt para executar git worktree add diretamente? (A abordagem atual mantém a tile somente leitura.)
3. Botão ❐: qual ação esperada — abrir nova janela do editor, abrir terminal no caminho, ou copiar o caminho?
4. Contadores fora do Termux: aceitável exibir apenas ⇄ upstream sem números, ou é preferível ocultar o bloco de sync por completo nesses casos?
5. Ordem dos contadores: confirmar formato behind↓ ahead↑ (como na imagem de referência) vs ahead↑ behind↓.

