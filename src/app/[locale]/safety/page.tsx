import type { Metadata } from "next";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { Phone, Info } from "lucide-react";
import type { Locale } from "@/i18n/locales";
import { buildMetadata } from "@/lib/seo";
import { EMERGENCY_CONTACTS, OFFICIAL_RESOURCES } from "@/config/official-resources";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ExternalLink } from "@/components/shared/ExternalLink";

const COMING = ["women", "solo", "embassies", "lost", "scams", "offline"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/safety">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Safety" });
  return buildMetadata({ locale: locale as Locale, path: "/safety", title: t("metaTitle"), description: t("metaDescription") });
}

export default async function SafetyPage({ params }: PageProps<"/[locale]/safety">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const format = await getFormatter();
  return (
    <>
      <PageHeader title={t("Safety.title")} subtitle={t("Safety.subtitle")} />
      <Container className="py-12">
        <section aria-labelledby="emergency-title">
          <h2 id="emergency-title" className="font-serif text-2xl font-medium text-text">
            {t("Safety.emergencyTitle")}
          </h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {EMERGENCY_CONTACTS.map((c) => {
              const source = OFFICIAL_RESOURCES[c.source];
              const primary = c.id === "emergency";
              return (
                <li
                  key={c.id}
                  className={
                    primary
                      ? "rounded-[var(--radius-card)] border-2 border-danger bg-danger-soft p-6"
                      : "rounded-[var(--radius-card)] border border-border bg-surface p-6"
                  }
                >
                  <p className="text-sm font-medium text-muted">{t(`Safety.contacts.${c.id}.label`)}</p>
                  <p className={primary ? "mt-2 text-5xl font-semibold text-danger" : "mt-2 text-3xl font-semibold text-text"} dir="ltr">
                    {c.number}
                  </p>
                  <p className="mt-2 text-sm text-muted">{t(`Safety.contacts.${c.id}.detail`)}</p>
                  <a
                    href={`tel:${c.tel}`}
                    className={
                      primary
                        ? "mt-4 inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-control)] bg-danger px-5 font-medium text-on-brand"
                        : "mt-4 inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-control)] border border-border px-5 font-medium text-text hover:border-brand"
                    }
                  >
                    <Phone aria-hidden className="size-4" />
                    {t("Safety.call", { number: c.number })}
                  </a>
                  <p className="mt-4 text-xs text-muted">
                    <ExternalLink href={source.url}>{t("Common.source", { publisher: source.publisher })}</ExternalLink>
                    <br />
                    {t("Common.lastVerified", { date: format.dateTime(new Date(source.lastVerified), { dateStyle: "medium" }) })}
                  </p>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 flex items-start gap-2 text-sm text-muted">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
            {t("Safety.disclaimer")}
          </p>
        </section>

        <section aria-labelledby="groups-title" className="mt-14 max-w-3xl">
          <h2 id="groups-title" className="font-serif text-2xl font-medium text-text">
            {t("Safety.groupsTitle")}
          </h2>
          <p className="mt-3 text-muted">{t("Safety.groups")}</p>
        </section>

        <section aria-labelledby="coming-title" className="mt-14">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id="coming-title" className="font-serif text-2xl font-medium text-text">
              {t("Safety.comingTitle")}
            </h2>
            <Badge tone="accent">{t("Common.phase", { phase: 3 })}</Badge>
          </div>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {COMING.map((k) => (
              <li key={k} className="rounded-lg bg-bg-subtle px-4 py-3 text-text">
                {t(`Safety.coming.${k}`)}
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}
