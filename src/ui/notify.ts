// ui/notify.ts
//
// Camada única de feedback pro usuário. Todo toast do plugin deveria
// passar por aqui em vez de chamar `window.toast(...)` cru espalhado
// pelas tiles — o toast nativo do Acode é só texto plano, sem cor e
// sem ícone real, então construímos o nosso (empilhável, com ícone e
// borda por tipo — ver .gl-toast* no index.scss) e erros de operações
// git já chegam traduzidos (ver gitErrors.ts) em vez de mostrar a
// mensagem técnica do isomorphic-git direto pro usuário.

import { classifyGitError } from "../core/git/gitErrors";
import { settingsStore } from "../utils/settingsStore";
import {
  ICON_SUCCESS,
  ICON_INFO,
  ICON_WARNING,
  ICON_ERROR,
} from "./icons";

type ToastKind = "success" | "info" | "warning" | "error";

const DURATION_MS: Record<ToastKind, number> = {
  success: 2500,
  info: 3000,
  warning: 3500,
  error: 4500,
};

const ICONS: Record<ToastKind, string> = {
  success: ICON_SUCCESS,
  info: ICON_INFO,
  warning: ICON_WARNING,
  error: ICON_ERROR,
};

const MAX_STACK = 3;

let stackEl: HTMLDivElement | null = null;

function getStack(): HTMLDivElement {
  if (stackEl?.isConnected) {
    // Reanexa como último filho de <body> sempre que necessário. Agora
    // que existe CommitsGraphPage (uma página em tela cheia do Acode anexada
    // em `app`, ver CommitsGraphPage.ts), se ela entrar no DOM DEPOIS do
    // nosso stack, pode cobrir os toasts visualmente mesmo com z-index
    // alto — depende do contexto de empilhamento que a page cria. Ser
    // sempre o último filho evita esse problema sem precisar saber nada
    // sobre a page em si.
    if (document.body.lastElementChild !== stackEl) {
      document.body.appendChild(stackEl);
    }
    return stackEl;
  }

  stackEl = document.createElement("div");
  stackEl.className = "gl-toast-stack";
  document.body.appendChild(stackEl);
  return stackEl;
}

// Manda o aviso para a central de notificações do Acode, onde ele fica
// registrado. false = use o toast do plugin (opção desligada, aviso de
// "warning" ou Acode sem a API, anterior à versão 954).
function register(kind: ToastKind, message: string): boolean {
  if (kind === "warning") return false;
  try {
    const app = (globalThis as any).acode;
    if (!app?.pushNotification || !settingsStore.get("enableNotifications")) return false;
    app.pushNotification("Git Scope Lens", message, { type: kind });
    return true;
  } catch (err) {
    console.warn("[notify] pushNotification failed:", err);
    return false;
  }
}

