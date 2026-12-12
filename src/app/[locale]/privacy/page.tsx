import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { buildMetadata } from "@/lib/seo";
import { InfoPage } from "@/components/shared/InfoPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Privacy" });
  return buildMetadata({ locale: locale as Locale, path: "/privacy", title: t("metaTitle") });
}

export default async function Page({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <InfoPage namespace="Privacy" points={["local", "noAccount", "location", "noSensitive", "noSale"]} footnote="draft" />;
}
