// src/utils/tokenStore.ts
import { settingsStore } from "./settingsStore";

// Gera uma chave derivada do device — NÃO é segurança real,
// só ofuscação para não ficar em texto plano no settings.json
async function getCryptoKey(): Promise<CryptoKey> {
  const seed = navigator.userAgent + "gitlens-acode";
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey(
    "raw",
    enc.encode(seed),
    { name: "PBKDF2" },
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: enc.encode("gitlens-salt"),
      iterations: 100_000,
      hash: "SHA-256",
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

function bufToB64(buf: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(buf)));
}

function b64ToBuf(b64: string): ArrayBuffer {
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer;
}

export type TokenKey = "githubToken" | "gitlabToken";

export async function saveToken(key: TokenKey, raw: string): Promise<void> {
  if (!raw) {
    settingsStore.set(key, "");
    return;
  }
  const cryptoKey = await getCryptoKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipher = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    cryptoKey,
    new TextEncoder().encode(raw),
  );
  const packed = `${bufToB64(iv.buffer)}:${bufToB64(cipher)}`;
  settingsStore.set(key, packed);
}

export async function loadToken(key: TokenKey): Promise<string> {
  const packed = settingsStore.get(key);
  if (!packed || !packed.includes(":")) return packed || "";
  try {
    const [ivB64, cipherB64] = packed.split(":");
    const cryptoKey = await getCryptoKey();
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: new Uint8Array(b64ToBuf(ivB64)) },
      cryptoKey,
      b64ToBuf(cipherB64),
    );
    return new TextDecoder().decode(plain);
  } catch {
    return "";
  }
}