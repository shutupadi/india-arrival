"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { MapPin, Search } from "lucide-react";
import { LAUNCH_DESTINATIONS } from "@/config/destinations";

export function DestinationFilter() {
  const t = useTranslations("Explore");
  const id = useId();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const results = q
    ? LAUNCH_DESTINATIONS.filter((d) => d.name.toLowerCase().includes(q) || d.region.toLowerCase().includes(q))
    : LAUNCH_DESTINATIONS;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-text">
        {t("searchLabel")}
      </label>
      <div className="relative mt-2 max-w-md">
        <Search aria-hidden className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input
          id={id}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="min-h-12 w-full rounded-[var(--radius-control)] border border-border bg-surface ps-10 pe-3 text-base text-text placeholder:text-muted"
          data-testid="destination-search"
        />
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {t("count", { count: results.length })}
      </p>
      {results.length === 0 ? (
        <p className="mt-6 rounded-[var(--radius-card)] bg-bg-subtle p-6 text-muted">{t("empty", { query })}</p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-testid="destination-list">
          {results.map((d) => (
            <li key={d.slug} className="rounded-[var(--radius-card)] border border-border bg-surface p-5">
              <MapPin aria-hidden className="size-5 text-accent" />
              <p className="mt-3 text-lg font-semibold text-text" lang="en">
                {d.name}
              </p>
              <p className="text-sm text-muted" lang="en">
                {d.region}
              </p>
              <p className="mt-3 text-xs font-medium text-muted">{t("guideStatus")}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
