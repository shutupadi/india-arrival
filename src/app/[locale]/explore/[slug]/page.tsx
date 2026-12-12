import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { AlertTriangle, BadgeCheck, CalendarRange, ChevronRight, Clock, Info, Plane, TrainFront, Ticket } from "lucide-react";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { buildMetadata, localizedUrl } from "@/lib/seo";
import { getDestination, getDestinations, REGIONS } from "@/content/registry";
import { LAUNCH_DESTINATIONS } from "@/config/destinations";
import { brand } from "@/config/brand";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ExternalLink } from "@/components/shared/ExternalLink";
import { Sourced } from "@/components/destination/Sourced";
import { PhotoSlot } from "@/components/destination/PhotoSlot";
import { InrPrice } from "@/components/destination/InrPrice";
import { SaveButton } from "@/components/destination/SaveButton";
import { RatesNote } from "@/components/destination/RatesNote";

// Re-render daily so time-bound notices disappear after their end date.
export const revalidate = 86400;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getDestinations().map((d) => ({ locale, slug: d.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/explore/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const dest = getDestination(slug);
  if (!dest) return {};
  return buildMetadata({
    locale: locale as Locale,
    path: `/explore/${slug}`,
    title: `${dest.name} travel guide`,
    description: dest.overview.text.slice(0, 155),
    // Guides are indexed only after editorial review.
    noIndex: dest.verification.status !== "published",
  });
}

export default async function DestinationPage({ params }: PageProps<"/[locale]/explore/[slug]">) {
  const { locale, slug } = await params;
  const dest = getDestination(slug);
  if (!dest) notFound();
  setRequestLocale(locale);
  const t = await getTranslations();
  const format = await getFormatter();
  const fmtDate = (iso: string) => format.dateTime(new Date(iso), { dateStyle: "medium" });
  const monthName = (m: number) => format.dateTime(new Date(Date.UTC(2026, m - 1, 15)), { month: "long" });
  const today = new Date().toISOString().slice(0, 10);
  const notices = dest.notices.filter((n) => n.validUntil >= today);
  const s = dest.sources;
  const nearby = dest.nearby.map((n) => LAUNCH_DESTINATIONS.find((d) => d.slug === n)!).filter(Boolean);
  const guideSlugs = new Set(getDestinations().map((d) => d.slug));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristDestination",
        name: dest.name,
        description: dest.overview.text,
        geo: { "@type": "GeoCoordinates", latitude: dest.location.lat, longitude: dest.location.lng },
        containedInPlace: { "@type": "AdministrativeArea", name: REGIONS[dest.region] },
        includesAttraction: dest.attractions.map((a) => ({ "@type": "TouristAttraction", name: a.name })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: brand.name, item: localizedUrl(locale as Locale, "/") },
          { "@type": "ListItem", position: 2, name: t("Destination.breadcrumbExplore"), item: localizedUrl(locale as Locale, "/explore") },
          { "@type": "ListItem", position: 3, name: dest.name },
        ],
      },
    ],
  };

  return (
    <article lang={locale === "en" ? undefined : "en"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="border-b border-border bg-bg-subtle">
        <Container className="pt-6 pb-10">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
              <li>
                <Link href="/explore" className="hover:text-text hover:underline">
                  {t("Destination.breadcrumbExplore")}
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-4 rtl:rotate-180" />
              </li>
              <li aria-current="page" className="text-text">
                {dest.name}
              </li>
            </ol>
          </nav>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-accent-text">{REGIONS[dest.region]}</p>
              <h1 className="mt-1 font-serif text-5xl font-medium tracking-tight text-text sm:text-6xl">{dest.name}</h1>
              <div className="mt-4 flex flex-wrap gap-2">
                {dest.categories.map((c) => (
                  <Badge key={c}>{t(`Explore.categories.${c}`)}</Badge>
                ))}
              </div>
            </div>
            <SaveButton id={dest.slug} name={dest.name} destination={dest.slug} />
          </div>
          <PhotoSlot
            photo={dest.heroPhoto}
            pendingLabel={t("Destination.photoPending")}
            creditLabel={
              dest.heroPhoto ? t("Destination.photoCredit", { credit: dest.heroPhoto.credit, licence: dest.heroPhoto.licence }) : undefined
            }
            className={dest.heroPhoto ? "mt-8 aspect-[21/9] w-full rounded-[1.5rem]" : "mt-8 h-40 w-full rounded-[1.5rem] sm:h-56"}
            priority
          />
        </Container>
      </header>

      <Container className="py-10">
        {dest.verification.status !== "published" && (
          <div
            role="note"
            className="mb-8 flex gap-3 rounded-[var(--radius-card)] border border-accent/40 bg-accent-soft p-5"
            data-testid="draft-notice"
          >
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-text" />
            <div>
              <p className="font-semibold text-text">{t("Destination.draftTitle")}</p>
              <p className="mt-1 text-sm text-muted">{t("Destination.draftBody")}</p>
            </div>
          </div>
        )}
        {locale !== "en" && <p className="mb-6 text-sm text-muted">{t("Destination.englishOnly")}</p>}

        {notices.length > 0 && (
          <section
            aria-labelledby="notices-title"
            className="mb-10 rounded-[var(--radius-card)] border-2 border-danger/40 bg-danger-soft p-5"
            data-testid="notices"
          >
            <h2 id="notices-title" className="flex items-center gap-2 font-semibold text-text">
              <AlertTriangle aria-hidden className="size-5 text-danger" />
              {t("Destination.notices")}
            </h2>
            {notices.map((n) => (
              <div key={n.text} className="mt-2">
                <Sourced value={n} sources={s} className="text-text" />
                <p className="mt-1 text-xs text-muted">{t("Destination.noticeUntil", { date: fmtDate(n.validUntil) })}</p>
              </div>
            ))}
          </section>
        )}

        <div className="grid gap-12 lg:grid-cols-[1fr_20rem]">
          <div className="min-w-0 space-y-12">
            <section aria-labelledby="overview-title">
              <h2 id="overview-title" className="font-serif text-3xl font-medium text-text">
                {t("Destination.overview")}
              </h2>
              <Sourced value={dest.overview} sources={s} className="mt-4 text-lg leading-relaxed text-text" />
            </section>

            {(dest.gettingThere?.note || dest.localTransport) && (
              <section aria-labelledby="getting-title">
                <h2 id="getting-title" className="font-serif text-3xl font-medium text-text">
                  {t("Destination.gettingThere")}
                </h2>
                {dest.gettingThere?.note && (
                  <Sourced value={dest.gettingThere.note} sources={s} className="mt-4 leading-relaxed text-text" />
                )}
                {dest.localTransport && (
                  <>
                    <h3 className="mt-6 text-lg font-semibold text-text">{t("Destination.localTransport")}</h3>
                    <Sourced value={dest.localTransport} sources={s} className="mt-2 leading-relaxed text-text" />
                  </>
                )}
              </section>
            )}

            {dest.attractions.length > 0 && (
              <section aria-labelledby="places-title">
                <h2 id="places-title" className="font-serif text-3xl font-medium text-text">
                  {t("Destination.placesToVisit")}
                </h2>
                <ul className="mt-6 space-y-6">
                  {dest.attractions.map((a) => (
                    <li key={a.slug} id={a.slug} className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface">
                      {a.photo && (
                        <PhotoSlot
                          photo={a.photo}
                          pendingLabel=""
                          creditLabel={t("Destination.photoCredit", { credit: a.photo.credit, licence: a.photo.licence })}
                          className="aspect-[16/9] w-full"
                        />
                      )}
                      <div className="p-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <h3 className="text-2xl font-semibold text-text">{a.name}</h3>
                          <SaveButton id={`${dest.slug}/${a.slug}`} name={a.name} destination={dest.slug} size="sm" />
                        </div>
                        <Sourced value={a.summary} sources={s} className="mt-3 leading-relaxed text-text" />
                        {a.openingHours && (
                          <div className="mt-5 flex gap-3">
                            <Clock aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" />
                            <div>
                              <h4 className="text-sm font-semibold text-text">{t("Destination.hours")}</h4>
                              <Sourced value={a.openingHours} sources={s} className="mt-1 text-sm text-text" />
                            </div>
                          </div>
                        )}
                        {a.tickets && (
                          <div className="mt-5 flex gap-3">
                            <Ticket aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" />
                            <div className="min-w-0 flex-1">
                              <h4 className="text-sm font-semibold text-text">
                                {t("Destination.tickets")}
                                {a.tickets.sourceIds.map((id) => (
                                  <sup key={id} className="ms-0.5">
                                    <a href={`#source-${id}`} className="text-xs font-medium text-brand">
                                      [{s.findIndex((x) => x.id === id) + 1}]
                                    </a>
                                  </sup>
                                ))}
                              </h4>
                              <dl className="mt-2 divide-y divide-border rounded-lg border border-border">
                                {a.tickets.prices.map((p) => (
                                  <div
                                    key={p.label}
                                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-3 py-2 text-sm"
                                  >
                                    <dt className="text-muted">{t(`Destination.ticketLabels.${p.label}`)}</dt>
                                    <dd>
                                      <InrPrice amount={p.amountInr} />
                                    </dd>
                                  </div>
                                ))}
                              </dl>
                              <RatesNote />
                            </div>
                          </div>
                        )}
                        {a.officialUrl && (
                          <p className="mt-5 text-sm">
                            <ExternalLink href={a.officialUrl} className="font-medium text-brand">
                              {t("Destination.officialSite")}
                            </ExternalLink>
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {(dest.commonDifficulties.length > 0 || dest.etiquette.length > 0 || dest.soloAndWomenNotes.length > 0) && (
              <section aria-labelledby="tips-title">
                <h2 id="tips-title" className="font-serif text-3xl font-medium text-text">
                  {t("Destination.tips")}
                </h2>
                <ul className="mt-4 space-y-3">
                  {[...dest.commonDifficulties, ...dest.etiquette, ...dest.soloAndWomenNotes].map((tip) => (
                    <li key={tip.text} className="rounded-lg bg-bg-subtle p-4">
                      <Sourced value={tip} sources={s} className="text-text" />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="sources-title" className="border-t border-border pt-8">
              <h2 id="sources-title" className="text-xl font-semibold text-text">
                {t("Destination.sources")}
              </h2>
              <ol className="mt-4 space-y-3 text-sm">
                {s.map((src, i) => (
                  <li key={src.id} id={`source-${src.id}`} className="flex gap-3 scroll-mt-24">
                    <span className="w-6 shrink-0 text-muted">{i + 1}.</span>
                    <div className="min-w-0">
                      <ExternalLink href={src.url} className="font-medium text-brand">
                        {src.title}
                      </ExternalLink>
                      <p className="text-muted">
                        {src.publisher} · {t("Destination.accessed", { date: fmtDate(src.accessed) })} ·{" "}
                        {src.isOfficial ? (
                          <span className="inline-flex items-center gap-1 text-brand">
                            <BadgeCheck aria-hidden className="size-3.5" />
                            {t("Destination.official")}
                          </span>
                        ) : (
                          t("Destination.editorial")
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm text-muted" data-testid="last-verified">
                {t("Destination.lastVerified", { date: fmtDate(dest.verification.lastVerified) })}
              </p>
            </section>
          </div>

          <aside aria-labelledby="glance-title" className="order-first lg:order-last lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6">
              <h2 id="glance-title" className="text-lg font-semibold text-text">
                {t("Destination.atAGlance")}
              </h2>
              <ul className="mt-4 space-y-5 text-sm">
                {dest.bestMonths && (
                  <li className="flex gap-3">
                    <CalendarRange aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" />
                    <div>
                      <p className="font-semibold text-text">{t("Destination.bestTime")}</p>
                      <p className="mt-1 text-text">{dest.bestMonths.months.map(monthName).join(", ")}</p>
                      <Sourced value={dest.bestMonths.note} sources={s} className="mt-1 text-xs text-muted" />
                    </div>
                  </li>
                )}
                {dest.gettingThere && dest.gettingThere.airports.length > 0 && (
                  <li className="flex gap-3">
                    <Plane aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" />
                    <div>
                      <p className="font-semibold text-text">{t("Destination.airports")}</p>
                      {dest.gettingThere.airports.map((ap) => (
                        <p key={ap.code} className="mt-1 text-text" lang="en">
                          {ap.name} <span className="text-muted">({ap.code})</span>
                        </p>
                      ))}
                    </div>
                  </li>
                )}
                {dest.gettingThere && dest.gettingThere.railwayStations.length > 0 && (
                  <li className="flex gap-3">
                    <TrainFront aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" />
                    <div>
                      <p className="font-semibold text-text">{t("Destination.stations")}</p>
                      {dest.gettingThere.railwayStations.map((st) => (
                        <p key={st.code} className="mt-1 text-text" lang="en">
                          {st.name} <span className="text-muted">({st.code})</span>
                        </p>
                      ))}
                    </div>
                  </li>
                )}
              </ul>
            </div>
            {nearby.length > 0 && (
              <div className="mt-6 rounded-[var(--radius-card)] bg-bg-subtle p-6">
                <h2 className="text-lg font-semibold text-text">{t("Destination.nearby")}</h2>
                <ul className="mt-3 space-y-1">
                  {nearby.map((n) => (
                    <li key={n.slug}>
                      {guideSlugs.has(n.slug) ? (
                        <Link href={`/explore/${n.slug}`} className="flex min-h-10 items-center font-medium text-brand hover:underline">
                          {n.name}
                        </Link>
                      ) : (
                        <span className="flex min-h-10 items-center text-muted">{n.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Container>
    </article>
  );
}
