<div align="center">

<!-- Ícone: <img src="URL_PUBLICA_DO_ICONE" alt="Ícone do Git Scope Lens" height="150" width="150" /> -->

<h1>🔍 Git Scope Lens para Acode</h1>
<img src="https://raw.githubusercontent.com/ronilson-users/screenshots-acode-public/main/assets/gitScopeLens/banner.jpeg" alt="Banner do Git Scope Lens" width="100%" />

<p style="color:#9a9aa5">Recursos de Git inspirados no GitLens para o celular, direto no editor Acode.</p>

<img src="https://img.shields.io/badge/Acode-Plugin-fdf067?style=for-the-badge" alt="Plugin Acode">
<img src="https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/esbuild-ffcf00?style=for-the-badge&logo=esbuild&logoColor=black" alt="esbuild">
<img src="https://img.shields.io/badge/license-MIT-2ecc71?style=for-the-badge" alt="MIT">

<p><a href="readme.md">🇺🇸 English</a> | <b>🇧🇷 Português</b></p>

</div>

<div style="background:#2a1f14;border:1px solid #e0a030;border-radius:5px;padding:12px 16px;margin:12px 0">
  <p style="margin:0">
    ⚠️ <b>Aviso:</b> sempre teste o plugin primeiro em um <b>repositório de teste</b>.
    Você deve entender bem as opções e os fluxos do Git antes de usá-lo em projetos reais,
    pois ações como discard, rebase, revert ou delete podem fazer você perder trabalho.
  </p>
</div>

<div style="background:#1e1e24;border:1px solid #333;border-radius:5px;padding:16px;margin:12px 0">
  <h3><span style="background:#fdf067;color:#000;border-radius:3px;padding:0 6px;margin-right:6px;font-size:12px">1</span> O que é</h3>
  <p style="color:#9a9aa5">
    O Git Scope Lens traz para o Acode um grafo de commits, um painel lateral de Git, blame e marcas de mudança,
    para você gerenciar seu repositório sem sair do editor.
  </p>
</div>

<div style="background:#1e1e24;border:1px solid #333;border-radius:5px;padding:16px;margin:12px 0">
  <h3><span style="background:#fdf067;color:#000;border-radius:3px;padding:0 6px;margin-right:6px;font-size:12px">2</span> Capturas de tela</h3>
  <p align="center"><sub>← Deslize para o lado para ver todas →</sub></p>
  <div style="display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;border:1px solid #333;border-radius:12px;padding:8px">
    <figure style="flex:0 0 100%;scroll-snap-align:center;margin:0;text-align:center"><img src="https://raw.githubusercontent.com/ronilson-users/screenshots-acode-public/main/assets/gitScopeLens/Screenshot_1.jpg" alt="Captura 1" height="350" style="max-width:100%" /><figcaption>1/9</figcaption></figure>
    <figure style="flex:0 0 100%;scroll-snap-align:center;margin:0;text-align:center"><img src="https://raw.githubusercontent.com/ronilson-users/screenshots-acode-public/main/assets/gitScopeLens/Screenshot_2.jpg" alt="Captura 2" height="350" style="max-width:100%" /><figcaption>2/9</figcaption></figure>
    <figure style="flex:0 0 100%;scroll-snap-align:center;margin:0;text-align:center"><img src="https://raw.githubusercontent.com/ronilson-users/screenshots-acode-public/main/assets/gitScopeLens/Screenshot_3.jpg" alt="Captura 3" height="350" style="max-width:100%" /><figcaption>3/9</figcaption></figure>
    <figure style="flex:0 0 100%;scroll-snap-align:center;margin:0;text-align:center"><img src="https://raw.githubusercontent.com/ronilson-users/screenshots-acode-public/main/assets/gitScopeLens/Screenshot_4.jpg" alt="Captura 4" height="350" style="max-width:100%" /><figcaption>4/9</figcaption></figure>
    <figure style="flex:0 0 100%;scroll-snap-align:center;margin:0;text-align:center"><img src="https://raw.githubusercontent.com/ronilson-users/screenshots-acode-public/main/assets/gitScopeLens/Screenshot_5.jpg" alt="Captura 5" height="350" style="max-width:100%" /><figcaption>5/9</figcaption></figure>
    <figure style="flex:0 0 100%;scroll-snap-align:center;margin:0;text-align:center"><img src="https://raw.githubusercontent.com/ronilson-users/screenshots-acode-public/main/assets/gitScopeLens/Screenshot_6.jpg" alt="Captura 6" height="350" style="max-width:100%" /><figcaption>6/9</figcaption></figure>
    <figure style="flex:0 0 100%;scroll-snap-align:center;margin:0;text-align:center"><img src="https://raw.githubusercontent.com/ronilson-users/screenshots-acode-public/main/assets/gitScopeLens/Screenshot_7.jpg" alt="Captura 7" height="350" style="max-width:100%" /><figcaption>7/9</figcaption></figure>
    <figure style="flex:0 0 100%;scroll-snap-align:center;margin:0;text-align:center"><img src="https://raw.githubusercontent.com/ronilson-users/screenshots-acode-public/main/assets/gitScopeLens/Screenshot_8.jpg" alt="Captura 8" height="350" style="max-width:100%" /><figcaption>8/9</figcaption></figure>
    <figure style="flex:0 0 100%;scroll-snap-align:center;margin:0;text-align:center"><img src="https://raw.githubusercontent.com/ronilson-users/screenshots-acode-public/main/assets/gitScopeLens/Screenshot_9.jpg" alt="Captura 9" height="350" style="max-width:100%" /><figcaption>9/9</figcaption></figure>
  </div>
  <p style="margin:0">
  </p>
