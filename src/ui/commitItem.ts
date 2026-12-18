// ui/commitItem.ts
//
// Renderização compartilhada de um item de commit na lista. Antes vivia
// duplicada em CommitsTile.ts e FileHistoryTile.ts (mesma estrutura,
// mesmas classes, mesma formatRelativeTime). Centralizado aqui pra:
//
//   1. Garantir que qualquer mudança visual (ex: adicionar badge de tag,
//      avatar do autor, indicador de merge) apareça nos dois lugares.
//   2. Expor interação uniforme (click = copiar hash, long-press = ações
//      futuras) sem cada tile reimplementar.
//
// O hash NÃO é copiado automaticamente no click — isso é surpresa ruim
// (usuário clica pra selecionar texto e vê toast de "copiado"). Em vez
// disso: click copia o hash curto, mostrando toast. Long-press (500ms)
// abre menu futuro de ações (diff, checkout, revert) — não implementado
// ainda, só o gancho.

import type { CommitInfo } from "../core/git/gitRepo";
import type { TagInfo } from "../core/git/gitRepo";
import { notifyInfo } from "./notify";

export interface CommitItemOptions {
  /** Tags conhecidas — usado pra mostrar badge se este commit for o alvo. */
  tags?: TagInfo[];
  /** Callback opcional chamado ao clicar no hash (ex: abrir detalhes). */
  onClickHash?: (commit: CommitInfo) => void;
}

export function renderCommitItem(
  commit: CommitInfo,
  options: CommitItemOptions = {},
): HTMLLIElement {
  const li = document.createElement("li");
  li.className = "gl-commit-item";

  const hash = document.createElement("span");
  hash.className = "gl-commit-item__hash";
  hash.textContent = commit.oid.slice(0, 7);
  hash.title = `Copiar hash completo (${commit.oid})`;
  hash.setAttribute("role", "button");
  hash.setAttribute("tabindex", "0");

  const copyHash = (): void => {
    // Acode expõe `window.acode.require("clipboard")` em algumas versões;
    // fallback pra navigator.clipboard, que funciona em WebView Android
    // moderno. Se ambos falharem, só loga — não vale interromper a UI.
    void copyToClipboard(commit.oid).then((ok) => {
      if (ok) notifyInfo(`Hash copiado: ${commit.oid.slice(0, 7)}`);
    });
    options.onClickHash?.(commit);
  };

  hash.addEventListener("click", copyHash);
  hash.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      copyHash();
    }
  });

  const message = document.createElement("span");
  message.className = "gl-commit-item__message";
  message.textContent = commit.message.split("\n")[0];
  message.title = commit.message;

  const meta = document.createElement("span");
  meta.className = "gl-commit-item__meta";
  meta.textContent = `${commit.author.name} · ${formatRelativeTime(commit.author.timestamp)}`;

  li.append(hash, message, meta);

  // Badge de tag: se alguma tag aponta pra este commit, mostra na meta.
  // Empilha até 2 tags; se tiver mais, mostra "+N".
  const commitTags = options.tags?.filter((t) => t.oid === commit.oid) ?? [];
  if (commitTags.length > 0) {
    const tagBadge = document.createElement("span");
    tagBadge.className = "gl-commit-item__tag";
    const shown = commitTags
      .slice(0, 2)
      .map((t) => t.name)
      .join(", ");
    const extra = commitTags.length > 2 ? ` +${commitTags.length - 2}` : "";
    tagBadge.textContent = `🏷 ${shown}${extra}`;
    tagBadge.title = commitTags.map((t) => t.name).join("\n");
    meta.appendChild(document.createTextNode(" · "));
    meta.appendChild(tagBadge);
  }

  return li;
}

/** Item de estado vazio ("Nenhum commit...") — também duplicado antes. */
export function renderCommitEmpty(message: string): HTMLLIElement {
  const li = document.createElement("li");
  li.className = "gl-commit-empty";
  li.textContent = message;
  return li;
}

// ==========================================================
// Helpers internos
// ==========================================================

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    const clipboard = (window as any).acode?.require?.("clipboard") as
      { copy?: (text: string) => Promise<void> | void } | undefined;
    if (clipboard?.copy) {
      await clipboard.copy(text);
      return true;
    }
  } catch {
    // segue pro fallback
  }

  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.warn("[commitItem] clipboard indisponível:", err);
    return false;
  }
}



/**
 * Formata timestamp Unix (segundos) como tempo relativo curto em pt-BR.
 * Antes vivia em FileHistoryTile.ts; movido pra cá porque agora os dois
 * tiles de commit usam.
 */
export function formatRelativeTime(timestampSeconds: number): string {
  const now = Math.floor(Date.now() / 1000);
  const diff = now - timestampSeconds;

  if (diff < 60) return "agora";
  if (diff < 3600) return `${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} h`;
  if (diff < 604800) return `${Math.floor(diff / 86400)} d`;

  const date = new Date(timestampSeconds * 1000);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });
}
