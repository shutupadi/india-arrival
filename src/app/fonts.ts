import { Fraunces, Inter, Noto_Sans_Arabic, Noto_Sans_Bengali, Noto_Sans_Devanagari, Noto_Sans_Thai } from "next/font/google";
import type { Script } from "@/i18n/locales";

export const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic", "greek", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

export const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

// Script fonts are not preloaded; they download only when a page uses them.
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", display: "swap", preload: false });
const bengali = Noto_Sans_Bengali({ subsets: ["bengali"], variable: "--font-bengali", display: "swap", preload: false });
const arabic = Noto_Sans_Arabic({ subsets: ["arabic"], variable: "--font-arabic", display: "swap", preload: false });
const thai = Noto_Sans_Thai({ subsets: ["thai"], variable: "--font-thai", display: "swap", preload: false });

/** CJK and Hangul use high-quality system fonts (Noto CJK files are very large). */
export const scriptFonts: Partial<Record<Script, { className: string; cssVar: string }>> = {
  devanagari: { className: devanagari.variable, cssVar: "var(--font-devanagari)" },
  bengali: { className: bengali.variable, cssVar: "var(--font-bengali)" },
  arabic: { className: arabic.variable, cssVar: "var(--font-arabic)" },
  thai: { className: thai.variable, cssVar: "var(--font-thai)" },
};