function show(kind: ToastKind, message: string): void {
  const text = message.trim() || "Operação concluída";
  if (register(kind, text)) return;
  const stack = getStack();

  // Evita empilhar toasts demais na tela ao mesmo tempo — remove o
  // mais antigo antes de entrar um novo. Limpa o timer dele também:
  // sem isso, o setTimeout do toast evictado ainda dispara mais tarde
  // e tenta animar/remover um nó já órfão — inofensivo, mas
  // desperdiçado.
  while (stack.children.length >= MAX_STACK) {
    const oldest = stack.firstElementChild as (HTMLElement & { _dismissTimer?: ReturnType<typeof setTimeout> }) | null;
    if (oldest?._dismissTimer) clearTimeout(oldest._dismissTimer);
    oldest?.remove();
  }

  const toast = document.createElement("div") as HTMLElement & {
    _dismissTimer?: ReturnType<typeof setTimeout>;
  };
  toast.className = `gl-toast gl-toast--${kind}`;
  toast.setAttribute("role", kind === "error" ? "alert" : "status");

  const icon = document.createElement("span");
  icon.className = "gl-toast__icon";
  icon.innerHTML = ICONS[kind];
  icon.setAttribute("aria-hidden", "true");

  const label = document.createElement("span");
  label.className = "gl-toast__text";
  label.textContent = text;

  toast.append(icon, label);
  stack.appendChild(toast);

  const duration = DURATION_MS[kind];
  let removed = false;
  const remove = () => {
    if (removed) return;
    removed = true;
    toast.classList.add("gl-toast--leaving");

    const finish = () => {
      toast.remove();
      if (!stack.children.length) stack.remove();
    };

    // Fallback: se a animação CSS de saída não existir/não disparar
    // (stylesheet não carregou, prefers-reduced-motion, classe
    // renomeada por engano etc.), o toast ficaria preso na tela pra
    // sempre — só sumiria à força quando o stack estourasse o
    // MAX_STACK. Um timer de segurança garante a remoção de qualquer
    // jeito, um pouco depois do tempo normal de uma transição CSS.
    const fallback = setTimeout(finish, 400);
    toast.addEventListener(
      "animationend",
      () => {
        clearTimeout(fallback);
        finish();
      },
      { once: true },
    );
  };

  toast._dismissTimer = setTimeout(remove, duration);
  // Toque no toast dispensa na hora, sem esperar o timer.
  toast.addEventListener(
    "click",
    () => {
      if (toast._dismissTimer) clearTimeout(toast._dismissTimer);
      remove();
    },
    { once: true },
  );
}

export function notifySuccess(message: string): void {
  show("success", message);
}

export function notifyInfo(message: string): void {
  show("info", message);
}

export function notifyWarning(message: string): void {
  show("warning", message);
}

export function notifyError(message: string): void {
  show("error", message);
}

export const DURATION = DURATION_MS; // Permite uso externo se necessário

/**
 * Atalho pra qualquer catch de operação git: classifica o erro (ver
 * gitErrors.ts) e já mostra a versão traduzida. Sempre loga o `.code`
 * cru no console, mesmo quando reconhecido, pra facilitar debug.
 *
 * `fallbackMessage` é opcional: só é usado quando o `.code` do erro NÃO
 * é reconhecido por classifyGitError() (ou seja, quando ele cairia no
 * "Erro do Git: <mensagem técnica crua>"). Existe pra quem chama poder
 * contextualizar ("Não foi possível criar a tag X") sem perder a
 * tradução automática nos casos que já conhecemos (ex.: AlreadyExistsError
 * continua mostrando a mensagem amigável de sempre, não o fallback).
 */
export function notifyGitError(err: unknown, fallbackMessage?: string): void {
  // Importante: passar `err` CRU pro classifyGitError, não um Error
  // reembrulhado. classifyGitError() já sabe lidar com `unknown` e
  // extrai `.code` via duck-typing — se a gente envolvesse antes com
  // `new Error(String(err))`, qualquer erro que não seja `instanceof
  // Error` (ex.: um objeto simples lançado com `.code` mas sem ser uma
  // subclasse de Error) perderia o `.code` pra sempre, e a mensagem
  // viraria `String(err)` — que pra um objeto sem toString custom dá
  // literalmente "[object Object]", pior que a mensagem original.
  const info = classifyGitError(err);

  console.error(`[git] code=${info.code ?? "desconhecido"}`, {
    originalError: err,
    parsedInfo: info,
  });

  // classifyGitError() só troca o título genérico "Erro do Git" quando
  // reconhece o `.code` (ver KNOWN_CODES em gitErrors.ts) — inclusive pra
  // um `.code` presente mas não mapeado, o fallback ali também usa esse
  // mesmo título. Então é esse título, não `info.code !== null`, que
  // indica "mensagem crua, sem tradução".
  const isRecognized = info.title !== "Erro do Git";
  notifyError(isRecognized || !fallbackMessage ? info.message : fallbackMessage);
}
