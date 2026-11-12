// ui/Loading.ts
//
// Estado de loading da sidebar: spinner + mensagem opcional.
// Usado enquanto o RepoWatcher decide qual dos estados finais
// (no-folder / multiple-folders / not-a-repo / ready) se aplica —
// por exemplo, logo no boot do plugin e logo após o clique em
// "Iniciar repositório Git", enquanto o fs check do .git roda.
//
// Uso:
//   container.appendChild(createLoading("Verificando repositório..."));

export function createLoading(message: string = "Carregando..."): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.className = "gl-loading";

  const spinner = document.createElement("span");
  spinner.className = "gl-loading__spinner";
  spinner.setAttribute("aria-hidden", "true");
  wrapper.appendChild(spinner);

  const text = document.createElement("p");
  text.className = "gl-loading__text";
  text.textContent = message;
  wrapper.appendChild(text);

  return wrapper;
}
