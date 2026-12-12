import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { OfficialResourceList } from "@/components/shared/OfficialResourceList";
import { CurrencyConverter } from "@/components/essentials/CurrencyConverter";

const TOPICS = [
  "visa",
  "arrival",
  "connectivity",
  "money",
  "insurance",
  "power",
  "weather",
  "packing",
  "food",
  "etiquette",
  "holidays",
  "apps",
] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/essentials">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Essentials" });
  return buildMetadata({ locale: locale as Locale, path: "/essentials", title: t("metaTitle"), description: t("metaDescription") });
}

export default async function EssentialsPage({ params }: PageProps<"/[locale]/essentials">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <>
      <PageHeader title={t("Essentials.title")} subtitle={t("Essentials.subtitle")} />
      <Container className="grid gap-12 py-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-12">
          <section aria-labelledby="official-title">
            <h2 id="official-title" className="font-serif text-2xl font-medium text-text">
              {t("Essentials.officialTitle")}
            </h2>
            <div className="mt-5">
              <OfficialResourceList ids={["eVisa", "fakeVisaAdvisory", "tourismMinistry"]} />
            </div>
          </section>
          <section aria-labelledby="topics-title">
            <div className="flex flex-wrap items-center gap-2">
              <h2 id="topics-title" className="font-serif text-2xl font-medium text-text">
                {t("Essentials.topicsTitle")}
              </h2>
              <Badge tone="accent">{t("Common.phase", { phase: 2 })}</Badge>
            </div>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {TOPICS.map((topic) => (
                <li key={topic} className="rounded-lg bg-bg-subtle px-4 py-3 text-text">
                  {t(`Essentials.topics.${topic}`)}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div>
          <CurrencyConverter />
        </div>
      </Container>
    </>
  );
}
