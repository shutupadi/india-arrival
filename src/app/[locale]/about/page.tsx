import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { buildMetadata } from "@/lib/seo";
import { InfoPage } from "@/components/shared/InfoPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "About" });
  return buildMetadata({ locale: locale as Locale, path: "/about", title: t("metaTitle") });
}

export default async function Page({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <InfoPage namespace="About" paragraphs={["body1", "body2", "body3"]} />;
}
