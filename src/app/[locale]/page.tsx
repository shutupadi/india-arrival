import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CalendarDays, ShieldCheck, Luggage, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/locales";
import { buildMetadata } from "@/lib/seo";
import { FEATURED_DESTINATIONS, LAUNCH_DESTINATIONS } from "@/config/destinations";
import { brand } from "@/config/brand";
import { hasGuide } from "@/content/registry";
import { Hero } from "@/components/home/Hero";
import { PurposeGrid } from "@/components/home/PurposeGrid";
import { Section } from "@/components/home/Section";
import { FeatureCard } from "@/components/home/FeatureCard";
import { Faq } from "@/components/home/Faq";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });
  return {
    ...buildMetadata({ locale: locale as Locale, path: "/", title: t("metaTitle"), description: t("metaDescription") }),
    title: { absolute: `${brand.name} · ${t("metaTitle")}` },
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");
  const tc = await getTranslations("Common");
  const featured = LAUNCH_DESTINATIONS.filter((d) => (FEATURED_DESTINATIONS as readonly string[]).includes(d.slug));

  return (
    <>
      <Hero />

      <Section id="purpose" title={t("purpose.title")} subtitle={t("purpose.subtitle")} tone="subtle">
        <PurposeGrid />
      </Section>

      <Section id="destinations" title={t("destinations.title")} subtitle={t("destinations.subtitle")}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {featured.map((d) => {
            const guide = hasGuide(d.slug);
            const inner = (
              <>
                <MapPin aria-hidden className="size-5 text-accent" />
                <p className="mt-3 text-lg font-semibold text-text" lang="en">
                  {d.name}
                </p>
                <p className="text-sm text-muted" lang="en">
                  {d.region}
                </p>
                <Badge tone={guide ? "brand" : "neutral"} className="mt-3">
                  {guide ? t("destinations.guideReady") : tc("inDevelopment")}
                </Badge>
              </>
            );
            return (
              <li key={d.slug}>
                {guide ? (
                  <Link
                    href={`/explore/${d.slug}`}
                    className="block h-full rounded-[var(--radius-card)] border border-border bg-surface p-5 transition-colors hover:border-brand"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="h-full rounded-[var(--radius-card)] border border-border bg-surface p-5">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        <Link href="/explore" className="mt-6 inline-flex min-h-11 items-center font-medium text-brand underline-offset-4 hover:underline">
          {t("destinations.cta")}
        </Link>
      </Section>

      <section aria-label={t("planner.title")} className="border-y border-border bg-bg-subtle py-14 sm:py-20">
        <Container className="grid gap-12 md:grid-cols-3">
          <FeatureCard icon={CalendarDays} title={t("planner.title")} body={t("planner.body")} href="/trips" cta={t("planner.cta")} />
          <FeatureCard
            icon={Luggage}
            title={t("essentials.title")}
            body={t("essentials.body")}
            href="/essentials"
            cta={t("essentials.cta")}
          />
          <FeatureCard icon={ShieldCheck} title={t("safety.title")} body={t("safety.body")} href="/safety" cta={t("safety.cta")} />
        </Container>
      </section>

      <Section id="faq" title={t("faq.title")}>
        <div className="max-w-3xl">
          <Faq />
        </div>
      </Section>
    </>
  );
}
