import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CalendarDays } from "lucide-react";
import type { Locale } from "@/i18n/locales";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SavedPlaces } from "@/components/shared/SavedPlaces";

export async function generateMetadata({ params }: PageProps<"/[locale]/trips">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Trips" });
  // Trips are private: never indexed.
  return buildMetadata({ locale: locale as Locale, path: "/trips", title: t("metaTitle"), noIndex: true });
}

export default async function TripsPage({ params }: PageProps<"/[locale]/trips">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <Container className="py-12">
      <h1 className="font-serif text-4xl font-medium tracking-tight text-text">{t("Trips.title")}</h1>
      <div className="mt-8 flex flex-col items-center rounded-[var(--radius-card)] border border-dashed border-border bg-surface px-6 py-16 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
          <CalendarDays aria-hidden className="size-7" />
        </span>
        <h2 className="mt-5 text-2xl font-semibold text-text">{t("Trips.emptyTitle")}</h2>
        <Badge tone="accent" className="mt-3">
          {t("Common.phase", { phase: 4 })}
        </Badge>
        <p className="mt-4 max-w-md text-muted">{t("Trips.emptyBody")}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/explore">{t("Trips.explore")}</ButtonLink>
          <ButtonLink href="/plan" variant="secondary">
            {t("Trips.purpose")}
          </ButtonLink>
        </div>
      </div>
      <SavedPlaces />
    </Container>
  );
}
