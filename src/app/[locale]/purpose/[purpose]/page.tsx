import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/i18n/locales";
import { buildMetadata } from "@/lib/seo";
import { PURPOSES, PURPOSE_FEATURES, isPurpose } from "@/config/purposes";
import { PURPOSE_RESOURCES } from "@/config/official-resources";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { OfficialResourceList } from "@/components/shared/OfficialResourceList";
import { PurposeGrid, PURPOSE_ICONS } from "@/components/home/PurposeGrid";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => PURPOSES.map((purpose) => ({ locale, purpose })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/purpose/[purpose]">): Promise<Metadata> {
  const { locale, purpose } = await params;
  if (!isPurpose(purpose)) return {};
  const t = await getTranslations({ locale, namespace: "Purposes" });
  return buildMetadata({
    locale: locale as Locale,
    path: `/purpose/${purpose}`,
    title: t(`${purpose}.title`),
    description: t(`${purpose}.metaDescription`),
  });
}

export default async function PurposePage({ params }: PageProps<"/[locale]/purpose/[purpose]">) {
  const { locale, purpose } = await params;
  if (!isPurpose(purpose)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations();
  const Icon = PURPOSE_ICONS[purpose];

  return (
    <>
      <header className="border-b border-border bg-bg-subtle">
        <Container className="py-12 sm:py-16">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-brand text-on-brand">
            <Icon aria-hidden className="size-7" />
          </span>
          <h1 className="mt-6 font-serif text-4xl font-medium tracking-tight text-text sm:text-5xl">{t(`Purposes.${purpose}.title`)}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{t(`Purposes.${purpose}.intro`)}</p>
        </Container>
      </header>

      <Container className="grid gap-12 py-12 lg:grid-cols-[1.3fr_1fr]">
        <section aria-labelledby="help-title">
          <h2 id="help-title" className="font-serif text-2xl font-medium text-text">
            {t("PurposePage.helpTitle")}
          </h2>
          <p className="mt-2 text-sm text-muted">{t("PurposePage.helpNote")}</p>
          <ul className="mt-5 divide-y divide-border rounded-[var(--radius-card)] border border-border bg-surface">
            {PURPOSE_FEATURES[purpose].map((f) => (
              <li key={f.key} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <span className="text-text">{t(`PurposePage.features.${f.key}`)}</span>
                <Badge>{t("Common.phase", { phase: f.phase })}</Badge>
              </li>
            ))}
          </ul>
          <h2 className="mt-10 font-serif text-2xl font-medium text-text">{t("PurposePage.startTitle")}</h2>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/essentials">{t("PurposePage.startEssentials")}</ButtonLink>
            <ButtonLink href="/explore" variant="secondary">
              {t("PurposePage.startExplore")}
            </ButtonLink>
            <ButtonLink href="/safety" variant="secondary">
              {t("PurposePage.startSafety")}
            </ButtonLink>
          </div>
        </section>
        <section aria-labelledby="resources-title">
          <h2 id="resources-title" className="font-serif text-2xl font-medium text-text">
            {t("PurposePage.resourcesTitle")}
          </h2>
          <div className="mt-5">
            <OfficialResourceList ids={PURPOSE_RESOURCES[purpose]} />
          </div>
        </section>
      </Container>

      <section aria-labelledby="other-title" className="border-t border-border bg-bg-subtle py-12">
        <Container>
          <h2 id="other-title" className="font-serif text-2xl font-medium text-text">
            {t("PurposePage.otherPurposes")}
          </h2>
          <div className="mt-6">
            <PurposeGrid exclude={purpose} />
          </div>
        </Container>
      </section>
    </>
  );
}
