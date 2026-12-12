/**
 * Single source of truth for supported languages.
 * To add a language: add an entry here and a messages file in src/messages/<code>.json.
 * Missing keys fall back to English automatically.
 */
export type Script = "latin" | "devanagari" | "bengali" | "arabic" | "cjk" | "thai" | "cyrillic" | "hangul";

export interface LocaleDefinition {
  /** URL segment and messages file name */
  code: string;
  /** BCP 47 tag used for Intl formatting and the html lang attribute */
  intl: string;
  /** Language name in its own script */
  nativeName: string;
  /** English name, for admin tooling and search */
  englishName: string;
  dir: "ltr" | "rtl";
  script: Script;
  /** Set to true only after a human has reviewed the translation. */
  humanReviewed: boolean;
}

export const LOCALES = [
  { code: "en", intl: "en", nativeName: "English", englishName: "English", dir: "ltr", script: "latin", humanReviewed: true },
  { code: "hi", intl: "hi-IN", nativeName: "हिन्दी", englishName: "Hindi", dir: "ltr", script: "devanagari", humanReviewed: false },
  { code: "es", intl: "es", nativeName: "Español", englishName: "Spanish", dir: "ltr", script: "latin", humanReviewed: false },
  { code: "fr", intl: "fr", nativeName: "Français", englishName: "French", dir: "ltr", script: "latin", humanReviewed: false },
  { code: "de", intl: "de", nativeName: "Deutsch", englishName: "German", dir: "ltr", script: "latin", humanReviewed: false },
  { code: "ja", intl: "ja", nativeName: "日本語", englishName: "Japanese", dir: "ltr", script: "cjk", humanReviewed: false },
  {
    code: "zh",
    intl: "zh-CN",
    nativeName: "简体中文",
    englishName: "Chinese (Simplified)",
    dir: "ltr",
    script: "cjk",
    humanReviewed: false,
  },
  { code: "ar", intl: "ar", nativeName: "العربية", englishName: "Arabic", dir: "rtl", script: "arabic", humanReviewed: false },
  { code: "ru", intl: "ru", nativeName: "Русский", englishName: "Russian", dir: "ltr", script: "cyrillic", humanReviewed: false },
  { code: "pt", intl: "pt", nativeName: "Português", englishName: "Portuguese", dir: "ltr", script: "latin", humanReviewed: false },
  { code: "it", intl: "it", nativeName: "Italiano", englishName: "Italian", dir: "ltr", script: "latin", humanReviewed: false },
  { code: "ko", intl: "ko", nativeName: "한국어", englishName: "Korean", dir: "ltr", script: "hangul", humanReviewed: false },
  { code: "bn", intl: "bn", nativeName: "বাংলা", englishName: "Bengali", dir: "ltr", script: "bengali", humanReviewed: false },
  { code: "ne", intl: "ne", nativeName: "नेपाली", englishName: "Nepali", dir: "ltr", script: "devanagari", humanReviewed: false },
  { code: "th", intl: "th", nativeName: "ไทย", englishName: "Thai", dir: "ltr", script: "thai", humanReviewed: false },
  { code: "id", intl: "id", nativeName: "Bahasa Indonesia", englishName: "Indonesian", dir: "ltr", script: "latin", humanReviewed: false },
  { code: "tr", intl: "tr", nativeName: "Türkçe", englishName: "Turkish", dir: "ltr", script: "latin", humanReviewed: false },
  { code: "vi", intl: "vi", nativeName: "Tiếng Việt", englishName: "Vietnamese", dir: "ltr", script: "latin", humanReviewed: false },
  { code: "nl", intl: "nl", nativeName: "Nederlands", englishName: "Dutch", dir: "ltr", script: "latin", humanReviewed: false },
  { code: "fa", intl: "fa", nativeName: "فارسی", englishName: "Persian", dir: "rtl", script: "arabic", humanReviewed: false },
] as const satisfies readonly LocaleDefinition[];

export type Locale = (typeof LOCALES)[number]["code"];
export const localeCodes = LOCALES.map((l) => l.code) as Locale[];
export const defaultLocale: Locale = "en";

export function getLocaleDefinition(code: string): LocaleDefinition {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (localeCodes as string[]).includes(value);
}

/**
 * Map a browser language tag (e.g. "de-AT", "zh-Hans-CN", "pt-BR") to a supported locale.
 */
export function matchLocale(tag: string | undefined | null): Locale | null {
  if (!tag) return null;
  const lower = tag.toLowerCase();
  const exact = LOCALES.find((l) => l.code === lower || l.intl.toLowerCase() === lower);
  if (exact) return exact.code;
  const primary = lower.split("-")[0];
  const byPrimary = LOCALES.find((l) => l.code === primary);
  return byPrimary ? byPrimary.code : null;
}

/** First supported locale from an ordered list of browser preferences. */
export function matchPreferredLocale(tags: readonly string[]): Locale | null {
  for (const tag of tags) {
    const match = matchLocale(tag);
    if (match) return match;
  }
  return null;
}
