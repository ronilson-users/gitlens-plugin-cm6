// ui/CommitsGraphPage.ts
//
// Página "Commits Graph" (Editor Components > Page do Acode), usada pelo plugin
// GitLens para mostrar conteúdo fora da sidebar — log completo, detalhes
// de um commit, diff em tela cheia, etc.
//
// Referência: https://docs.acode.app/docs/editor-components/page

import type { GitRepo } from "../core/git/gitRepo";
import { createCommitGraphView } from "./CommitGraph/commitGraphView";

// -----------------------------------------------------------------
// Tipagem mínima da API `page`/`actionStack` do Acode. Se o projeto já
// tiver essas interfaces em globals.d.ts, remova as duplicatas daqui
// e importe de lá.
// -----------------------------------------------------------------
interface AcodePage {
	body: HTMLElement;
	header: HTMLElement;
	innerHTML: string;
	textContent: string;
	lead?: HTMLElement;
	appendBody(...elements: HTMLElement[]): void;
	appendOuter(...elements: HTMLElement[]): void;
	on(event: string, callback: (...args: unknown[]) => void): void;
	off(event: string, callback: (...args: unknown[]) => void): void;
	setTitle(title: string): void;
	hide(): void;
	show?: () => void;
}

interface AcodePageOptions {
	lead?: HTMLElement;
	tail?: HTMLElement;
}

type AcodePageFactory = (title: string, options?: AcodePageOptions) => AcodePage;

interface ActionStackEntry {
	id: string;
	action: () => void;
}

interface ActionStack {
	push(entry: ActionStackEntry): void;
	remove(id: string): void;
	pop(): void;
}

const ACTION_STACK_ID = "commits-graph-page";

export interface CommitsGraphPage {
	page: AcodePage;
	open: () => void;
	close: () => void;
}

/**
 * Cria a página do GitLens e devolve `open`/`close`. A instância é
 * montada uma única vez; `open()` apenas a exibe (e empilha o botão
 * "voltar" do Android via actionStack), `close()` a esconde.
 */
   // corrigido botao voltar

export function createCommitsGraphPage(
  getRepo: () => GitRepo | null,
): CommitsGraphPage {
  const pageFactory = acode.require("page") as unknown as AcodePageFactory;
  const actionStack = acode.require("actionStack") as ActionStack;

  let isOpen = false;
  let acodePage: AcodePage; // precisa ser declarado antes do backButton

  const backButton = tag("span", {
    className: "icon  arrow_back",
    dataset: { action: "back-btn" },
    onclick: () => close(), // <-- era settingsPage.hide()
  });

  acodePage = pageFactory("Commits Graph", { lead: backButton });

  const body = tag("div", { className: "commits-graph-page__body scroll" });
  body.style.cssText = "height:100%;overflow-y:auto;";
  acodePage.appendBody(body);
  const graph = createCommitGraphView(body);

  function open(): void {
    if (isOpen) return;
    isOpen = true;
    actionStack.push({ id: ACTION_STACK_ID, action: close });
    app.append(acodePage as unknown as Node);
    graph.load(getRepo()).catch((e) => console.error("[GitLens] load:", e));
  }

  function close(): void {
    if (!isOpen) return;
    isOpen = false;
    actionStack.remove(ACTION_STACK_ID);
    acodePage.hide();
    // Se a Page expor remove()/el, use para tirar do DOM:
    // (acodePage as any).remove?.();
    // ou: (acodePage as any).el?.remove?.();
  }

  return { page: acodePage, open, close };
}
