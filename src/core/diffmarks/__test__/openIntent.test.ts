import { beforeEach, describe, expect, it } from "vitest";
import { clearOpenIntents, setOpenIntent, takeOpenIntent } from "../openIntent";

describe("openIntent", () => {
  beforeEach(() => clearOpenIntents());

  it("devolve a base combinada e só vale uma vez", () => {
    setOpenIntent("src/a.ts", "head");
    expect(takeOpenIntent("src/a.ts")).toBe("head");
    expect(takeOpenIntent("src/a.ts")).toBeNull();
  });

  it("é por arquivo", () => {
    setOpenIntent("a.ts", "index");
    expect(takeOpenIntent("b.ts")).toBeNull();
    expect(takeOpenIntent("a.ts")).toBe("index");
  });

  it("o recado mais recente do mesmo arquivo vence", () => {
    setOpenIntent("a.ts", "index");
    setOpenIntent("a.ts", "head");
    expect(takeOpenIntent("a.ts")).toBe("head");
  });

  it("expira se o arquivo demorar demais para abrir", () => {
    setOpenIntent("a.ts", "head");
    expect(takeOpenIntent("a.ts", Date.now() + 60_000)).toBeNull();
  });
});
