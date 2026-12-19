# AGENTS.md
# gitlens-plugin-cm6

Leia o `CLAUDE.md` desta pasta antes de qualquer alteração: stack, estrutura, padrões, feat

## Plugin Gitlens Acode

Para expor ferramentas deste (ou de outro) plugin ao Claude via `acode.require("mcp").registerTool`, leia o `MCP_TOOLS.md` e reutilize `src/utils/mcpBridge.ts`.

## Comandos
- `npm run dev`: servidor com reload
- `npx tsc --noEmit`: checagem de tipos (rodar antes de concluir)
- `npm run lint`
- `npm run test:unit` / `npm run test:integration`

## Regras de código (inegociáveis)

1. **Sem código redundante.** Se a funcionalidade já existe como componente ou função comum,
   reutilize-a. Nunca duplique lógica.

2. **Sem nomes de variáveis com prefixo `_`.** Nada de `_temp`, `_private`, `_internal`, etc.
   Use nomes descritivos adequados.

3. **Funções no final.** Todas as definições de função vão depois da lógica principal
   do módulo, no escopo do arquivo ou do closure. Nunca intercale declarações de função
   com código de execução.

4. **Mantenha o código sustentável e legível.** Prefira clareza a esperteza. Divida arquivos se
   ultrapassarem ~200 linhas. Use nomes descritivos e autoexplicativos.

5. **Sem comentários desnecessários.** Comentários apenas quando o próprio código não consegue
   explicar o *porquê*. Nunca comente *o que* o código faz — isso deve ser óbvio pelos nomes
   e pela estrutura.

## Convenções do projeto (seguir o código existente)


## Fluxo de trabalho do assistente
1. (Se estiver no Acode) ler o `session_log` antes de começar.
2. Ler as instruções do usuário antes de tocar em código.


3. Se não conseguir rodar os comandos, pedir ao usuário para rodar no Termux;
   nunca afirmar que testou sem testar.
4. Antes de finalizar, garantir `npx tsc --noEmit` (e `npm run lint`) limpos
   — ou pedir ao usuário para rodar, se não puder.
5. Responder em português.
6. (Se estiver no Acode) salvar um `session_note` com o que foi feito e o que falta.