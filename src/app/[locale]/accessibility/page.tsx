import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { buildMetadata } from "@/lib/seo";
import { InfoPage } from "@/components/shared/InfoPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/accessibility">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Accessibility" });
  return buildMetadata({ locale: locale as Locale, path: "/accessibility", title: t("metaTitle") });
}

export default async function Page({ params }: PageProps<"/[locale]/accessibility">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <InfoPage namespace="Accessibility" points={["keyboard", "contrast", "motion", "rtl"]} footnote="feedback" />;
}
