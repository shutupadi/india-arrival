import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { defaultLocale, type Locale } from "@/i18n/locales";
import { getIndexableLocales } from "@/i18n/coverage";

/** Absolute URL for a path in a locale, matching the "as-needed" prefix strategy. */
export function localizedUrl(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return locale === defaultLocale ? `${brand.siteUrl}${clean || "/"}` : `${brand.siteUrl}/${locale}${clean}`;
}

interface PageMetaInput {
  locale: Locale;
  path: string;
  title: string;
  description?: string;
  /** Private or utility pages that should never be indexed. */
  noIndex?: boolean;
}

/**
 * Canonical + hreflang metadata. Languages that are not yet fully translated
 * and reviewed are served with noindex so search engines never see thin,
 * mostly-English duplicates.
 */
export function buildMetadata({ locale, path, title, description, noIndex }: PageMetaInput): Metadata {
  const indexable = getIndexableLocales();
  const isIndexable = !noIndex && indexable.includes(locale);
  const languages: Record<string, string> = {};
  for (const code of indexable) languages[code] = localizedUrl(code, path);
  if (indexable.includes(defaultLocale)) languages["x-default"] = localizedUrl(defaultLocale, path);

  return {
    title,
    description,
    alternates: {
      canonical: localizedUrl(locale, path),
      languages: isIndexable ? languages : undefined,
    },
    robots: isIndexable ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title,
      description,
      url: localizedUrl(locale, path),
      siteName: brand.name,
      locale,
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
