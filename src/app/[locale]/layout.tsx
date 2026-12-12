import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getLocaleDefinition } from "@/i18n/locales";
import { getAllCoverage } from "@/i18n/coverage";
import { brand } from "@/config/brand";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LanguageSuggestion } from "@/components/layout/LanguageSuggestion";
import { fraunces, inter, scriptFonts } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: brand.backgroundColor },
    { media: "(prefers-color-scheme: dark)", color: "#101714" },
  ],
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });
  return {
    metadataBase: new URL(brand.siteUrl),
    title: { default: `${brand.name} · ${t("hero.title")}`, template: `%s · ${brand.name}` },
    description: t("metaDescription"),
    applicationName: brand.name,
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const def = getLocaleDefinition(locale);
  const script = scriptFonts[def.script];
  const t = await getTranslations({ locale, namespace: "Common" });
  const coverage = getAllCoverage();

  return (
    <html
      lang={def.intl}
      dir={def.dir}
      data-script={def.script}
      className={[inter.variable, fraunces.variable, script?.className, "h-full antialiased"].filter(Boolean).join(" ")}
      style={script ? ({ "--font-script": script.cssVar } as React.CSSProperties) : undefined}
    >
      <body className="flex min-h-full flex-col font-sans text-base">
        <a
          href="#main"
          className="sr-only z-[60] rounded-lg bg-brand px-4 py-3 text-on-brand focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider>
          <LanguageSuggestion coverage={coverage} />
          <Header />
          <main id="main" className="flex-1" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
