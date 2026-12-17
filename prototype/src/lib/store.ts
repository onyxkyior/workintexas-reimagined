// Prototype storage. Everything stays in this browser. Nothing is sent anywhere.
const SAVED = "wit-concept-saved";
const ACCOUNT = "wit-concept-account";
const DRAFT = "wit-concept-registration";

export interface Account { firstName: string; lastName: string; contact: string; zip: string; }

export function getSaved(): string[] {
  try { return JSON.parse(localStorage.getItem(SAVED) ?? "[]"); } catch { return []; }
}
export function toggleSaved(id: string): boolean {
  const s = new Set(getSaved());
  const nowSaved = !s.has(id);
  if (nowSaved) s.add(id); else s.delete(id);
  localStorage.setItem(SAVED, JSON.stringify([...s]));
  return nowSaved;
}

export function getAccount(): Account | null {
  try { return JSON.parse(sessionStorage.getItem(ACCOUNT) ?? "null"); } catch { return null; }
}
export function setAccount(a: Account | null) {
  if (a) sessionStorage.setItem(ACCOUNT, JSON.stringify(a)); else sessionStorage.removeItem(ACCOUNT);
}

export function getDraft<T>(): T | null {
  try { return JSON.parse(sessionStorage.getItem(DRAFT) ?? "null"); } catch { return null; }
}
export function setDraft<T>(d: T | null) {
  if (d) sessionStorage.setItem(DRAFT, JSON.stringify(d)); else sessionStorage.removeItem(DRAFT);
}

/** Only allow in-app return paths, never an outside address. */
export function safeNext(next: string | null): string {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
}
