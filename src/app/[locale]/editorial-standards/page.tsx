import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { buildMetadata } from "@/lib/seo";
import { InfoPage } from "@/components/shared/InfoPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/editorial-standards">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Editorial" });
  return buildMetadata({ locale: locale as Locale, path: "/editorial-standards", title: t("metaTitle") });
}

export default async function Page({ params }: PageProps<"/[locale]/editorial-standards">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <InfoPage namespace="Editorial" points={["sources", "dates", "noInvention", "labels", "independence", "translation"]} />;
}
