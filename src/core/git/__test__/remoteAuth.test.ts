import { describe, expect, it, vi } from "vitest";
import { authFor, httpsHost } from "../remoteAuth";

const load = () => vi.fn(async (key: string) => `tok-${key}`);

describe("remoteAuth", () => {
  it("só aceita HTTPS", () => {
    expect(httpsHost("https://github.com/u/r.git")).toBe("github.com");
    expect(httpsHost("http://github.com/u/r.git")).toBeNull();
    expect(httpsHost("git@github.com:u/r.git")).toBeNull();
  });

  it("manda o token de cada host", async () => {
    const auth = authFor(load());
    expect(await auth.onAuth("https://github.com/u/r.git")).toEqual({
      username: "x-access-token",
      password: "tok-githubToken",
    });
    expect(await auth.onAuth("https://gitlab.com/u/r.git")).toEqual({
      username: "oauth2",
      password: "tok-gitlabToken",
    });
  });

  it.each([
    "https://github.com.evil.example/u/r.git",
    "https://evil.example/github.com/r.git",
    "http://github.com/u/r.git",
  ])("não manda token para %s", async (url) => {
    const loader = load();
    expect(await authFor(loader).onAuth(url)).toEqual({ cancel: true });
    expect(loader).not.toHaveBeenCalled();
  });

  it("sem token salvo, cancela", async () => {
    const auth = authFor(async () => "");
    expect(await auth.onAuth("https://github.com/u/r.git")).toEqual({
      cancel: true,
    });
  });
});
