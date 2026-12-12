import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { PurposeGrid } from "@/components/home/PurposeGrid";

const STEPS = ["purpose", "basics", "preferences", "itinerary"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/plan">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Plan" });
  return buildMetadata({ locale: locale as Locale, path: "/plan", title: t("metaTitle"), description: t("metaDescription") });
}

export default async function PlanPage({ params }: PageProps<"/[locale]/plan">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Plan");
  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <Container className="py-12">
        <h2 className="sr-only">{t("steps.purpose")}</h2>
        <PurposeGrid />
        <section aria-labelledby="steps-title" className="mt-14 max-w-2xl">
          <h2 id="steps-title" className="font-serif text-2xl font-medium text-text">
            {t("stepsTitle")}
          </h2>
          <ol className="mt-5 space-y-3">
            {STEPS.map((step, i) => (
              <li key={step} className="flex items-start gap-4">
                <span
                  className={
                    i === 0
                      ? "flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-on-brand"
                      : "flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-sm font-semibold text-muted"
                  }
                >
                  {i + 1}
                </span>
                <span className={i === 0 ? "pt-1 font-medium text-text" : "pt-1 text-muted"}>{t(`steps.${step}`)}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm text-muted">{t("stepsNote")}</p>
        </section>
      </Container>
    </>
  );
}
