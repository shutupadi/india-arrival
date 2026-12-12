import type { MetadataRoute } from "next";
import { PURPOSES } from "@/config/purposes";
import { getIndexableLocales } from "@/i18n/coverage";
import { localizedUrl } from "@/lib/seo";

const PUBLIC_PATHS = [
  "/",
  "/explore",
  "/plan",
  "/essentials",
  "/safety",
  "/about",
  "/editorial-standards",
  "/privacy",
  "/accessibility",
  ...PURPOSES.map((p) => `/purpose/${p}`),
];

/** Only fully translated, reviewed languages are listed (see lib/seo.ts). */
export default function sitemap(): MetadataRoute.Sitemap {
  const locales = getIndexableLocales();
  return PUBLIC_PATHS.flatMap((path) =>
    locales.map((locale) => ({
      url: localizedUrl(locale, path),
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, localizedUrl(l, path)])) },
    })),
  );
}
