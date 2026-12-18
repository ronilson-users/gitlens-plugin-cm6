// core/git/scanScope.ts
//
// "Pastas fora do scan" do status (setting excludeGlobs).
//
// Por que existe: git.statusMatrix() percorre o workdir inteiro e, via SAF,
// cada arquivo custa várias chamadas IPC. Num repo sem .gitignore e com um
// node_modules grande, isso é o que faz o "Loading changes..." demorar minutos.
//
// REGRA DE SEGURANÇA (não negociável): só se poda uma pasta da raiz que não
// tenha NADA rastreado — nem no index, nem no HEAD. Se a pasta tiver um único
// arquivo rastreado (ex.: dist/main.js), ela continua no scan, senão uma
// alteração real sumiria da lista e o plugin mostraria "limpo" por engano.
//
// A poda é feita montando a lista `filepaths` do statusMatrix (que é a única
// opção dele que impede de entrar na pasta; `filter` só filtra o resultado).
// Como `filepaths` é uma lista BRANCA, a lista inclui também tudo que é
// rastreado, mesmo que já não exista no disco (arquivo apagado na raiz).

/** "node_modules, dist ,.git" -> ["node_modules", "dist"]. Só nomes simples da raiz. */
export function parseExcludedDirs(raw: string): string[] {
  const out = new Set<string>();
  for (const part of String(raw ?? "").split(/[,;\n]/)) {
    const name = part.trim().replace(/^\.\//, "").replace(/\/+$/, "");
    if (!name || name === ".git") continue; // .git o isomorphic-git já ignora
    if (/[\/\\*?\[\]]/.test(name)) continue; // sem subcaminho nem curinga
    out.add(name);
  }
  return [...out];
// eslint-disable-next-line semi
}

/** Primeiro segmento de cada caminho: ["src/a.ts", "x.md"] -> ["src", "x.md"]. */
export function topLevelNames(paths: Iterable<string>): string[] {
  const out = new Set<string>();
  for (const p of paths) {
    const first = p.split("/")[0];
    if (first) out.add(first);
  }
  return [...out];
// eslint-disable-next-line semi
}

/**
 * Devolve a lista `filepaths` para o statusMatrix, ou `undefined` quando não
 * há nada a podar (aí o scan normal roda, sem nenhuma diferença de antes).
 */
export function computeScanPaths(args: {
  rootEntries: string[]; // readdir da raiz (sem .git)
  indexTop: Iterable<string>; // nomes de 1º nível no index
  headTop: Iterable<string>; // nomes de 1º nível na árvore do HEAD
  excluded: string[];
}): string[] | undefined {
  const tracked = new Set<string>([...args.indexTop, ...args.headTop]);
  const excluded = new Set(args.excluded);
  const dropped = args.rootEntries.filter(
    (name) => excluded.has(name) && !tracked.has(name),
  );
  if (dropped.length === 0) return undefined;

  const keep = new Set<string>([...args.rootEntries, ...tracked]);
  for (const name of dropped) keep.delete(name);
  keep.delete(".git");
  return [...keep];
}
