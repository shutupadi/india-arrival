import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { DestinationFilter } from "@/components/shared/DestinationFilter";
import { getDestinations } from "@/content/registry";

export async function generateMetadata({ params }: PageProps<"/[locale]/explore">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Explore" });
  return buildMetadata({ locale: locale as Locale, path: "/explore", title: t("metaTitle"), description: t("metaDescription") });
}

export default async function ExplorePage({ params }: PageProps<"/[locale]/explore">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <>
      <PageHeader title={t("Explore.title")} subtitle={t("Explore.subtitle")} />
      <Container className="py-12">
        <DestinationFilter
          guides={getDestinations().map((d) => ({ slug: d.slug, categories: [...d.categories], months: d.bestMonths?.months ?? [] }))}
        />
        <aside className="mt-12 rounded-[var(--radius-card)] bg-bg-subtle p-6">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-text">{t("Explore.comingTitle")}</h2>
            <Badge tone="accent">{t("Common.inDevelopment")}</Badge>
          </div>
          <p className="mt-2 text-muted">{t("Explore.comingBody")}</p>
        </aside>
      </Container>
    </>
  );
}