</div>

<div style="background:#1e1e24;border:1px solid #333;border-radius:5px;padding:16px;margin:12px 0">
  <h3><span style="background:#fdf067;color:#000;border-radius:3px;padding:0 6px;margin-right:6px;font-size:12px">3</span> Grafo de commits</h3>
  <table style="width:100%;border-collapse:collapse">
    <tr>
      <th style="color:#fdf067;text-align:left">Recurso</th>
      <th style="color:#2ecc71">Status</th>
    </tr>
    <tr><td>Histórico com branches e tags</td><td style="color:#2ecc71">✔ </td></tr>
    <tr><td>Busca por mensagem, autor, hash, branch e tag (com filtro por autor)</td><td style="color:#2ecc71">✔ </td></tr>
    <tr><td>Detalhes do commit, arquivos alterados, linhas adicionadas/removidas e diff</td><td style="color:#2ecc71">✔ </td></tr>
    <tr><td>Linha de WIP com stage, unstage, discard e stash</td><td style="color:#2ecc71">✔ </td></tr>
    <tr><td>Commits para push/pull, com Fetch, Pull, Push e Publish</td><td style="color:#2ecc71">✔ </td></tr>
    <tr><td>Copiar hash e link</td><td style="color:#2ecc71">✔ </td></tr>
    <tr><td>Checkout e criação de branch a partir de um commit</td><td style="color:#2ecc71">✔ </td></tr>
    <tr><td>Merge, cherry-pick, rebase e revert</td><td style="color:#2ecc71">✔ </td></tr>
    <tr><td>Resolução manual de conflitos (Continue, Skip no rebase, Abort)</td><td style="color:#2ecc71">✔ </td></tr>
    <tr><td>Comparar um commit com a branch atual</td><td style="color:#2ecc71">✔ </td></tr>
  </table>
</div>

<div style="background:#1e1e24;border:1px solid #333;border-radius:5px;padding:16px;margin:12px 0">
  <h3><span style="background:#fdf067;color:#000;border-radius:3px;padding:0 6px;margin-right:6px;font-size:12px">4</span> Painel lateral</h3>
  <ul style="color:#9a9aa5">
    <li>Guia inicial para inicializar um repositório (com modelos de projeto)</li>
    <li>Suporte a múltiplos repositórios</li>
    <li>Criar, trocar e apagar branches</li>
    <li>Stage, unstage e discard de mudanças</li>
    <li>Diff do arquivo em uma aba do editor (revise antes do commit)</li>
    <li>Commit, Commit (Amend), Commit &amp; Push e Commit &amp; Sync</li>
    <li>Autor do commit (nome e e-mail)</li>
    <li>Commits recentes, histórico do arquivo e contribuidores</li>
    <li>Tags: criar e apagar</li>
    <li>Remotes: adicionar, remover, fetch, pull e push</li>
    <li>Stashes: salvar, apply, pop e apagar</li>
    <li>Worktrees</li>
    <li>Comparação entre referências (Search &amp; Compare)</li>
  </ul>
</div>

