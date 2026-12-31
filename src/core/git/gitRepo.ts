/**
 * TODO 
 * CLAUDE  TEXTOS PARA O USUáRIO DEIXAR EM INGLÊS
 */
import * as git from "isomorphic-git";
import { track } from "./busy";
import http from "isomorphic-git/http/web";
import { createSyncSource } from "./syncSource";
import { readSyncState, readUpstream, type SyncState, type Upstream } from "./syncState";
import { computeScanPaths, parseExcludedDirs, topLevelNames } from "./scanScope";
import { installNativeGit } from "./nativeGit";

/**
 * De onde vem a setting "Pastas fora do scan" (excludeGlobs). Injetada pelo
 * main.ts para o GitRepo não depender do settingsStore. Ver scanScope.ts.
 */
let excludedDirsProvider: () => string = () => "";
export function setExcludedDirsProvider(fn: () => string): void {
  excludedDirsProvider = fn;
}

/**
 * Nome da branch padrão usada ao iniciar um repositório novo pelo plugin.
 * Isomorphic-git usa "master" por padrão; mudar aqui é o único lugar que
 * precisa mudar pra trocar a convenção (ex.: de volta pra "master", ou
 * pra "trunk", etc.) — repassado como `defaultBranch` pro git.init(), que
 * já faz o HEAD nascer apontando pra essa branch, sem precisar criar como
 * master e renomear depois.
 */
export const DEFAULT_BRANCH_NAME = "main";

export interface GitAuthor {
  name: string;
  email: string;
}

export interface CommitInfo {
  oid: string;
  message: string;
  author: GitAuthor & { timestamp: number };
  /** OIDs dos pais (2+ em merges) — usado pelo commit graph. */
  parent?: string[];
}

export interface AuthCredentials {
  username: string;
  password: string;
}

export interface TagInfo {
  /** Nome da tag (ex: "v1.0.0"). */
  name: string;
  /**
   * OID do objeto tag (annotated) ou do commit alvo (lightweight).
   *
   * Nota: pra annotated tags o isomorphic-git devolve o OID do OBJETO
   * tag, não do commit diretamente. Como nenhum consumidor atual
   * precisa diferenciar, mantemos o valor cru aqui — ver comentário
   * em `listTags()` se um dia for preciso o commit real.
   */
  oid: string;
}

export interface RemoteInfo {
  remote: string;
  url: string;
}

export interface StashEntry {
  /** Posição na pilha — 0 é o mais recente. Usado como refIdx nas operações. */
  index: number;
  /** Linha crua devolvida por git.stash({op:"list"}) (ex.: "stash@{0}: WIP on main: ..."). */
  label: string;
}

export interface RawFileStatus {
  filepath: string;
  head: number;
  workdir: number;
  stage: number;
  /** Chave "head-workdir-stage" — usar com getStatusSymbolAndColor() em ui/StatusMap.ts */
  key: string;
  staged: boolean;
  unstaged: boolean;
  isIgnored: boolean;
}

/**
 * staged: o index (stage) já diverge do HEAD — existe algo pronto pra commit
 * unstaged: existe diferença entre o workdir e o que está no index
 *
 * https://isomorphic-git.org/docs/en/statusMatrix
 * HeadStatus:    0 = ausente no HEAD          1 = presente no HEAD
 * WorkdirStatus: 0 = ausente no workdir       1 = igual ao HEAD    2 = diferente do HEAD
 * StageStatus:   0 = ausente no index         1 = igual ao HEAD    2 = igual ao workdir   3 = diferente do workdir
 *
 * Exemplos concretos (head-workdir-stage → staged/unstaged):
 *   0-2-0  arquivo novo, nunca adicionado         → staged:false, unstaged:true
 *   0-0-2  arquivo novo, já adicionado ao index   → staged:true,  unstaged:false
 *   1-2-2  arquivo rastreado, editado, não add    → staged:false, unstaged:true
 *   1-2-3  arquivo rastreado, editado e add       → staged:true,  unstaged:false
 *   1-2-1  arquivo rastreado, editado, add+revert → staged:false, unstaged:true
 *   1-0-0  arquivo rastreado, apagado do disco    → staged:false, unstaged:true
 *   1-0-1  arquivo rastreado, apagado, add        → staged:true,  unstaged:false
 */

function classifyStatusRow(
  head: number,
  workdir: number,
  stage: number,
): { staged: boolean; unstaged: boolean } {
  const staged = stage !== 0 ? stage !== head : head !== 0;
  const unstaged =
    stage === 3 ||
    (stage !== 2 && workdir === 2) ||
    (stage === head && workdir === 0);

  return { staged, unstaged };
}

export interface ChangedFile {
  path: string;
  status: "added" | "modified" | "deleted";
}

export interface CommitDetails extends CommitInfo {
  parent: string[];
  tree: string;
}

export class GitRepo {
  readonly dir: string;
  private corsProxy?: string;
  /** Guard pra só avisar uma vez sobre corsProxy undefined. */
  private warnedAboutMissingProxy = false;

  /**
   * Getter em vez de campo estático: lê window.fs no momento do USO, não
   * na construção. Isso evita quebrar silenciosamente (ou com um erro
   * genérico do isomorphic-git) se um GitRepo for instanciado antes de
   * setupGitEnv() rodar — em vez disso, dá um erro claro na hora certa.
   */
  private get fs() {
    if (!window.fs) {
      throw new Error(
        "window.fs is not defined — setupGitEnv() must run before any Git operation.",
      );
    }
    return window.fs;
  }

  constructor(dir: string, options?: { corsProxy?: string }) {
    this.dir = dir;
    this.corsProxy = options?.corsProxy;
  }

  // ==========================================================
  // Setup / status geral
  // ==========================================================

