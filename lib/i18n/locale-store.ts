import { DEFAULT_LOCALE, isLocale, type Locale } from "./dictionaries";

/**
 * Tiny external store for the active locale, backed by localStorage.
 * Consumed via `useSyncExternalStore` so SSR renders the default locale
 * and the client upgrades to the stored one without hydration mismatch.
 */
const STORAGE_KEY = "portfolio-locale";

const listeners = new Set<() => void>();
let cachedLocale: Locale | null = null;

export function getLocaleSnapshot(): Locale {
  if (cachedLocale) return cachedLocale;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    cachedLocale = isLocale(stored) ? stored : DEFAULT_LOCALE;
  } catch {
    // localStorage unavailable (private mode) — fall back to the default
    cachedLocale = DEFAULT_LOCALE;
  }
  return cachedLocale;
}

export function getServerLocaleSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

export function subscribeToLocale(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setStoredLocale(next: Locale): void {
  cachedLocale = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // localStorage unavailable — the choice simply won't persist
  }
  listeners.forEach((listener) => listener());
}