<div style="background:#1e1e24;border:1px solid #333;border-radius:5px;padding:16px;margin:12px 0">
  <h3><span style="background:#fdf067;color:#000;border-radius:3px;padding:0 6px;margin-right:6px;font-size:12px">5</span> Worktrees</h3>
  <p style="color:#9a9aa5">
    A seção <b>Worktrees</b> lista as worktrees do repositório com a branch de cada uma
    (ou o hash curto quando o HEAD está solto). A lista é <b>somente leitura</b>.<br>
    Para criar uma worktree, use o terminal:
  </p>
  <pre style="padding:10px;background:#0d0d14;color:#3db8ff">git worktree add ../&lt;path-wt&gt; -b branch-wt</pre>
</div>

<div style="background:#1e1e24;border:1px solid #333;border-radius:5px;padding:16px;margin:12px 0">
  <h3><span style="background:#fdf067;color:#000;border-radius:3px;padding:0 6px;margin-right:6px;font-size:12px">6</span> Editor e barra de status</h3>
  < style="color:#9a9aa5">

<    <li><b>Blame:</b> mostra quem alterou cada linha do arquivo, quando e em qual commit.
      <ul>
        <li>No fim da linha do cursor aparece: autor • há quanto tempo • mensagem do commit.</li>
        <li>Na margem, cada bloco de linhas do mesmo commit ganha uma barra colorida: âmbar para alterações recentes, azul para antigas.</li>
        <li>Toque na barra para ver os detalhes do commit (mensagem, autor, hash e data).</li>
        <li>Ligue ou desligue com <kbd>Ctrl+Alt+B</kbd>.</li>
      </ul>
    </li>
    <li><b>Marcas de mudança:</b> indicam na margem as linhas adicionadas, alteradas ou removidas. Toque em uma marca para ver o texto antigo ou descartar o trecho.</li>
    <li><b>Barra de status:</b> mostra a branch atual.</li>
  </ul>/div>

<div style="background:#1e1e24;border:1px solid #333;border-radius:5px;padding:16px;margin:12px 0">
  <h3><span style="background:#fdf067;color:#000;border-radius:3px;padding:0 6px;margin-right:6px;font-size:12px">7</span> Git nativo</h3>
  <p style="color:#9a9aa5">
    O plugin escolhe o motor Git sozinho, conforme o local da pasta aberta. Não há nada para configurar.
  </p>
  <table style="width:100%;border-collapse:collapse">
    <tr>
      <th style="color:#fdf067;text-align:left">Pasta aberta</th>
      <th style="color:#9a9aa5;text-align:left">O que é usado</th>
    </tr>
    <tr><td>Dentro do terminal do próprio Acode</td><td style="color:#9a9aa5">O Git instalado no terminal (Git nativo), com todos os recursos</td></tr>
    <tr><td>Qualquer outra (armazenamento do celular, Termux etc.)</td><td style="color:#9a9aa5">isomorphic-git, um Git em JavaScript embutido no plugin. Sem revert e sem resolução manual de conflitos</td></tr>
  </table>
</div>

<div style="background:#1e1e24;border:1px solid #333;border-radius:5px;padding:16px;margin:12px 0">
  <h3><span style="background:#fdf067;color:#000;border-radius:3px;padding:0 6px;margin-right:6px;font-size:12px">8</span> Tokens</h3>
  <p style="color:#9a9aa5">
    Para enviar a um repositório remoto, cadastre seu token do GitHub ou GitLab nas configurações do plugin.<br>
    No GitHub, um token fine-grained precisa da permissão <b>Contents: Read and write</b> no repositório.
  </p>
</div>

<div style="background:#1e1e24;border:1px solid #333;border-radius:5px;padding:16px;margin:12px 0">
  <h3><span style="background:#fdf067;color:#000;border-radius:3px;padding:0 6px;margin-right:6px;font-size:12px">9</span> Configurações</h3>
  <table style="width:100%;border-collapse:collapse">
    <tr>
      <th style="color:#fdf067;text-align:left">Opção</th>
      <th style="color:#9a9aa5;text-align:left">Descrição</th>
    </tr>
    <tr><td>Blame no editor</td><td style="color:#9a9aa5">Ativa ou desativa o blame</td></tr>
    <tr><td>Blame no fim da linha</td><td style="color:#9a9aa5">Mostra o blame no final da linha</td></tr>
    <tr><td>Barras do blame</td><td style="color:#9a9aa5">Posição das barras, ou desligadas</td></tr>
    <tr><td>Marcas de mudança</td><td style="color:#9a9aa5">Mostra as linhas alteradas no editor</td></tr>
    <tr><td>Fotos dos autores</td><td style="color:#9a9aa5">Fotos do Gravatar / GitHub</td></tr>
    <tr><td>Pastas fora do scan</td><td style="color:#9a9aa5">Padrão: <code style="color:#888">node_modules,dist,.git</code></td></tr>
    <tr><td>Token do GitHub / GitLab</td><td style="color:#9a9aa5">Usado nas operações remotas</td></tr>
  </table>
