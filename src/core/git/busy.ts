// core/git/busy.ts
//
// Conta as operações que alteram o repositório. Enquanto houver alguma, a
// troca de projeto fica travada.

let running = 0;

export function isBusy(): boolean {
  return running > 0;
}

export async function track<T>(run: () => Promise<T>): Promise<T> {
  running++;
  try {
    return await run();
  } finally {
    running--;
  }
}
