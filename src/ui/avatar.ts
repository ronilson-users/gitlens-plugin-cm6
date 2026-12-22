const AVATAR_SIZE = 40;
const PIXEL_RATIO = 2;
const NOREPLY_PATTERN = /^(?:\d+\+)?([^@]+)@users\.noreply\.github\.com$/;

const probeCache = new Map<string, Promise<string | null>>();

let photosEnabled: () => boolean = () => true;

/**
 * Círculo com as iniciais do autor, trocado pela foto assim que ela carrega.
 * Foto: avatar do GitHub (e-mail noreply) ou Gravatar. Sem foto, ficam as iniciais.
 */
export function createAvatar(
  name: string,
  email: string,
  size: number = AVATAR_SIZE,
): HTMLElement {
  const avatar = document.createElement("span");
  avatar.className = "gl-avatar";
  avatar.style.width = `${size}px`;
  avatar.style.height = `${size}px`;
  avatar.style.backgroundColor = `hsl(${hueFor(email || name)} 45% 40%)`;
  avatar.textContent = initialsOf(name);
  avatar.title = name;

  if (!photosEnabled()) return avatar;

  void resolveAvatar(email, size).then((url) => {
    if (!url) return;
    avatar.style.backgroundImage = `url("${url}")`;
    avatar.textContent = "";
  });

  return avatar;
}

/** Injetado pelo main.ts: o avatar não depende do settingsStore. */
export function setAvatarPhotosProvider(provider: () => boolean): void {
  photosEnabled = provider;
}

/** Cabeçalho dos cards: título e dados à direita; o avatar entra à esquerda via prepend. */
export function createSheetHead(...content: HTMLElement[]): HTMLElement {
  const head = document.createElement("div");
  head.className = "gl-sheet-head";
  const text = document.createElement("div");
  text.className = "gl-sheet-text";
  text.append(...content);
  head.append(text);
  return head;
}

function resolveAvatar(email: string, size: number): Promise<string | null> {
  const key = `${email.trim().toLowerCase()}|${size}`;
  let pending = probeCache.get(key);
  if (!pending) {
    pending = probeAvatar(email, size).catch(() => null);
    probeCache.set(key, pending);
  }
  return pending;
}

async function probeAvatar(email: string, size: number): Promise<string | null> {
  const url = await avatarUrlFor(email, size * PIXEL_RATIO);
  if (!url) return null;

  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(url);
    image.onerror = () => resolve(null);
    image.src = url;
  });
}

async function avatarUrlFor(email: string, pixels: number): Promise<string | null> {
  const clean = email.trim().toLowerCase();
  if (!clean) return null;

  const login = NOREPLY_PATTERN.exec(clean)?.[1];
  if (login) return `https://github.com/${login}.png?size=${pixels}`;

  const hash = await sha256Hex(clean);
  return `https://www.gravatar.com/avatar/${hash}?s=${pixels}&d=404`;
}

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

function initialsOf(name: string): string {
  const letters = name
    .trim()
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase());
  return letters.join("") || "?";
}

function hueFor(seed: string): number {
  let hash = 0;
  for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) % 360;
  return hash;
}
