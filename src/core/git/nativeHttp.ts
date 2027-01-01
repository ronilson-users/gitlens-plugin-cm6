// core/git/nativeHttp.ts
//
// Cliente HTTP do isomorphic-git sobre o cordova-plugin-advanced-http, que
// faz a requisição fora do WebView e por isso não sofre com CORS.
// Ver docs/plano-fetch-pull-push.md.

import type { HttpClient } from "isomorphic-git";

/** Segundos. Folga para packfiles grandes em rede móvel. */
const TIMEOUT = 120;

export interface NativeResponse {
  status: number;
  url?: string;
  headers?: Record<string, string>;
  data?: ArrayBuffer;
  /** Preenchido quando o status não é de sucesso. */
  error?: string;
}

export interface NativeHttpPlugin {
  sendRequest(
    url: string,
    options: Record<string, unknown>,
    success: (res: NativeResponse) => void,
    failure: (res: NativeResponse) => void,
  ): void;
}

function findPlugin(): NativeHttpPlugin | undefined {
  return (globalThis as { cordova?: { plugin?: { http?: NativeHttpPlugin } } })
    .cordova?.plugin?.http;
}

async function collect(
  body: AsyncIterableIterator<Uint8Array> | Uint8Array[],
): Promise<Uint8Array> {
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of body) {
    chunks.push(chunk);
    size += chunk.length;
  }
  const all = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    all.set(chunk, offset);
    offset += chunk.length;
  }
  return all;
}

async function* once(data: Uint8Array): AsyncIterableIterator<Uint8Array> {
  yield data;
}

export function createNativeHttp(
  plugin: NativeHttpPlugin | undefined = findPlugin(),
): HttpClient {
  return {
    async request({ url, method = "GET", headers = {}, body }) {
      if (!plugin) {
        throw new Error("Native HTTP plugin is not available in this Acode.");
      }

      const options: Record<string, unknown> = {
        method: method.toLowerCase(),
        headers,
        responseType: "arraybuffer",
        timeout: TIMEOUT,
      };
      // Um redirecionamento não pode levar o token para outro host.
      if (Object.keys(headers).some((h) => h.toLowerCase() === "authorization")) {
        options.followRedirect = false;
      }
      if (body) {
        options.serializer = "raw";
        options.data = await collect(body);
      }

      const res = await new Promise<NativeResponse>((resolve, reject) => {
        plugin.sendRequest(url, options, resolve, (failure) => {
          // Status HTTP (401, 404...) segue para o isomorphic-git tratar.
          if (failure.status >= 100) resolve(failure);
          // Negativo = rede/tempo esgotado. Sem URL nem cabeçalhos no erro.
          else reject(new Error(`Network failure (code ${failure.status}).`));
        });
      });

      const data = res.data
        ? new Uint8Array(res.data)
        : new TextEncoder().encode(res.error ?? "");

      return {
        url: res.url ?? url,
        method,
        statusCode: res.status,
        statusMessage: String(res.status),
        headers: res.headers ?? {},
        body: once(data),
      };
    },
  };
}