  /**
   * Inicializa um novo repositório Git com `DEFAULT_BRANCH_NAME` (main)
   * como branch padrão, desde o primeiro commit — sem precisar criar
   * como "master" e renomear depois (isso é o que dava errado antes:
   * git.listBranches() logo após git.init() sempre retorna [] porque uma
   * branch só existe de verdade — tem ref no disco — depois do primeiro
   * commit, então o código antigo sempre caía no caminho "cria e renomeia",
   * que tinha mais pontos de falha silenciosa).
   */
  async initRepository(
    initialBranch: string = DEFAULT_BRANCH_NAME,
  ): Promise<void> {
    // defaultBranch já faz o HEAD nascer apontando pra `initialBranch`,
    // mesmo antes de existir qualquer commit.
    await git.init({
      fs: this.fs,
      dir: this.dir,
      defaultBranch: initialBranch,
    });

    const branches = await git.listBranches({ fs: this.fs, dir: this.dir });

    // Repo já tinha essa branch (ex.: init chamado de novo num dir que já
    // tinha .git) — só garante que HEAD aponta pra ela.
    if (branches.includes(initialBranch)) {
      await git.checkout({ fs: this.fs, dir: this.dir, ref: initialBranch });
      return;
    }

    // Repo sem nenhum commit ainda: cria o commit inicial. Como o HEAD já
    // aponta pra `initialBranch` (por causa do defaultBranch acima), o
    // commit nasce direto nela — sem rename.
    if (branches.length === 0) {
      await this.createInitialCommit(initialBranch);
      return;
    }

    // Caso raro: repo já tinha OUTRAS branches, mas não a desejada (ex.:
    // .git criado por outra ferramenta antes do plugin existir). Fallback:
    // renomeia "master" se existir.
    if (branches.includes("master")) {
      await git.branch({
        fs: this.fs,
        dir: this.dir,
        ref: initialBranch,
        checkout: false,
        force: true,
      });
      await git.checkout({ fs: this.fs, dir: this.dir, ref: initialBranch });
      await git.deleteBranch({ fs: this.fs, dir: this.dir, ref: "master" });
    }
  }

  /**
   * Cria o commit inicial (vazio, só com um .gitkeep) — necessário porque
   * o isomorphic-git não permite criar uma branch sem nenhum commit.
   * Como initRepository() já chamou git.init() com `defaultBranch`, o
   * HEAD já aponta pra `branch` antes desse commit acontecer — ele nasce
   * direto na branch certa, sem precisar de rename depois.
   */
  private async createInitialCommit(
    branch: string = DEFAULT_BRANCH_NAME,
  ): Promise<void> {
    const gitkeepPath = `${this.dir}/.gitkeep`;
    await this.fs.promises.writeFile(gitkeepPath, "");
    await git.add({ fs: this.fs, dir: this.dir, filepath: ".gitkeep" });

    // Autor do commit inicial é fixo — o plugin gera este commit antes do
    // usuário ter configurado user.name/user.email, então usamos uma
    // identidade neutra do próprio plugin. Os commits seguintes (via
    // CommitTile) usam o autor configurado em .git/config.
    await git.commit({
      fs: this.fs,
      dir: this.dir,
      message: " 🚀 Initial commit",
      author: { name: "Git Scope Plugin", email: "plugin@acode.app" },
    });

    // .gitkeep fica no commit inicial de propósito — é só um arquivo
    // vazio pra permitir o primeiro commit em repos sem nenhum arquivo
    // ainda, comum e inofensivo. (O código antigo tentava "remover" ele
    // aqui com git.remove(), mas isso só tira do INDEX pro PRÓXIMO
    // commit — não apaga do commit que acabou de ser feito nem do disco;
    // dava a falsa impressão de limpeza sem fazer nada de fato.)
  }

