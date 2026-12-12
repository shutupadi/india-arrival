import { defineRouting } from "next-intl/routing";
import { defaultLocale, localeCodes } from "./locales";

/** Set only when the visitor explicitly picks a language (see lib/locale-switch.ts). */
export const LOCALE_COOKIE = "ia_locale";

export const routing = defineRouting({
  locales: localeCodes,
  defaultLocale,
  // English lives at "/", other languages at "/<code>".
  localePrefix: "as-needed",
  // We suggest a language instead of redirecting on Accept-Language (see LanguageSuggestion).
  // A language the visitor picked is remembered in a cookie and honoured in src/proxy.ts.
  localeDetection: false,
  // next-intl would otherwise set a cookie on every visit; we only remember explicit choices.
  localeCookie: false,
});