</div>

<div style="background:#1e1e24;border:1px solid #333;border-radius:5px;padding:16px;margin:12px 0">
  <h3><span style="background:#fdf067;color:#000;border-radius:3px;padding:0 6px;margin-right:6px;font-size:12px">10</span> Ferramentas MCP</h3>
  <p style="color:#9a9aa5">
    Quando o Acode oferece suporte a MCP, o plugin registra ferramentas somente de leitura para assistentes de IA:
  </p>
  <ul style="color:#9a9aa5">
    <li><code style="color:#888">gitlens_status</code>: branch atual e mudanças pendentes</li>
    <li><code style="color:#888">gitlens_list_branches</code>: branches locais</li>
    <li><code style="color:#888">gitlens_log</code>: commits recentes</li>
    <li><code style="color:#888">gitlens_changed_files</code>: arquivos alterados por um commit</li>
  </ul>
</div>

<div style="background:#1e1e24;border:1px solid #333;border-radius:5px;padding:16px;margin:12px 0">
  <h3><span style="background:#fdf067;color:#000;border-radius:3px;padding:0 6px;margin-right:6px;font-size:12px">11</span> Instalação</h3>
  <p style="color:#9a9aa5">
    Instale o plugin no Acode. Abra o aplicativo Acode e navegue até: Acode > Settings > Plugins >  <b>Git Scope Lens</b>, depois instale o plugin.
  
  </p>
</div>

<div style="background:#1e1e24;border:1px solid #333;border-radius:5px;padding:16px;margin:12px 0">
  <h3><span style="background:#fdf067;color:#000;border-radius:3px;padding:0 6px;margin-right:6px;font-size:12px">12</span> Observações</h3>
  <p style="color:#9a9aa5">
    • Nas pastas do terminal do Acode, conflitos de merge/cherry-pick/rebase podem ser resolvidos manualmente ou abortados. O stage recusa arquivos que ainda tenham marcadores de conflito.<br>
    • Em outras pastas, conflitos não alteram a branch (mesmo comportamento do revert).<br>
    • O revert só está disponível nas pastas do terminal do Acode. Commits de merge não podem ser revertidos.<br>
    • Roadmap: veja <code style="color:#888">ROADMAP.md</code>.
  </p>
</div>  

<div style="background:#1e1e24;border:1px solid #333;border-radius:5px;padding:16px;margin:12px 0">
  <h3><span style="background:#fdf067;color:#000;border-radius:3px;padding:0 6px;margin-right:6px;font-size:12px">13</span> Atalhos de teclado</h3>
  <table style="width:100%;border-collapse:collapse">
    <tr>
      <th style="color:#fdf067;text-align:left">Atalho</th>
      <th style="color:#9a9aa5;text-align:left">Ação</th>
    </tr>
    <tr><td><kbd>Ctrl+Alt+G</kbd></td><td style="color:#9a9aa5">Abrir o grafo de commits</td></tr>
    <tr><td><kbd>Ctrl+Alt+B</kbd></td><td style="color:#9a9aa5">Ativar ou desativar o blame</td></tr>
    <tr><td><kbd>Ctrl+Alt+K</kbd></td><td style="color:#9a9aa5">Bloco de blame anterior</td></tr>
    <tr><td><kbd>Ctrl+Alt+N</kbd></td><td style="color:#9a9aa5">Próxima mudança</td></tr>
    <tr><td><kbd>Ctrl+Alt+P</kbd></td><td style="color:#9a9aa5">Mudança anterior</td></tr>
  </table>
  <p style="color:#9a9aa5">
    Abra a paleta de comandos (<kbd>Ctrl+Shift+P</kbd>) para: trocar de branch, próximo bloco de blame,
    diagnóstico do blame, ativar marcas de mudança e comparar as marcas com index / HEAD.
  </p>
</div>

<hr>


<div align="center">
  <sub>Feito com ☕ para o Acode</sub>
</div>
