/// <reference types="vitest" />
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // O teste usa `localStorage` global (é assim que RepoWatcher/pathToUri
    // trocam a raiz do projeto) — precisa de um DOM simulado. Node >=20
    // tem localStorage experimental embutido, mas não é garantido em toda
    // versão/flag; jsdom deixa isso estável e explícito.
    environment: "jsdom",

    // Cada teste que mexe em módulos com estado de topo (PromiseFs.ts faz
    // `const fileSystem = acode.require('fsOperation')` na importação) usa
    // vi.resetModules() + import() dinâmico pra pegar uma instância nova
    // com o mock certo — não precisa de isolate extra além do padrão.
    // Pasta real do projeto é "__teste__" (singular) — ex: src/Fs/__teste__/.
    // Se um dia padronizar pra "__tests__" (plural, mais comum em outros
    // projetos JS), é só ajustar aqui também.
    // include: ["src/**/__teste__/**/*.test.ts"],
  include: ["src/**/__teste__/**/*.test.ts", "src/**/__test__/**/*.test.ts"],
    restoreMocks: true,
    clearMocks: true,
  },
});
