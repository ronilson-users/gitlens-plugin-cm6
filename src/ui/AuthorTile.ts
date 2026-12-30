// ui/AuthorTile.ts
//
// Configuração de user.name / user.email (git author). Precisa vir
// antes do CommitTile porque git.commit() do isomorphic-git falha sem
// autor configurado — e falha com um erro técnico que não ajuda o
// usuário a entender que o problema é config faltando.
//
// Badge "!" no header enquanto não estiver configurado — feedback
// passivo, sem toast a cada abertura da sidebar.

import { Tile } from "./Tile";
import { GitRepo } from "../core/git/gitRepo";
import { notifySuccess, notifyError, notifyWarning } from "./notify";
import { ICON_AUTHOR } from "./icons";
import { settingsStore } from "../utils/settingsStore";

export interface AuthorTileHandle {
  unsubscribe: () => void;
  /** CommitTile consulta antes de habilitar o botão de commit. */
  isConfigured: () => boolean;
}

// teste

export function mountAuthorTile(
  tile: Tile,
  repo: GitRepo,
): AuthorTileHandle {
  // -------------------------------------------------------------------
  // Form
  // -------------------------------------------------------------------
  const form = document.createElement("div");
  form.className = "gl-author-form";

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "Nome (user.name)";
  nameInput.className = "gl-input gl-author-form__input";
  nameInput.autocomplete = "name";

  const emailInput = document.createElement("input");
  emailInput.type = "email";
  emailInput.placeholder = "Email (user.email)";
  emailInput.className = "gl-input gl-author-form__input";
  emailInput.autocomplete = "email";

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = "gl-btn gl-author-form__save";
  saveBtn.textContent = "Salvar";

  form.append(nameInput, emailInput, saveBtn);
  tile.setContent(form);

  // -------------------------------------------------------------------
  // Estado
  // -------------------------------------------------------------------
  let configured = false;
  let busy = false;

  /**
   * Alterna o estado visual do botão. Separado porque "disabled + texto
   * Salvando..." aparece em dois lugares (save e eventual retry) e
   * centralizar evita divergência de string.
   */
  function setBusy(value: boolean): void {
    busy = value;
    saveBtn.disabled = value;
    saveBtn.textContent = value ? "Salvando..." : "Salvar";
  }

  // -------------------------------------------------------------------
  // Load
  // -------------------------------------------------------------------
  async function load(): Promise<void> {
    try {
      const author = await repo.getAuthor();
      if (!author) {
        configured = false;
        tile.setBadge("!", "red");
        return;
      }
      nameInput.value = author.name;
      emailInput.value = author.email;
      configured = true;
      tile.setBadge(null);
      // A tela de configurações mostra o mesmo valor que está no Git.
      settingsStore.setMany({ userName: author.name, userEmail: author.email });
    } catch (err) {
      // Repo recém-criado pode não ter config ainda — não é erro fatal,
      // é o estado esperado antes do primeiro setAuthor. Só log.
      console.warn("[AuthorTile] getAuthor falhou:", err);
      configured = false;
      tile.setBadge("!", "red");
    }
  }

  // -------------------------------------------------------------------
  // Save
  // -------------------------------------------------------------------
  async function save(): Promise<void> {
    if (busy) return;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !email) {
      notifyWarning("Preencha nome e email.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      notifyWarning("Email inválido.");
      return;
    }

    // Normaliza o input com o valor trimado — se o usuário digitou
    // "  nome  ", o campo passa a refletir o que foi de fato salvo.
    // Evita a inconsistência de reabrir a sidebar e ver valor diferente
    // do que foi digitado.
    nameInput.value = name;
    emailInput.value = email;

    setBusy(true);
    try {
      await repo.setAuthor({ name, email });
      configured = true;
      tile.setBadge(null);
      settingsStore.setMany({ userName: name, userEmail: email });
      notifySuccess("Autor salvo.");
    } catch (err) {
      console.error("[AuthorTile] setAuthor falhou:", err);
      notifyError("Não foi possível salvar o autor.");
    } finally {
      setBusy(false);
    }
  }

  // -------------------------------------------------------------------
  // Wiring
  // -------------------------------------------------------------------
  saveBtn.addEventListener("click", () => void save());
  void load();

  // Autor alterado pela tela de configurações.
  const onAuthorChanged = () => void load();
  document.addEventListener("gl:author-changed", onAuthorChanged);

  return {
    /**
     * Sem listeners externos hoje — o AuthorTile só reage a eventos
     * dos próprios inputs (click no save), que são destruídos junto
     * com o DOM. O unsubscribe existe pra padronizar com os outros
     * mount* e evitar que o Sidebar precise saber que "este aqui é
     * diferente". Se um dia o form passar a ouvir algo global (ex.:
     * editorManager pra detectar config mudada fora), o cleanup vai
     * aqui — o Sidebar não precisa mudar.
     */
    unsubscribe: () => {
      document.removeEventListener("gl:author-changed", onAuthorChanged);
    },
    isConfigured: () => configured,
  };
}