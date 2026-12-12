/**
 * Translation coverage, computed from the message files at build time.
 * A language is only described as "fully translated" when every English key
 * is translated AND a human has reviewed it (see humanReviewed in locales.ts).
 */
import en from "@/messages/en.json";
import hi from "@/messages/hi.json";
import es from "@/messages/es.json";
import fr from "@/messages/fr.json";
import de from "@/messages/de.json";
import ja from "@/messages/ja.json";
import zh from "@/messages/zh.json";
import ar from "@/messages/ar.json";
import ru from "@/messages/ru.json";
import pt from "@/messages/pt.json";
import it from "@/messages/it.json";
import ko from "@/messages/ko.json";
import bn from "@/messages/bn.json";
import ne from "@/messages/ne.json";
import th from "@/messages/th.json";
import id from "@/messages/id.json";
import tr from "@/messages/tr.json";
import vi from "@/messages/vi.json";
import nl from "@/messages/nl.json";
import fa from "@/messages/fa.json";
import { LOCALES, type Locale } from "./locales";
import { flattenKeys } from "./messages";

type Json = string | { [key: string]: Json };
const files: Record<Locale, Record<string, Json>> = {
  en,
  hi,
  es,
  fr,
  de,
  ja,
  zh,
  ar,
  ru,
  pt,
  it,
  ko,
  bn,
  ne,
  th,
  id,
  tr,
  vi,
  nl,
  fa,
} as unknown as Record<Locale, Record<string, Json>>;

export type TranslationStatus = "complete" | "draft" | "partial" | "fallback";

export interface LocaleCoverage {
  code: Locale;
  percent: number;
  status: TranslationStatus;
}

const englishKeys = flattenKeys(files.en);

export function getCoverage(code: Locale): LocaleCoverage {
  const def = LOCALES.find((l) => l.code === code)!;
  const translated = new Set(flattenKeys(files[code] ?? {}));
  const count = englishKeys.filter((k) => translated.has(k)).length;
  const percent = Math.floor((count / englishKeys.length) * 100);
  let status: TranslationStatus;
  if (count === englishKeys.length) status = def.humanReviewed ? "complete" : "draft";
  else if (count === 0) status = "fallback";
  else status = "partial";
  return { code, percent, status };
}

export function getAllCoverage(): LocaleCoverage[] {
  return LOCALES.map((l) => getCoverage(l.code));
}

/** Locales that are fully translated and reviewed. Only these are offered to search engines. */
export function getIndexableLocales(): Locale[] {
  return getAllCoverage()
    .filter((c) => c.status === "complete")
    .map((c) => c.code);
}
