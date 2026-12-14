// ui/CommitGraph/diff.ts
//
// Diff por linhas (LCS), sem DOM. Suficiente pra ver as mudanças de um
// arquivo na tela do celular.

export interface DiffLine {
  type: " " | "+" | "-" | "gap";
  text: string;
}

/** Limite da tabela LCS, pra não travar o WebView em arquivos enormes. */
const MAX_CELLS = 2_000_000;

function splitLines(text: string): string[] {
  if (text === "") return [];
  const lines = text.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  return lines;
}

/** Devolve null quando a parte alterada é grande demais pra comparar. */
export function diffLines(before: string, after: string): DiffLine[] | null {
  const a = splitLines(before);
  const b = splitLines(after);

  // Tira o começo e o fim iguais: a tabela só cobre o miolo alterado.
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start++;
  let end = 0;
  while (
    end < a.length - start &&
    end < b.length - start &&
    a[a.length - 1 - end] === b[b.length - 1 - end]
  ) {
    end++;
  }

  const x = a.slice(start, a.length - end);
  const y = b.slice(start, b.length - end);
  const w = y.length + 1;
  if ((x.length + 1) * w > MAX_CELLS) return null;

  // lcs[i*w+j] = tamanho da maior subsequência comum de x[i..] e y[j..]
  const lcs = new Uint32Array((x.length + 1) * w);
  for (let i = x.length - 1; i >= 0; i--) {
    for (let j = y.length - 1; j >= 0; j--) {
      lcs[i * w + j] =
        x[i] === y[j]
          ? lcs[(i + 1) * w + j + 1] + 1
          : Math.max(lcs[(i + 1) * w + j], lcs[i * w + j + 1]);
    }
  }

  const same = (text: string): DiffLine => ({ type: " ", text });
  const result: DiffLine[] = a.slice(0, start).map(same);
  let i = 0;
  let j = 0;
  while (i < x.length || j < y.length) {
    if (i < x.length && j < y.length && x[i] === y[j]) {
      result.push(same(x[i]));
      i++;
      j++;
    } else if (i < x.length && (j === y.length || lcs[(i + 1) * w + j] >= lcs[i * w + j + 1])) {
      result.push({ type: "-", text: x[i++] });
    } else {
      result.push({ type: "+", text: y[j++] });
    }
  }
  return result.concat(a.slice(a.length - end).map(same));
}

/** Mantém só as mudanças e `context` linhas em volta; o resto vira "gap". */
export function collapseContext(lines: DiffLine[], context = 3): DiffLine[] {
  const keep = new Array<boolean>(lines.length).fill(false);
  lines.forEach((line, i) => {
    if (line.type === " ") return;
    for (let k = Math.max(0, i - context); k <= Math.min(lines.length - 1, i + context); k++) {
      keep[k] = true;
    }
  });

  const result: DiffLine[] = [];
  lines.forEach((line, i) => {
    if (keep[i]) result.push(line);
    else if (result[result.length - 1]?.type !== "gap") result.push({ type: "gap", text: "⋯" });
  });
  return result;
}
