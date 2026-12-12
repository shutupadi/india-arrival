"use client";

import { LOCALE_COOKIE } from "@/i18n/routing";
import type { Locale } from "@/i18n/locales";

/**
 * Record a language choice. With `save`, it is remembered for a year and used on
 * future visits; without it, any saved preference is cleared and the choice only
 * applies to this browsing session's URLs.
 */
export function rememberLocale(locale: Locale, save = true) {
  document.cookie = save
    ? `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`
    : `${LOCALE_COOKIE}=; path=/; max-age=0; samesite=lax`;
  try {
    window.localStorage.setItem("ia:lang-suggestion", "handled");
  } catch {
    /* storage unavailable */
  }
}

export function hasSavedLocale(): boolean {
  return document.cookie.split("; ").some((c) => c.startsWith(`${LOCALE_COOKIE}=`) && c.length > LOCALE_COOKIE.length + 1);
}
