// watchers/HeadWatcher.ts
//
// Poll leve em cima de .git/HEAD pra detectar trocas de branch feitas
// FORA do plugin (ex.: `git switch` num terminal AcodeX, ou qualquer
// outro app mexendo no mesmo repo). O Acode não expõe um fs.watch de
// verdade pra pastas SAF, então não dá pra reagir via evento nativo —
// a saída é ler esse arquivo (uma linha só, ex. "ref: refs/heads/dev")
// de tempos em tempos e comparar com o valor anterior.
//
// O polling só deve rodar enquanto a sidebar do plugin estiver
// visível — quem controla isso é quem instancia esta classe (ver
// Sidebar.ts + main.ts), via start()/stop()/tick(). A SideBarApps API
// do Acode só expõe "onSelected" (abriu), sem contraparte de
// "fechou"; por isso o start/stop de fato é decidido observando a
// visibilidade do container (IntersectionObserver em main.ts), não
// por um evento do Acode.

import { Store } from "../state/Store";
import { GitRepo } from "../git/gitRepo";

export class HeadWatcher {
  /** Conteúdo cru de .git/HEAD. null enquanto não leu ainda (ou erro de leitura). */
  readonly store: Store<string | null>;

  private timer: ReturnType<typeof setInterval> | null = null;
  private lastRef: string | null = null;
  private lastIndex: string | null = null;
  private inFlight = false;

  constructor(
    private readonly repo: GitRepo,
    private readonly intervalMs: number = 2500,
  ) {
    this.store = new Store<string | null>(null);
  }

  /** Começa a pollar. Idempotente — chamar de novo com o timer já rodando não faz nada. */
  start(): void {
    if (this.timer) return;
    void this.tick();
    this.timer = setInterval(() => void this.tick(), this.intervalMs);
  }

  stop(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  /**
   * Lê HEAD, hash do commit e checksum do index agora, fora do intervalo do
   * polling. O store só muda se algum deles mudou: pega checkout, commit e
   * add feitos no terminal. Ignora chamadas sobrepostas.
   */
  async tick(): Promise<void> {
    if (this.inFlight) return;
    this.inFlight = true;
    try {
      const head = await this.repo.readHeadRaw();
      const oid = await this.repo.readHeadOid();
      const index = await this.repo.readIndexSignature();
      const ref = `${head}|${oid}`;
      if (ref !== this.lastRef || index !== this.lastIndex) {
        this.lastRef = ref;
        this.lastIndex = index;
        this.store.set(`${ref}|${index}`);
      }
    } finally {
      this.inFlight = false;
    }
  }

  /**
   * Aceita o index atual sem notificar. Chamado depois que o próprio plugin
   * lê ou altera o index (status/add/reset), para não recarregar em loop.
   */
  async resyncIndex(): Promise<void> {
    this.lastIndex = await this.repo.readIndexSignature();
  }

  destroy(): void {
    this.stop();
  }
}
