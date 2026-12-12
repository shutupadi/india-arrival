"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_CURRENCY, isCurrency, type CurrencyCode } from "@/config/currencies";

const KEY = "ia:currency";
const listeners = new Set<() => void>();

function read(): CurrencyCode {
  try {
    const value = window.localStorage.getItem(KEY);
    return isCurrency(value) ? value : DEFAULT_CURRENCY;
  } catch {
    return DEFAULT_CURRENCY;
  }
}

export function setCurrency(code: CurrencyCode) {
  try {
    window.localStorage.setItem(KEY, code);
    document.cookie = `ia_currency=${code}; path=/; max-age=31536000; samesite=lax`;
  } catch {
    // Storage may be unavailable (private mode); the choice then lasts for this page view.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => e.key === KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Preferred currency, remembered in localStorage and synced across tabs. */
export function useCurrency(): CurrencyCode {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_CURRENCY);
}
