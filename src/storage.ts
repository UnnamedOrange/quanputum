import { useMemo, useSyncExternalStore } from "react";

const prefix = "quanputum:";
const fallback = new Map<string, string>();
function read(key: string) {
  if (fallback.has(key)) return fallback.get(key)!;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function decode(raw: string | null) {
  if (raw !== null)
    try {
      return JSON.parse(raw);
    } catch {
      /* Ignore malformed JSON. */
    }
}
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("quanputum:change", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("quanputum:change", update);
  };
}
export function savedValue(key: string) {
  return decode(read(prefix + key));
}
export function storedDrafts() {
  const start = prefix + "draft:";
  const keys = new Set(fallback.keys());
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(start)) keys.add(key);
    }
  } catch {
    /* Temporary drafts remain available when storage is restricted. */
  }
  return [...keys]
    .filter((k) => k.startsWith(start))
    .flatMap((key) => {
      const source = decode(read(key));
      return typeof source === "string"
        ? [{ id: key.slice(start.length), source }]
        : [];
    });
}
export function saveAll(entries: Iterable<readonly [string, unknown]>) {
  for (const [key, value] of entries) {
    const raw = JSON.stringify(value);
    try {
      localStorage.setItem(prefix + key, raw);
      fallback.delete(prefix + key);
    } catch {
      fallback.set(prefix + key, raw);
    }
  }
  window.dispatchEvent(new Event("quanputum:change"));
  return fallback.size === 0;
}
export function save(key: string, value: unknown) {
  saveAll([[key, value]]);
}
export function useStorageWarning() {
  return useSyncExternalStore(subscribe, () => fallback.size > 0);
}

export function useStored<T>(key: string, initial: T): [T, (value: T) => void] {
  const raw = useSyncExternalStore(subscribe, () => read(prefix + key));
  const value = useMemo(() => decode(raw), [raw]);
  const valid =
    typeof value === typeof initial &&
    Array.isArray(initial) === Array.isArray(value);
  return [valid ? (value ?? initial) : initial, (next) => save(key, next)];
}

export function useStars() {
  return useStored<string[]>("stars", []);
}
export function draftKey(id: string) {
  return "draft:" + id;
}
