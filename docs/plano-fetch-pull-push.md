# Plano: fetch, pull e push (fase 3 do Commits Graph)

## Objetivo
Sincronizar a branch atual com o remoto de dentro do plugin.

## HTTP sem CORS
- O `http/web` usado hoje é bloqueado por CORS no GitHub e no GitLab.
- Usar o `cordova.plugin.http` (vem no Acode) num cliente HTTP do isomorphic-git.
- Sem proxy: um proxy de terceiros veria o token.

## Regras
- Só a branch atual e só remotos HTTPS.
- Token do `tokenStore`, enviado apenas para o host dele (github.com ou gitlab.com).
- O token nunca vai para log nem mensagem de erro.
- Pull: só fast-forward. Bloqueado com mudanças não commitadas.
- Pull atualiza só os arquivos que mudaram (não varrer `node_modules`).
- Push: pede confirmação, sem `--force`. Sem upstream, publica em `origin`.
- Uma operação de rede por vez.
- Botões na tile Remote.

## Casos de erro
- Sem plugin HTTP, sem remoto, SSH ou HEAD solto: explicar e não tentar.
- Sem token ou token recusado: indicar as Configurações.
- Branches divergentes: parar e orientar usar o terminal.
- Push rejeitado: pedir pull antes.
- Sem rede ou tempo esgotado: mensagem, sem alterar os arquivos.

## Fora da v1
Merge, rebase, force, SSH, clone, outras branches e outros hosts com token.

## Tarefas (uma por commit)
1. `src/core/git/nativeHttp.ts`, com testes (corpo binário, cabeçalhos, erro HTTP).
2. Fetch: regras de token e host, com testes, e botão. Conferir no aparelho antes de seguir.
3. Pull fast-forward, com testes e botão.
4. Push com confirmação, com testes e botão.

## Pendências
- [ ] Trocar os `window.confirm` pelos diálogos do Acode (`acode.require("confirm")`, assíncrono), começando pelo push e pela remoção de remote. Procurar os demais no projeto.
  - Referência: https://docs.acode.app/docs/ui-components/dialogs/confirm#with-a-checkbox
  - A documentação tem outros modelos (alert, select, prompt, loader): escolher o que couber em cada caso.
- [ ] O texto "Enviando..." corta o botão Push na tile Remote.

## Como conferir
No Termux, usar um repositório de teste: `git fetch`, `git status -sb` e `git log origin/<branch> -1`.