  /**
   * Detecta se o diretório é um repositório Git válido tentando resolver
   * HEAD. Retorna false (em vez de lançar) se .git não existir ou estiver
   * corrompido — é usado como checagem de guarda antes de outras operações.
   */
  async isRepo(): Promise<boolean> {
    try {
      await git.resolveRef({ fs: this.fs, dir: this.dir, ref: "HEAD" });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Nome da branch atual (curto, ex.: "main"), ou null em detached HEAD
   * (ex.: após checkout de um commit/tag específico).
   */
  async currentBranch(): Promise<string | null> {
    const branch = await git.currentBranch({
      fs: this.fs,
      dir: this.dir,
      fullname: false,
    });
    return branch ?? null;
  }


  /** Upstream da branch atual; null sem upstream ou com HEAD solto. */
  async upstream(): Promise<Upstream | null> {
    const branch = await this.currentBranch();
    if (branch === null) return null;
    return readUpstream(
      (path) => git.getConfig({ fs: this.fs, dir: this.dir, path }),
      branch,
    );
  }

  /** Pendentes da branch atual em relação ao upstream (sem fetch). */
  async syncState(): Promise<SyncState> {
    return readSyncState(createSyncSource(this));
  }

  async hasUncommittedChanges(): Promise<boolean> {
  const rows = await this.status(); // já filtra unmodified e ignorados via classifyRow
  return rows.some((r) => !r.isIgnored && (r.staged || r.unstaged));
}

  /**
   * Lê .git/HEAD cru (ex.: "ref: refs/heads/dev\n"). Usado pelo
   * HeadWatcher pra detectar troca de branch feita FORA do plugin
   * (terminal, outro app) — sem depender de git.currentBranch(), que
   * faz um parse mais caro e não é o que queremos comparar a cada poll.
   * Retorna null se o arquivo não existir/não puder ser lido; nesse
   * caso o HeadWatcher simplesmente não dispara nenhuma atualização.
   */
  async readHeadRaw(): Promise<string | null> {
    try {
      const raw = await this.fs.promises.readFile(`${this.dir}/.git/HEAD`, {
        encoding: "utf8",
      });
      return typeof raw === "string"
        ? raw.trim()
        : new TextDecoder().decode(raw as Uint8Array).trim();
    } catch {
      return null;
    }
  }

  /** Hash do commit atual; "" sem commits ou em caso de erro. */
  async readHeadOid(): Promise<string> {
    try {
      return await git.resolveRef({ fs: this.fs, dir: this.dir, ref: "HEAD" });
    } catch {
      return "";
    }
  }

  /**
   * Checksum que o Git grava no fim do .git/index: muda com add/reset.
   * Não usamos o mtime porque alguns provedores SAF não informam a data.
   */
  async readIndexSignature(): Promise<string> {
    try {
      const raw = await this.fs.promises.readFile(`${this.dir}/.git/index`);
      return Array.from((raw as Uint8Array).slice(-20)).join(",");
    } catch {
      return "";
    }
  }

  /** Lista os nomes das branches locais (curtos, sem "refs/heads/"). */
  async listBranches(): Promise<string[]> {
    return git.listBranches({ fs: this.fs, dir: this.dir });
  }

  /**
   * HEAD, upstream, branches locais e remotas e tags, com os hashes.
   * Igual à leitura anterior = o grafo guardado continua valendo.
   */
  async refsFingerprint(): Promise<string> {
    const base = { fs: this.fs, dir: this.dir };
    const refs = ["HEAD"];
    for (const name of await git.listBranches(base)) refs.push(`refs/heads/${name}`);
    for (const { remote } of await git.listRemotes(base)) {
      for (const name of await git.listBranches({ ...base, remote })) {
        refs.push(`refs/remotes/${remote}/${name}`);
      }
    }
    for (const name of await git.listTags(base)) refs.push(`refs/tags/${name}`);
    const lines = [`${await this.currentBranch()}`, `${(await this.upstream())?.ref}`];
    for (const ref of refs) {
      lines.push(`${ref} ${await git.resolveRef({ ...base, ref }).catch(() => "")}`);
    }
    return lines.join("\n");
  }

  /**
   * Troca de branch. `onProgress` é opcional e repassa o progresso bruto
   * do isomorphic-git (fases "analyzing workdir", "writing", etc, com
   * loaded/total) — importante porque escrita de arquivo aqui passa pelo
   * SAF do Android (window.fs), que é IPC por arquivo e pode ser bem mais
   * lento que um git nativo. Sem esse feedback a UI parece travada em
   * branches com muitos arquivos divergentes.
   *
   * O checkout fica restrito aos arquivos que diferem entre o HEAD e a
   * branch. Sem `filepaths`, o isomorphic-git percorre o workdir inteiro,
   * inclusive node_modules — milhares de IPCs, até estourar o timeout.
   * Os conflitos com mudanças locais continuam sendo detectados.
   */
  async checkoutBranch(
    branchName: string,
    onProgress?: (event: {
      phase: string;
      loaded: number;
      total?: number;
    }) => void,
  ): Promise<void> {
    const base = { fs: this.fs, dir: this.dir, ref: branchName, onProgress };

    let changes: ChangedFile[];
    try {
      changes = await this.diffTrees(branchName, "HEAD");
    } catch (err) {
      // Sem como comparar (ex.: branch que só existe no remoto, ou repo
      // sem commit): cai no checkout completo.
      if ((err as { code?: string }).code !== "NotFoundError") throw err;
      await git.checkout(base);
      return;
    }

    // Branches com o mesmo conteúdo: basta mover o HEAD.
    const filepaths = changes.map((f) => f.path);
    await git.checkout(
      filepaths.length > 0 ? { ...base, filepaths } : { ...base, noCheckout: true },
    );
    await this.removeEmptyDirs(
      changes.filter((f) => f.status === "deleted").map((f) => f.path),
    );
  }

  /**
   * Faz o merge de `theirs` (branch ou OID) na branch atual. Quem chama
   * garante que não há mudanças pendentes. Com conflito, o isomorphic-git
   * lança MergeConflictError e nada é alterado.
   */
  async mergeInto(
    theirs: string,
    author: GitAuthor,
  ): Promise<"merged" | "fast-forward" | "up-to-date"> {
    const branch = await this.currentBranch();
    if (branch === null) throw new Error("HEAD solto: troque para uma branch.");

    const result = await git.merge({
      fs: this.fs,
      dir: this.dir,
      ours: branch,
      theirs,
      author,
      message: `Merge ${theirs} into ${branch}`,
      // A ref só anda no fastForward, depois de os arquivos serem gravados.
      noUpdateBranch: true,
    });
    if (result.alreadyMerged) return "up-to-date";
    if (!result.oid) throw new Error("Merge sem resultado.");
    
    await this.fastForward(result.oid);
    return result.fastForward ? "fast-forward" : "merged";
  }

  /**
   * Aplica o commit `oid` sobre a branch atual. Devolve false se ele já faz
   * parte dela. Quem chama garante que não há mudanças pendentes. Com
   * conflito, lança MergeConflictError e nada é alterado.
   */
  async cherryPickCommit(oid: string, committer: GitAuthor): Promise<boolean> {
    const branch = await this.currentBranch();
    if (branch === null) throw new Error("HEAD solto: troque para uma branch.");
  
    const head = await git.resolveRef({ fs: this.fs, dir: this.dir, ref: "HEAD" });
    const contained =
      head === oid ||
      (await git.isDescendent({ fs: this.fs, dir: this.dir, oid: head, ancestor: oid, depth: -1 }));
    if (contained) return false;

    const created = await git.cherryPick({
      fs: this.fs,
      dir: this.dir,
      oid,
      committer,
      // A ref só anda no fastForward, depois de os arquivos serem gravados.
      noUpdateBranch: true,
    });
    await this.fastForward(created);
    return true;
  }

  /**
   * Reaplica os commits da branch atual sobre `target`. Os cherry-picks rodam
   * numa branch temporária (sem tocar nos arquivos), então a branch original
   * só anda se todos derem certo. Quem chama garante que não há pendências.
   */
  async rebaseOnto(
    target: string,
    committer: GitAuthor,
  ): Promise<"rebased" | "fast-forward" | "up-to-date"> {
    const branch = await this.currentBranch();
    if (branch === null) throw new Error("HEAD solto: troque para uma branch.");
       
    const fs = this.fs;
    const dir = this.dir;
    const contains = async (oid: string, ancestor: string) =>
      oid === ancestor ||
      (await git.isDescendent({ fs, dir, oid, ancestor, depth: -1 }));

    const head = await git.resolveRef({ fs, dir, ref: "HEAD" });
    if (await contains(head, target)) return "up-to-date";
    if (await contains(target, head)) {
      await this.fastForward(target);
      return "fast-forward";
    }

    const pending: string[] = [];
    let oid = head;
    while (!(await contains(target, oid))) {
      const { commit } = await git.readCommit({ fs, dir, oid });
      if (commit.parent.length !== 1) {
        throw new Error("Rebase com commits de merge não é suportado.");
      }
      pending.unshift(oid);
      oid = commit.parent[0];
    }

    const temp = "gitlens-rebase-tmp";
    const pointHead = (name: string) =>
      git.writeRef({
        fs,
        dir,
        ref: "HEAD",
        value: `refs/heads/${name}`,
        symbolic: true,
        force: true,
      });
    let tip = target;
    await git.writeRef({ fs, dir, ref: `refs/heads/${temp}`, value: target, force: true });
    try {
      await pointHead(temp);
      for (const next of pending) {
        tip = await git.cherryPick({ fs, dir, oid: next, committer });
      }
    } finally {
      await pointHead(branch);
      await git.deleteRef({ fs, dir, ref: `refs/heads/${temp}` });
    }

    await this.fastForward(tip);
    return "rebased";
  }

  /**
   * Avança a branch atual até `target`, que deve descender do HEAD (quem
   * chama confere). Grava só os arquivos que diferem; a ref muda por último,
   * então uma falha no checkout não move a branch.
   */
  async fastForward(target: string): Promise<void> {
    const branch = await this.currentBranch();
    if (branch === null) throw new Error("HEAD solto: troque para uma branch.");

    const changes = await this.diffTrees(target, "HEAD");
    if (changes.length > 0) {
      await git.checkout({
        fs: this.fs,
        dir: this.dir,
        ref: target,
        filepaths: changes.map((f) => f.path),
        noUpdateHead: true,
      });
      await this.removeEmptyDirs(
        changes.filter((f) => f.status === "deleted").map((f) => f.path),
      );
    }
    await git.writeRef({
      fs: this.fs,
      dir: this.dir,
      ref: `refs/heads/${branch}`,
      value: target,
      force: true,
    });
  }

  /**
   * Com `filepaths`, o isomorphic-git apaga os arquivos mas pode deixar as
   * pastas vazias. Sobe a partir de cada arquivo apagado e remove só o que
   * estiver realmente vazio.
   */
  private async removeEmptyDirs(deleted: string[]): Promise<void> {
    for (const path of deleted) {
      const parts = path.split("/").slice(0, -1);
      while (parts.length > 0) {
        const dirPath = `${this.dir}/${parts.join("/")}`;
        try {
          const entries = await this.fs.promises.readdir(dirPath);
          if (entries.length > 0) break;
          await this.fs.promises.rmdir(dirPath);
        } catch {
          // Já removida (ou ilegível): a troca de branch não falha por isso.
        }
        parts.pop();
      }
    }
  }

  /**
   * Cria uma branch a partir de `startOid` (ou do HEAD atual). Se `checkout`
   * for true, o HEAD passa a apontar pra ela, sem atualizar os arquivos: com
   * `startOid`, use checkout=false e depois checkoutBranch(). Falha se a
   * branch já existir (o caller deve tratar AlreadyExistsError).
   */
  async createBranch(
    branchName: string,
    checkout: boolean = true,
    startOid?: string,
  ): Promise<void> {
    await git.branch({
      fs: this.fs,
      dir: this.dir,
      ref: branchName,
      object: startOid,
      checkout,
    });
  }

  /**
   * Classifica uma linha crua do statusMatrix em RawFileStatus, incluindo
   * a consulta de isIgnored. Retorna null quando o arquivo está
   * totalmente limpo (unmodified) — quem varre a lista deve filtrar esses.
   *
   * Extraído pra evitar duplicação entre status() (varredura completa) e
   * statusOne() (um arquivo só).
   */
  private async classifyRow(
    filepath: string,
    head: number,
    workdir: number,
    stage: number,
  ): Promise<RawFileStatus | null> {
    if (head === 1 && workdir === 1 && stage === 1) return null; // unmodified

    const { staged, unstaged } = classifyStatusRow(head, workdir, stage);
    const isIgnored = await git.isIgnored({
      fs: this.fs,
      dir: this.dir,
      filepath,
    });

    return {
      filepath,
      head,
      workdir,
      stage,
      key: `${head}-${workdir}-${stage}`,
      staged: isIgnored ? false : staged,
      unstaged: isIgnored ? false : unstaged,
      isIgnored,
    };
  }

  /**
   * Varredura completa do workdir — devolve só as linhas que NÃO estão
   * unmodified (ou seja, tudo que tem alguma mudança pendente, staged
   * ou não). Usado pra popular a ChangesTile inteira.
   */
  async status(): Promise<RawFileStatus[]> {
    const filepaths = await this.scanPaths();
    const matrix = await git.statusMatrix({
      fs: this.fs,
      dir: this.dir,
      ...(filepaths ? { filepaths } : {}),
      // Status é só leitura: com refresh, ele regravaria o .git/index e pode
      // desfazer o que um git externo (Termux) escreveu nesse meio tempo.
      refresh: false,
    });

    const result: RawFileStatus[] = [];
    for (const [filepath, head, workdir, stage] of matrix) {
      const classified = await this.classifyRow(filepath, head, workdir, stage);
      if (classified) result.push(classified);
    }
    return result;
  }

  /**
   * Lista `filepaths` do statusMatrix sem as pastas da raiz configuradas em
   * "Pastas fora do scan" — e SÓ as que não têm nada rastreado (index ou HEAD),
   * para nunca esconder uma alteração real. `undefined` = scan completo.
   * Qualquer falha cai no scan completo: correção vale mais que velocidade.
   * Custo extra só existe quando uma pasta excluída realmente está na raiz.
   */
  private async scanPaths(): Promise<string[] | undefined> {
    try {
      const excluded = parseExcludedDirs(excludedDirsProvider());
      if (excluded.length === 0) return undefined;

      const rootEntries = (await this.fs.promises.readdir(this.dir)).filter(
        (name: string) => name !== ".git",
      );
      if (!rootEntries.some((name: string) => excluded.includes(name))) {
        return undefined; // nada a podar: scan normal, sem custo extra
      }

      const indexTop = topLevelNames(
        await git.listFiles({ fs: this.fs, dir: this.dir }),
      );
      let headTop: string[] = [];
      try {
        const oid = await git.resolveRef({ fs: this.fs, dir: this.dir, ref: "HEAD" });
        const { commit } = await git.readCommit({ fs: this.fs, dir: this.dir, oid });
        const { tree } = await git.readTree({
          fs: this.fs,
          dir: this.dir,
          oid: commit.tree,
        });
        headTop = tree.map((entry) => entry.path);
      } catch {
        // repo sem commits: não há nada no HEAD
      }
      return computeScanPaths({ rootEntries, indexTop, headTop, excluded });
    } catch (err) {
      console.warn("[GitRepo] scanPaths falhou; usando scan completo", err);
      return undefined;
    }
  }

  /**
   * Igual a status(), mas restrito a UM arquivo — usa a opção `filepaths`
   * do statusMatrix() pra não varrer a árvore inteira via SAF. É o que
   * permite ao ChangesTile atualizar só a linha de um arquivo (depois de
   * stage/unstage/discard/save) sem repetir o scan completo a cada ação
   * — o motivo do "Loading changes..." demorado em repos grandes.
   *
   * Retorna `null` quando o arquivo está totalmente limpo (unmodified)
   * — sinal pra quem chama remover a linha da lista em vez de atualizar.
   */
  async statusOne(filepath: string): Promise<RawFileStatus | null> {
    const matrix = await git.statusMatrix({
      fs: this.fs,
      dir: this.dir,
      filepaths: [filepath],
      refresh: false,
    });
    const row = matrix[0];
    if (!row) return null; // fora do repo, ou statusMatrix não achou nada pra esse path

    const [, head, workdir, stage] = row;
    return this.classifyRow(filepath, head, workdir, stage);
  }

  /**
   * Adiciona um arquivo ao index (stage). Não cria commit — só marca
   * pra o próximo. Equivalente a "git add <file>".
   */
  async add(filepath: string): Promise<void> {
    await git.add({ fs: this.fs, dir: this.dir, filepath });
  }

  /**
   * Adiciona vários arquivos ao index em sequência. Serial de propósito
   * (não Promise.all) — escrita via SAF pode não gostar de acessos
   * concorrentes ao mesmo diretório.
   */
  async addAll(filepaths: string[]): Promise<void> {
    for (const filepath of filepaths) {
      await this.add(filepath);
    }
  }

  /**
   * Remove do index sem apagar o arquivo (equivalente a "git reset <file>").
   * O conteúdo do workdir fica intacto.
   */
  async unstage(filepath: string): Promise<void> {
    await git.resetIndex({ fs: this.fs, dir: this.dir, filepath });
  }

  /**
   * Remove o arquivo do índice E do working dir (equivalente a "git rm").
   * Ação destrutiva — o arquivo some do disco.
   */
  async remove(filepath: string): Promise<void> {
    await git.remove({ fs: this.fs, dir: this.dir, filepath });
  }

  /**
   * Descarta mudanças no working dir pra um arquivo (não mexe no stage):
   * - Se o arquivo já existia no HEAD, restaura o conteúdo do último commit.
   * - Se é um arquivo novo que nunca foi commitado (untracked), apaga do disco
   *   — não existe "HEAD" pra restaurar, então checkout não serve aqui.
   * Ação destrutiva: quem chama deve confirmar com o usuário antes.
   */
  async discardChanges(
    filepath: string,
    wasNeverCommitted: boolean,
  ): Promise<void> {
    if (wasNeverCommitted) {
      await this.fs.promises.unlink(`${this.dir}/${filepath}`);
    } else {
      await git.checkout({
        fs: this.fs,
        dir: this.dir,
        ref: "HEAD",
        filepaths: [filepath],
        force: true,
      });
    }
  }

  // ==========================================================
  // Commits / histórico
  // ==========================================================

  /**
   * Cria um commit com as mudanças atualmente no INDEX (não faz add
   * automático — chame add/addAll antes). Devolve o OID do commit criado.
   * O `author` é obrigatório aqui porque o isomorphic-git não lê
   * user.name/user.email do .git/config sozinho nesta API.
   */
  
  async commit(message: string, author: GitAuthor): Promise<string> {
    return git.commit({ fs: this.fs, dir: this.dir, message, author });
  }

  /**
   * Substitui o último commit (`git commit --amend`). Sem mensagem,
   * mantém a anterior; o autor original é preservado.
   */
  async amend(message: string, committer: GitAuthor): Promise<string> {
    return git.commit({
      fs: this.fs,
      dir: this.dir,
      message: message || undefined,
      committer,
      amend: true,
    });
  }

  /**
   * Histórico de commits. Todas as opções são filtros:
   * - `filepath`: só commits que tocaram esse arquivo
   * - `depth`: limita a N commits (mais recentes primeiro)
   * - `ref`: histórico a partir de outra branch/tag em vez do HEAD
   * Sem opções, devolve a história completa do HEAD atual.
   */
  async log(options?: {
    filepath?: string;
    depth?: number;
    ref?: string;
    /** Reaproveita o packfile entre chamadas (essencial em repo grande). */
    cache?: object;
  }): Promise<CommitInfo[]> {
    const commits = await git.log({
      fs: this.fs,
      dir: this.dir,
      cache: options?.cache,
      filepath: options?.filepath,
      depth: options?.depth,
      ref: options?.ref,
    });

    return commits.map((c) => ({
      oid: c.oid,
      message: c.commit.message,
      author: {
        name: c.commit.author.name,
        email: c.commit.author.email,
        timestamp: c.commit.author.timestamp,
      },
      parent: c.commit.parent,
    }));
  }

  /** Último commit que tocou um arquivo específico — usado pelo FileHistory */
  async lastCommitFor(filepath: string): Promise<CommitInfo | null> {
    const [last] = await this.log({ filepath, depth: 1 });
    return last ?? null;
  }

  /**
   * Lê um commit específico pelo OID. Diferente de `log()` (lista
   * paginada), aqui é 1 commit só, com parents/tree expostos — usado
   * pelo futuro CommitDetailsTile.
   */
  async getCommit(oid: string): Promise<CommitDetails | null> {
    try {
      const { commit } = await git.readCommit({
        fs: this.fs,
        dir: this.dir,
        oid,
      });

      return {
        oid,
        message: commit.message,
        author: {
          name: commit.author.name,
          email: commit.author.email,
          timestamp: commit.author.timestamp,
        },
        parent: commit.parent,
        tree: commit.tree,
      };
    } catch (err) {
      console.error(`[GitRepo] getCommit("${oid}") failed:`, err);
      return null;
    }
  }

  /** Commits e arquivos que separam duas branches (ou refs). */
  async compare(base: string, target: string) {
    const resolve = (ref: string) => git.resolveRef({ fs: this.fs, dir: this.dir, ref });
    const [baseOid, targetOid] = await Promise.all([resolve(base), resolve(target)]);
    const [baseLog, targetLog] = await Promise.all([
      this.log({ ref: baseOid }),
      this.log({ ref: targetOid }),
    ]);
    const inBase = new Set(baseLog.map((c) => c.oid));
    const inTarget = new Set(targetLog.map((c) => c.oid));

    return {
      baseOid,
      targetOid,
      ahead: targetLog.filter((c) => !inBase.has(c.oid)),
      behind: baseLog.filter((c) => !inTarget.has(c.oid)),
      files: await this.diffTrees(targetOid, baseOid),
    };
  }

  /** Conteúdo de um arquivo nos dois lados; null = não existe ali. */
  async compareVersions(
    baseOid: string,
    targetOid: string,
    filepath: string,
  ): Promise<{ before: Uint8Array | null; after: Uint8Array | null }> {
    const read = async (oid: string) => {
      try {
        return await this.readBlobAt(oid, filepath);
      } catch (err) {
        if ((err as { code?: string }).code === "NotFoundError") return null;
        throw err;
      }
    };
    return { before: await read(baseOid), after: await read(targetOid) };
  }

  /**
   * Arquivos alterados por um commit, comparando com o primeiro pai (no
   * commit inicial, tudo conta como adicionado).
   */
  async changedFiles(oid: string): Promise<ChangedFile[]> {
    const { commit } = await git.readCommit({
      fs: this.fs,
      dir: this.dir,
      oid,
    });
    return this.diffTrees(oid, commit.parent[0]);
  }

  /**
   * Arquivos que diferem entre dois refs/OIDs, do ponto de vista de
   * `newRef`. Só lê o .git; subárvores com o mesmo OID não são abertas,
   * pra poupar leituras via SAF.
   */
  private async diffTrees(newRef: string, oldRef?: string): Promise<ChangedFile[]> {
    const trees = [git.TREE({ ref: newRef })];
    if (oldRef) trees.push(git.TREE({ ref: oldRef }));

    const files: ChangedFile[] = [];
    await git.walk({
      fs: this.fs,
      dir: this.dir,
      trees,
      map: async (path, [after, before]) => {
        const [newOid, oldOid] = await Promise.all([after?.oid(), before?.oid()]);
        if (newOid === oldOid) return null; // igual: não desce

        const [newType, oldType] = await Promise.all([after?.type(), before?.type()]);
        const isNew = newType === "blob";
        const isOld = oldType === "blob";
        if (path !== "." && (isNew || isOld)) {
          files.push({
            path,
            status: !isOld ? "added" : !isNew ? "deleted" : "modified",
          });
        }
        return true;
      },
    });

    return files.sort((a, b) => a.path.localeCompare(b.path));
  }

  /**
   * Conteúdo de um arquivo antes (primeiro pai) e depois de um commit.
   * null = o arquivo não existe daquele lado.
   */
  /** Um arquivo no HEAD e na pasta (stage e não stage juntos); null se não existe. */
  async workingVersions(
    filepath: string,
  ): Promise<{ before: Uint8Array | null; after: Uint8Array | null }> {
    const head = await this.readHeadOid();
    let before: Uint8Array | null = null;
    if (head) {
      try {
        before = await this.readBlobAt(head, filepath);
      } catch (err) {
        if ((err as { code?: string }).code !== "NotFoundError") throw err;
      }
    }
    let after: Uint8Array | null = null;
    try {
      after = (await this.fs.promises.readFile(`${this.dir}/${filepath}`)) as Uint8Array;
    } catch (err) {
      if ((err as { code?: string }).code !== "ENOENT") throw err;
    }
    return { before, after };
  }

  async fileVersions(
    oid: string,
    filepath: string,
  ): Promise<{ before: Uint8Array | null; after: Uint8Array | null }> {
    const { commit } = await git.readCommit({
      fs: this.fs,
      dir: this.dir,
      oid,
    });
    const read = async (ref: string | undefined) => {
      if (!ref) return null;
      try {
        return await this.readBlobAt(ref, filepath);
      } catch (err) {
        if ((err as { code?: string }).code === "NotFoundError") return null;
        throw err;
      }
    };

    return { before: await read(commit.parent[0]), after: await read(oid) };
  }

  // ==========================================================
  // Blame (line-level authorship) — reimplementação manual via
  // log + readBlob, porque isomorphic-git NÃO expõe git blame.
  //
  // Abordagem (Opção A): pegamos os commits que tocaram o arquivo e,
  // pra cada um (do mais novo pro mais antigo), lemos o blob do
  // arquivo naquele commit e verificamos se a linha alvo ainda está
  // presente. O primeiro commit que NÃO contém a linha é o "pai" do
  // commit que a introduziu — o culpado é o commit seguinte (mais novo).
  //
  // Limitações conhecidas (documentadas aqui pra não virar surpresa):
  //   - Linhas movidas de lugar parecem "introduzidas" no commit da
  //     mudança (git blame real também tem esse problema em modo não
  //     --follow).
  //   - Edições parciais na mesma linha (ex.: "foo" → "foobar") fazem
  //     a linha parecer nova.
  //   - Linhas em branco usam lineNumber como desempate (senão qualquer
  //     commit com uma linha em branco "casaria").
  // ==========================================================

  /**
   * Lê o blob de `filepath` no commit `oid`. Uso interno (fileVersions).
   * Lança se o blob não existir (arquivo não estava no commit) — quem
   * chama trata como "linha não existia nesse commit".
   */
  private async readBlobAt(oid: string, filepath: string): Promise<Uint8Array> {
    const { blob } = await git.readBlob({
      fs: this.fs,
      dir: this.dir,
      oid,
      filepath,
    });
    return blob;
  }

  // ==========================================================
  // Tags
  // ==========================================================

  /**
   * Lista as tags locais, devolvendo o OID de cada uma.
   *
   * Sobre annotated tags: `resolveRef` numa annotated tag devolve o OID
   * do OBJETO tag, não do commit. Pra pegar o commit real seria preciso
   * ler o objeto (`readObject`) e seguir o campo `object`. Como nenhum
   * consumidor atual (TagsTile, commitItem) precisa diferenciar annotated
   * de lightweight — só usam nome + oid pra agrupar — mantemos o valor
   * cru aqui. Se um dia for preciso, este é o lugar de mudar.
   *
   * Erros individuais (tag órfã, ref quebrado) não derrubam a listagem
   * inteira: viram null e são filtrados no final, com warning no console.
   */
  async listTags(): Promise<TagInfo[]> {
    const names = await git.listTags({ fs: this.fs, dir: this.dir });
    if (names.length === 0) return [];

    const results = await Promise.all(
      names.map(async (name): Promise<TagInfo | null> => {
        try {
          const oid = await git.resolveRef({
            fs: this.fs,
            dir: this.dir,
            ref: `refs/tags/${name}`,
          });
          return { name, oid };
        } catch (err) {
          console.warn(`[GitRepo] failed to resolve tag "${name}":`, err);
          return null;
        }
      }),
    );

    return results.filter((t): t is TagInfo => t !== null);
  }

  /**
   * Tags com o OID do COMMIT alvo. Tags anotadas apontam para um objeto
   * tag; aqui elas são "descascadas" até o commit, que é o que o commit
   * graph precisa para posicionar o rótulo.
   */
  async listTagTargets(cache?: object): Promise<TagInfo[]> {
    const tags = await this.listTags();
    // Uma de cada vez: em paralelo, cada leitura recarregaria o packfile.
    const targets: TagInfo[] = [];
    for (const tag of tags) {
      targets.push({ name: tag.name, oid: await this.peelTag(tag.oid, cache) });
    }
    return targets;
  }

  private async peelTag(oid: string, cache?: object): Promise<string> {
    try {
      const { tag } = await git.readTag({ fs: this.fs, dir: this.dir, oid, cache });
      return this.peelTag(tag.object, cache);
    } catch {
      return oid; // já é um commit (tag leve)
    }
  }

  /**
   * Cria uma tag local. Dois caminhos distintos, porque o isomorphic-git
   * não unifica:
   *
   *  - lightweight: só um ref em `refs/tags/<nome>` apontando pro commit.
   *    Feito com `resolveRef` + `writeRef` — `git.tag()` NÃO faz lightweight.
   *
   *  - annotated: cria um OBJETO tag no repositório (autor, data, mensagem)
   *    que aponta pro commit. Feito com `git.tag({ ref, object, message, tagger })`.
   *    Atenção à inversão de nomes da API: `ref` é o NOME da tag e `object`
   *    é o COMMIT alvo (não confundir com `options.ref` daqui, que é o
   *    commit alvo).
   *
   * O parâmetro `ref` daqui sempre se refere ao COMMIT alvo (default "HEAD").
   */
  async createTag(options: {
    name: string;
    ref?: string;
    annotated?: boolean;
    message?: string;
    tagger?: GitAuthor;
  }): Promise<void> {
    const targetRef = options.ref ?? "HEAD";

    if (options.annotated) {
      if (!options.message) {
        throw new Error("Annotated tag requires a message.");
      }
      // git.tag() só cria o ref (lightweight) e ignora mensagem/autor;
      // tag anotada precisa de annotatedTag().
      await git.annotatedTag({
        fs: this.fs,
        dir: this.dir,
        ref: options.name, // nome da tag (a API do git chama isso de "ref")
        object: targetRef, // commit alvo
        message: options.message,
        tagger: options.tagger,
      });
      return;
    }

    // Lightweight: resolve o commit e escreve o ref direto.
    const oid = await git.resolveRef({
      fs: this.fs,
      dir: this.dir,
      ref: targetRef,
    });
    await git.writeRef({
      fs: this.fs,
      dir: this.dir,
      ref: `refs/tags/${options.name}`,
      value: oid,
      force: false,
    });
  }

  /**
   * Deleta uma tag local. `git.deleteRef` é a primitiva certa — o
   * isomorphic-git não expõe `deleteTag` (só `deleteBranch`, que é
   * específico de branch).
   */
  async deleteTag(name: string): Promise<void> {
    await git.deleteRef({
      fs: this.fs,
      dir: this.dir,
      ref: `refs/tags/${name}`,
    });
  }

  // ==========================================================
  // Remoto (push / pull) — precisam de http client e, em geral,
  // de um CORS proxy pra falar com GitHub/GitLab a partir do browser.
  // https://isomorphic-git.org/docs/en/http
  // em main.ts config settings
  // ==========================================================

  /**
   * Aviso único (uma vez por instância) quando push/pull é chamado sem
   * corsProxy configurado. Sem proxy, o browser bloqueia por CORS antes
   * mesmo de chegar no servidor — o erro que volta é genérico e confuso,
   * então damos o contexto certo no console pra poupar tempo de debug.
   * Não lança: deixa a chamada seguir, porque em alguns hosts (self-hosted
   * com CORS liberado) pode funcionar mesmo sem proxy.
   */
  private warnIfNoProxy(operation: string): void {
    if (this.corsProxy || this.warnedAboutMissingProxy) return;
    this.warnedAboutMissingProxy = true;
    console.warn(
      `[GitRepo] ${operation}() called without corsProxy configured. ` +
        `Against GitHub/GitLab this usually fails with an opaque CORS error. ` +
        `Configure options.corsProxy in the GitRepo constructor (e.g. via settings).`,
    );
  }

  /**
   * uma branch específica; sem ele, empurra a branch atual. `credentials`
   * Envia commits locais pro remoto (default "origin"). `ref` limita a
   * é opcional — sem ela, o isomorphic-git tenta acessar repositórios
   * públicos (ou falha no onAuth do host). Requer corsProxy pra hosts
   * com CORS fechado.
   */
  async push(options: {
    remote?: string;
    ref?: string;
    credentials?: AuthCredentials;
  }): Promise<void> {
    this.warnIfNoProxy("push");
    await git.push({
      fs: this.fs,
      http,
      dir: this.dir,
      remote: options.remote ?? "origin",
      ref: options.ref,
      corsProxy: this.corsProxy,
      onAuth: options.credentials ? () => options.credentials! : undefined,
    });
  }

  /**
   * Baixa e faz merge dos commits do remoto (default "origin"). `author`
   * é obrigatório porque, se o pull gerar um merge commit, ele precisa
   * saber quem assinar. `credentials` e corsProxy têm as mesmas
   * ressalvas de push(). Pode gerar conflito — o erro sobe pro caller
   * tratar (não fazemos merge automático aqui).
   */
  async pull(options: {
    remote?: string;
    ref?: string;
    author: GitAuthor;
    credentials?: AuthCredentials;
  }): Promise<void> {
    this.warnIfNoProxy("pull");
    await git.pull({
      fs: this.fs,
      http,
      dir: this.dir,
      remote: options.remote ?? "origin",
      ref: options.ref,
      author: options.author,
      corsProxy: this.corsProxy,
      onAuth: options.credentials ? () => options.credentials! : undefined,
    });
  }

  // ==========================================================
  // Config (user.name / user.email) — usado pela tile de Configurações
  // ==========================================================

  /**
   * Lê o autor configurado no .git/config local. Retorna null se FALTAR
   * qualquer um dos dois campos — ou seja, um repo com só user.name
   * configurado também devolve null. Se um dia precisar expor configs
   * parciais, mudar aqui pra devolver o que existir.
   */
  async getAuthor(): Promise<GitAuthor | null> {
    const name = await git.getConfig({
      fs: this.fs,
      dir: this.dir,
      path: "user.name",
    });
    const email = await git.getConfig({
      fs: this.fs,
      dir: this.dir,
      path: "user.email",
    });
    if (!name || !email) return null;
    return { name, email };
  }

  /**
   * Grava user.name e user.email no .git/config local (não global).
   * Duas escritas separadas — se a segunda falhar, a primeira já ficou.
   */
  
  /** Grava só um dos dois campos do autor no .git/config local. */
  async setAuthorField(field: "name" | "email", value: string): Promise<void> {
    await git.setConfig({ fs: this.fs, dir: this.dir, path: `user.${field}`, value });
  }

  async setAuthor(author: GitAuthor): Promise<void> {
    await git.setConfig({
      fs: this.fs,
      dir: this.dir,
      path: "user.name",
      value: author.name,
    });
    await git.setConfig({
      fs: this.fs,
      dir: this.dir,
      path: "user.email",
      value: author.email,
    });
  }

  /**
   * Deleta uma branch local (apenas se não for a branch atual — o
   * isomorphic-git rejeita deletar a HEAD, o que é o comportamento certo).
   */
  /** true se os commits da branch já estão no HEAD (apagar não perde nada). */
  async isMergedIntoHead(branchName: string): Promise<boolean> {
    const base = { fs: this.fs, dir: this.dir };
    const tip = await git.resolveRef({ ...base, ref: `refs/heads/${branchName}` });
    const head = await git.resolveRef({ ...base, ref: "HEAD" });
    return (
      head === tip ||
      (await git.isDescendent({ ...base, oid: head, ancestor: tip, depth: -1 }))
    );
  }

  async deleteBranch(branchName: string): Promise<void> {
    await git.deleteBranch({ fs: this.fs, dir: this.dir, ref: branchName });
  }

  // ==========================================================
  // Remotes — só a parte local/sem rede por enquanto (list/add/
  // delete só edita `.git/config`). push()/pull() acima já existem
  // e já aceitam corsProxy, mas fetch/push/pull de verdade contra um
  // host real (GitHub etc.) esbarra em CORS do lado do servidor — não
  // é algo que o app resolve sozinho sem um proxy configurado. Fica
  // pro próximo passo, com UI de credenciais.
  // ==========================================================

  /** Lista os remotes configurados no .git/config (nome + url). */
  async listRemotes(): Promise<RemoteInfo[]> {
    return git.listRemotes({ fs: this.fs, dir: this.dir });
  }

  /**
   * Adiciona um remote novo ao .git/config.
   */
  async addRemote(remote: string, url: string): Promise<void> {
    // Sem `force`: se o remote já existir, isomorphic-git rejeita com
    // AlreadyExistsError (mesmo código que já tratamos pra tag/branch
    // em gitErrors.ts) em vez de sobrescrever silenciosamente.
    await git.addRemote({ fs: this.fs, dir: this.dir, remote, url });
  }

  /** Remove um remote do .git/config. Não afeta commits locais. */
  async deleteRemote(remote: string): Promise<void> {
    await git.deleteRemote({ fs: this.fs, dir: this.dir, remote });
  }

  // ==========================================================
  // Stash — via git.stash() nativo do isomorphic-git (documentado como
  // suportando só arquivos rastreados/objetos soltos, sem packed objects
  // — não deve ser um problema aqui, já que o plugin nunca empacota).
  // ==========================================================

  /** Lista os stashes, do mais recente (index 0) pro mais antigo. */
  async listStashes(): Promise<StashEntry[]> {
    const raw = await git.stash({ fs: this.fs, dir: this.dir, op: "list" });
    // A doc do isomorphic-git não deixa 100% claro o formato de retorno
    // de op:"list" (a assinatura genérica do método diz
    // `Promise<string | void>`, só "create" tem retorno documentado com
    // clareza — o hash do commit). Trata os dois formatos plausíveis em
    // vez de assumir um só e quebrar se vier diferente.
    const lines: string[] = Array.isArray(raw)
      ? raw
      : typeof raw === "string"
        ? raw.split("\n").filter((line) => line.trim().length > 0)
        : [];
    return lines.map((label, index) => ({ index, label }));
  }

  /**
   * Ainda não implementado: isomorphic-git não tem "stash show" direto.
   * Uma forma seria resolver o commit do stash e listar a tree. Deixado
   * de fora por enquanto pra não complicar — sempre retorna [].
   */
  async stashShowFiles(refIdx: number): Promise<string[]> {
    return [];
  }

  /**
   * Guarda as mudanças atuais (workdir + index) num stash novo.
   * `message` é opcional e vira o sufixo da label ("WIP on main: <msg>").
   */
  async stashPush(message?: string): Promise<void> {
    await git.stash({ fs: this.fs, dir: this.dir, op: "push", message });
  }

  /** Aplica o stash em `refIdx` sem removê-lo da lista. */
  async stashApply(refIdx: number): Promise<void> {
    await git.stash({ fs: this.fs, dir: this.dir, op: "apply", refIdx });
  }

  /** Aplica o stash em `refIdx` e remove da lista (o mais comum). */
  async stashPop(refIdx: number): Promise<void> {
    await git.stash({ fs: this.fs, dir: this.dir, op: "pop", refIdx });
  }

  /** Remove o stash em `refIdx` sem aplicar. */
  async stashDrop(refIdx: number): Promise<void> {
    await git.stash({ fs: this.fs, dir: this.dir, op: "drop", refIdx });
  }

  // Só no Git nativo (ver nativeGit.ts): o isomorphic-git não tem revert.
  async revertCommit(_oid: string, _committer: GitAuthor): Promise<void> {
    throw new Error("Revert is only available in terminal folders.");
  }

  // Merge com resolução manual: só no Git nativo (ver nativeGit.ts).
  async mergeState(): Promise<{ conflicts: string[]; cherryPick?: boolean; rebase?: boolean } | null> {
    return null;
  }

  async startCherryPick(_oid: string, _author: GitAuthor): Promise<string> {
    throw new Error("Conflict resolution is only available in terminal folders.");
  }

  async startRebase(_target: string, _author: GitAuthor): Promise<string> {
    throw new Error("Conflict resolution is only available in terminal folders.");
  }

  async skipRebase(_author: GitAuthor): Promise<string> {
    throw new Error("Conflict resolution is only available in terminal folders.");
  }

  async startMerge(_theirs: string, _author: GitAuthor): Promise<string> {
    throw new Error("Conflict resolution is only available in terminal folders.");
  }

  async markResolved(_filepath: string): Promise<void> {
    throw new Error("Conflict resolution is only available in terminal folders.");
  }

  async continueMerge(_author: GitAuthor): Promise<string> {
    throw new Error("Conflict resolution is only available in terminal folders.");
  }

  async abortMerge(): Promise<void> {
    throw new Error("Conflict resolution is only available in terminal folders.");
  }
}
// Nas pastas do terminal, troca o isomorphic-git pelo Git real (ver nativeGit.ts).
installNativeGit(GitRepo);

// Toda operação que altera o repositório trava a troca de projeto (ver busy.ts).
const MUTATIONS: (keyof GitRepo)[] = [
  "initRepository", "checkoutBranch", "mergeInto", "cherryPickCommit", "rebaseOnto", "revertCommit", "startMerge", "startRebase", "skipRebase", "startCherryPick", "markResolved", "continueMerge", "abortMerge",
  "fastForward", "createBranch", "deleteBranch", "add", "addAll", "unstage", "remove",
  "discardChanges", "commit", "amend", "createTag", "deleteTag", "push", "pull",
  "setAuthor", "addRemote", "deleteRemote", "stashPush", "stashApply", "stashPop",
  "stashDrop",
];
type Method = (...args: unknown[]) => Promise<unknown>;
const proto = GitRepo.prototype as unknown as Record<string, Method>;
for (const name of MUTATIONS) {
  const original = proto[name];
  proto[name] = function (this: GitRepo, ...args: unknown[]) {
    return track(() => original.apply(this, args));
  };
}
