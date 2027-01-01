import { describe, expect, it } from "vitest";
import {
  createNativeHttp,
  type NativeHttpPlugin,
  type NativeResponse,
} from "../nativeHttp";

function fake(res: NativeResponse, ok = true) {
  const calls: { url: string; options: Record<string, unknown> }[] = [];
  const plugin: NativeHttpPlugin = {
    sendRequest(url, options, success, failure) {
      calls.push({ url, options });
      (ok ? success : failure)(res);
    },
  };
  return { http: createNativeHttp(plugin), calls };
}

async function read(body?: AsyncIterableIterator<Uint8Array>) {
  const out: number[] = [];
  for await (const chunk of body!) out.push(...chunk);
  return out;
}

const url = "https://github.com/u/r.git/git-upload-pack";

describe("createNativeHttp", () => {
  it("envia o corpo binário junto e devolve o binário", async () => {
    const { http, calls } = fake({
      status: 200,
      data: new Uint8Array([9, 0, 255]).buffer,
    });
    const res = await http.request({
      url,
      method: "POST",
      headers: { "content-type": "application/x-git-upload-pack-request" },
      body: [new Uint8Array([1, 2]), new Uint8Array([3])] as never,
    });

    expect(calls[0].options).toMatchObject({
      method: "post",
      serializer: "raw",
      responseType: "arraybuffer",
      headers: { "content-type": "application/x-git-upload-pack-request" },
    });
    expect(calls[0].options.data).toEqual(new Uint8Array([1, 2, 3]));
    expect(res.statusCode).toBe(200);
    expect(await read(res.body)).toEqual([9, 0, 255]);
  });

  it("com token não segue redirecionamento", async () => {
    const { http, calls } = fake({ status: 200 });
    await http.request({ url, headers: { Authorization: "Basic x" } });
    await http.request({ url });
    expect(calls[0].options.followRedirect).toBe(false);
    expect(calls[1].options).not.toHaveProperty("followRedirect");
  });

  it("GET não manda corpo", async () => {
    const { http, calls } = fake({ status: 200 });
    await http.request({ url });
    expect(calls[0].options.method).toBe("get");
    expect(calls[0].options).not.toHaveProperty("data");
  });

  it("erro HTTP vira resposta, para o git pedir login", async () => {
    const { http } = fake({ status: 401, error: "no" }, false);
    const res = await http.request({ url });
    expect(res.statusCode).toBe(401);
    expect(await read(res.body)).toEqual([110, 111]);
  });

  it("falha de rede lança sem expor a URL", async () => {
    const { http } = fake({ status: -4, error: "timeout " + url }, false);
    await expect(http.request({ url })).rejects.toThrow(
      /^Network failure \(code -4\)\.$/,
    );
  });

  it("sem o plugin, explica", async () => {
    await expect(createNativeHttp(undefined).request({ url })).rejects.toThrow(
      "not available",
    );
  });
});
