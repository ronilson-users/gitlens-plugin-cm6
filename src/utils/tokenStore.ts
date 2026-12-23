// src/utils/tokenStore.ts
//
// Tokens ficam no armazenamento criptografado do plugin (ctx do Acode).
// No settings fica só a marca SAVED, para a tela saber que há um token.
import { settingsStore } from "./settingsStore";

export type TokenKey = "githubToken" | "gitlabToken";

export interface SecretStore {
  getSecret(key: string, defaultValue?: string): Promise<string>;
  setSecret(key: string, value: string): Promise<void>;
  deleteSecret(key: string): Promise<void>;
}

const SAVED = "saved";
const KEYS: TokenKey[] = ["githubToken", "gitlabToken"];

let store: SecretStore | null = null;

/** O ctx pode vir null: nesse caso nenhum token novo é salvo. */
export function setSecretStore(ctx: SecretStore | null | undefined): void {
  store = ctx ?? null;
}

/** false = não foi possível guardar (ou apagar) com segurança. */
export async function saveToken(key: TokenKey, raw: string): Promise<boolean> {
  try {
    if (!raw) {
      await store?.deleteSecret(key);
      settingsStore.set(key, "");
      return true;
    }
    if (!store) return false;
    await store.setSecret(key, raw);
    settingsStore.set(key, SAVED);
    return true;
  } catch {
    // Sem detalhes no log: o erro nativo pode conter o token.
    console.warn(`[GitLens] tokenStore: falha ao gravar ${key}`);
    return false;
  }
}

export async function loadToken(key: TokenKey): Promise<string> {
  const value = settingsStore.get(key);
  // Token antigo ainda não migrado.
  if (value && value !== SAVED) return readLegacy(value);
  if (!store) return "";
  try {
    return await store.getSecret(key, "");
  } catch {
    console.warn(`[GitLens] tokenStore: falha ao ler ${key}`);
    return "";
  }
}

/** Move tokens do formato antigo; só apaga o antigo se o novo foi salvo. */
export async function migrateTokens(): Promise<void> {
  if (!store) return;
  for (const key of KEYS) {
    const value = settingsStore.get(key);
    if (!value || value === SAVED) continue;
    const token = await readLegacy(value);
    if (token) await saveToken(key, token);
  }
}

// ----------------------------------------------------------
// Formato antigo (só leitura): AES com chave derivada do userAgent.
// ----------------------------------------------------------

async function readLegacy(packed: string): Promise<string> {
  if (!packed.includes(":")) return packed;
  try {
    const [iv, cipher] = packed.split(":").map(fromB64);
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      await legacyKey(),
      cipher,
    );
    return new TextDecoder().decode(plain);
  } catch {
    return "";
  }
}

async function legacyKey(): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const base = await crypto.subtle.importKey(
    "raw",
    enc.encode(navigator.userAgent + "gitlens-acode"),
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
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
}

function fromB64(b64: string): Uint8Array<ArrayBuffer> {
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}
