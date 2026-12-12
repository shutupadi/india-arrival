"use client";

import { LOCALE_COOKIE } from "@/i18n/routing";
import type { Locale } from "@/i18n/locales";

/** Remember the visitor's explicit language choice for a year. */
export function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
  try {
    window.localStorage.setItem("ia:lang-suggestion", "handled");
  } catch {
    /* storage unavailable */
  }
}
