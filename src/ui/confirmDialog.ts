// ui/confirmDialog.ts
//
// Diálogo de confirmação do Acode no lugar do window.confirm.

/** true = o usuário confirmou. */
export function askConfirm(title: string, message: string): Promise<boolean> {
  // A mensagem leva nomes de arquivo e URLs: sem < > não vira HTML.
  const safe = message.replace(/</g, "‹").replace(/>/g, "›");
  return acode.require("confirm")(title, safe);
}
