# MCP_TOOLS.md — expor ferramentas do plugin ao Claude

Guia para o agente. Vale para **qualquer plugin Acode**: basta copiar este arquivo e
`src/utils/mcpBridge.ts` para o projeto. Exemplo real e testado: `src/utils/mcpTools.ts`
(Git Lens).

## O que é

O plugin **Claude MCP Bridge** conecta o Claude ao Acode. Ele expõe
`acode.require("mcp").registerTool(...)`, que permite a um plugin registrar
ferramentas próprias. O Claude passa a chamá-las como as ferramentas fixas do bridge
(arquivos, editor, shell). Quem escreve o handler decide o que o Claude enxerga:
estado interno do plugin, dados que só existem em runtime, ações do plugin.

Use quando o usuário quiser que o Claude **inspecione ou opere o plugin em execução**
(estado, logs, configurações, dados carregados) e não só o código-fonte.

## Pré-requisitos

- Bridge instalado no Acode, com o servidor ligado (**Start server** no painel Claude MCP).
- O plugin chama `registerMcpTools` no `init()`. Sem o bridge, nada acontece e o plugin
  segue normal.

## Passo a passo

1. Copie `src/utils/mcpBridge.ts` para o projeto (ele não depende de nada do Git Lens).
2. Crie `src/utils/<nome>Tools.ts` exportando uma função que monta a lista de ferramentas
   e chama `registerMcpTools`.
3. No `init()` do plugin guarde o retorno; no `destroy()` chame-o.
4. `npx tsc --noEmit`, `npm run build`, reinstale o `plugin.zip`.
5. Reinicie o servidor do bridge (as ferramentas só são relidas no **Start server**).

## Exemplo mínimo

```ts
import { guardedHandler, registerMcpTools } from "./mcpBridge";

export function registerMyPluginTools(getState: () => unknown): () => void {
  return registerMcpTools([
    {
      name: "myplugin_state",
      description: "MyPlugin: current internal state. Read-only.",
      inputSchema: { type: "object", properties: {} },
      handler: guardedHandler(async () => getState()),
    },
  ]);
}
```

No plugin:

```ts
this.cleanupMcpTools = registerMyPluginTools(() => this.state);
// destroy():
this.cleanupMcpTools?.();
this.cleanupMcpTools = null;
```

## Convenções

- **Nome:** `<plugin>_<ação>` em snake_case, com prefixo único do plugin. Nomes iguais
  aos de outro plugin ou do próprio bridge colidem e você não saberá qual respondeu.
- **description:** em inglês, uma frase, dizendo o que faz e se é read-only. É isso que o
  Claude lê para decidir quando usar.
- **inputSchema:** JSON Schema (`type: "object"`). Liste `required` e descreva cada
  propriedade.
- **handler:** `async`, recebe os argumentos e devolve **string** (use `jsonResult`).
  Use `guardedHandler` para nunca lançar: o erro volta como `{ "error": "..." }`.
- **Tamanho:** limite listas e textos (ex.: 100–200 itens, `truncated: true`). A resposta
  entra no contexto do Claude.
- **Só leitura por padrão.** Ferramentas que alteram arquivos, repositório, rede ou
  configurações rodam sem confirmação no editor. Só exponha se o usuário pedir, com
  nome explícito (`..._delete`, `..._push`) e um parâmetro obrigatório `confirm: true`.
- **Não dependa da UI:** leia o estado direto da fonte (como o `GitRepo` no Git Lens), não
  de uma tile que o usuário pode nunca ter aberto.
- **Segredos:** nunca devolva tokens, senhas ou chaves nos resultados.

## Como validar

1. Feche e reabra o servidor do bridge.
2. Peça ao agente para procurar as ferramentas pelo prefixo (`tool_search "<prefixo>"`) e
   chamar uma.
3. Confirme que a resposta contém um campo que só o seu handler produz. Isso prova que a
   chamada veio do seu plugin e não de outra ferramenta com nome parecido.

## Armadilhas

- Ferramenta nova não aparece até reiniciar o servidor do bridge.
- Não é documentado se `registerTool` devolve uma função de cancelamento. O
  `mcpBridge.ts` trata os dois casos (função devolvida ou `unregisterTool`); se nenhum
  existir, o cleanup não remove nada.
- `acode.require("mcp")` falha se o bridge não estiver instalado: por isso o helper usa
  `try/catch` e o plugin nunca deve depender dele para funcionar.
- O bridge é proprietário e a API pode mudar entre versões. Se algo quebrar após
  atualizar, releia o README do bridge (`read_plugin_readme`).
- O shell do bridge não enxerga arquivos escritos pelas ferramentas do editor: use
  `sync_to_shell` antes de rodar código.

## Receita para o agente

Quando o usuário pedir "deixe o Claude usar/ver X deste plugin":

1. Confirme que `src/utils/mcpBridge.ts` existe; se não, copie do Git Lens.
2. Identifique de onde sai X em runtime (classe, store, serviço) e crie um getter.
3. Escreva as ferramentas **read-only** primeiro, com prefixo do plugin.
4. Ligue no `init()`/`destroy()`, rode `npx tsc --noEmit`, peça o build e o restart do
   servidor.
5. Chame a ferramenta, mostre o resultado ao usuário e só então proponha ações que
   alteram algo.
