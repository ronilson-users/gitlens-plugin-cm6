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
  private lastRaw: string | null = null;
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
   * Lê .git/HEAD agora, fora do intervalo do polling — usado no
   * onSelected da SideBarApps API pra não esperar até `intervalMs`
   * quando o usuário volta pra aba do plugin depois de mexer no
   * terminal. Ignora chamadas sobrepostas (leitura anterior ainda em voo).
   */
  async tick(): Promise<void> {
    if (this.inFlight) return;
    this.inFlight = true;
    try {
      const raw = await this.repo.readHeadRaw();
      if (raw !== this.lastRaw) {
        this.lastRaw = raw;
        // Só notifica os subscribers (BranchTile, futuramente Changes/
        // Staged) quando o conteúdo realmente mudou — não a cada tick.
        this.store.set(raw);
      }
    } finally {
      this.inFlight = false;
    }
  }

  destroy(): void {
    this.stop();
  }
}
