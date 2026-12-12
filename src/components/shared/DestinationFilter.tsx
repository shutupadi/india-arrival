"use client";

import { useId, useMemo, useState } from "react";
import { useTranslations, useFormatter } from "next-intl";
import { ArrowRight, MapPin, Search } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { LAUNCH_DESTINATIONS } from "@/config/destinations";
import { DESTINATION_CATEGORIES } from "@/content/schema";
import { cn } from "@/lib/cn";

export interface GuideSummary {
  slug: string;
  categories: string[];
  months: number[];
}

const selectClass = "min-h-12 w-full rounded-[var(--radius-control)] border border-border bg-surface px-3 text-base text-text";

export function DestinationFilter({ guides }: { guides: GuideSummary[] }) {
  const t = useTranslations("Explore");
  const format = useFormatter();
  const id = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [month, setMonth] = useState("");
  const [onlyGuides, setOnlyGuides] = useState(false);
  const bySlug = useMemo(() => new Map(guides.map((g) => [g.slug, g])), [guides]);
  const usedCategories = DESTINATION_CATEGORIES.filter((c) => guides.some((g) => g.categories.includes(c)));

  const q = query.trim().toLowerCase();
  const results = LAUNCH_DESTINATIONS.filter((d) => {
    const guide = bySlug.get(d.slug);
    if (q && !d.name.toLowerCase().includes(q) && !d.region.toLowerCase().includes(q)) return false;
    // Interest and month filters need researched data, so they only match places with a guide.
    if ((category || month || onlyGuides) && !guide) return false;
    if (category && !guide!.categories.includes(category)) return false;
    if (month && !guide!.months.includes(Number(month))) return false;
    return true;
  }).sort((a, b) => Number(bySlug.has(b.slug)) - Number(bySlug.has(a.slug)));

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <label htmlFor={`${id}-q`} className="block text-sm font-medium text-text">
            {t("searchLabel")}
          </label>
          <div className="relative mt-2">
            <Search aria-hidden className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              id={`${id}-q`}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="min-h-12 w-full rounded-[var(--radius-control)] border border-border bg-surface ps-10 pe-3 text-base text-text placeholder:text-muted"
              data-testid="destination-search"
            />
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-c`} className="block text-sm font-medium text-text">
            {t("filterCategory")}
          </label>
          <select
            id={`${id}-c`}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={cn(selectClass, "mt-2")}
            data-testid="filter-category"
          >
            <option value="">{t("anyCategory")}</option>
            {usedCategories.map((c) => (
              <option key={c} value={c}>
                {t(`categories.${c}`)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-m`} className="block text-sm font-medium text-text">
            {t("filterMonth")}
          </label>
          <select
            id={`${id}-m`}
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className={cn(selectClass, "mt-2")}
            data-testid="filter-month"
          >
            <option value="">{t("anyMonth")}</option>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
              <option key={m} value={m}>
                {format.dateTime(new Date(Date.UTC(2026, m - 1, 15)), { month: "long" })}
              </option>
            ))}
          </select>
        </div>
      </div>
      <label className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-3 text-[0.95rem] text-text">
        <input
          type="checkbox"
          checked={onlyGuides}
          onChange={(e) => setOnlyGuides(e.target.checked)}
          className="size-5 accent-[var(--color-brand)]"
          data-testid="filter-guides"
        />
        {t("onlyGuides")}
      </label>
      <p className="mt-2 text-sm text-muted" aria-live="polite">
        {t("count", { count: results.length })}
      </p>
      {results.length === 0 ? (
        <p className="mt-6 rounded-[var(--radius-card)] bg-bg-subtle p-6 text-muted">{t("empty", { query })}</p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-testid="destination-list">
          {results.map((d) => {
            const hasGuide = bySlug.has(d.slug);
            const content = (
              <>
                <MapPin aria-hidden className="size-5 text-accent" />
                <p className="mt-3 text-lg font-semibold text-text" lang="en">
                  {d.name}
                </p>
                <p className="text-sm text-muted" lang="en">
                  {d.region}
                </p>
                <p className={cn("mt-3 inline-flex items-center gap-1 text-xs font-medium", hasGuide ? "text-brand" : "text-muted")}>
                  {hasGuide ? t("guideReady") : t("guideStatus")}
                  {hasGuide && <ArrowRight aria-hidden className="size-3.5 rtl:rotate-180" />}
                </p>
              </>
            );
            return (
              <li key={d.slug}>
                {hasGuide ? (
                  <Link
                    href={`/explore/${d.slug}`}
                    className="block h-full rounded-[var(--radius-card)] border border-border bg-surface p-5 transition-colors hover:border-brand"
                    data-testid={`guide-${d.slug}`}
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="h-full rounded-[var(--radius-card)] border border-dashed border-border bg-surface/60 p-5">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
