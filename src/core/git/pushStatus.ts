// core/git/pushStatus.ts
//
// Andamento do push, para a UI mostrar. Um ouvinte só (a StatusBar atual).

export type PushStatus =
  | { state: "idle" }
  | { state: "sending"; percent?: number }
  | { state: "done" }
  | { state: "error"; message: string };

let current: PushStatus = { state: "idle" };
let listener: ((status: PushStatus) => void) | null = null;

export function isPushing(): boolean {
  return current.state === "sending";
}

export function setPushStatus(status: PushStatus): void {
  current = status;
  listener?.(status);
}

/** Registra o ouvinte (substitui o anterior) e já entrega o estado atual. */
export function watchPushStatus(fn: (status: PushStatus) => void): void {
  listener = fn;
  fn(current);
}
