// state/store.ts
//
// Equivalente vanilla ao useState + re-render automático do React.
// Um "Store" guarda um valor e notifica quem estiver inscrito sempre
// que ele muda. Cada watcher (RepoWatcher, ActiveFileWatcher, etc.)
// expõe um Store; a UI (Tile, StatusBar...) chama .subscribe() e
// atualiza o DOM manualmente no callback.

export type Listener<T> = (value: T) => void;
export type Unsubscribe = () => void;

export class Store<T> {
  private value: T;
  private listeners: Set<Listener<T>> = new Set();

  constructor(initialValue: T) {
    this.value = initialValue;
  }

  get(): T {
    return this.value;
  }

  set(next: T): void {
    if (Object.is(this.value, next)) return;
    this.value = next;
    this.notify();
  }

  /**
   * Atualiza o valor com base no atual, tipo o padrão
   * setState(prev => ...) do React.
   */
  
  update(updater: (prev: T) => T): void {
    this.set(updater(this.value));
  }

  subscribe(listener: Listener<T>): Unsubscribe {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener(this.value);
    }
  }
}


