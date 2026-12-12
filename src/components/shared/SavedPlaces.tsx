"use client";

import { useTranslations } from "next-intl";
import { MapPin, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { removeSavedPlace, useSavedPlaces } from "@/lib/preferences/saved-places";

export function SavedPlaces() {
  const t = useTranslations("Trips");
  const places = useSavedPlaces();
  return (
    <section aria-labelledby="saved-title" className="mt-10">
      <h2 id="saved-title" className="font-serif text-2xl font-medium text-text">
        {t("savedTitle")}
      </h2>
      {places.length === 0 ? (
        <p className="mt-3 text-muted">{t("savedEmpty")}</p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-testid="saved-places">
          {places.map((p) => {
            const [dest, attraction] = p.id.split("/");
            return (
              <li key={p.id} className="flex items-center gap-3 rounded-[var(--radius-card)] border border-border bg-surface p-4">
                <MapPin aria-hidden className="size-5 shrink-0 text-accent" />
                <Link
                  href={`/explore/${dest}${attraction ? `#${attraction}` : ""}`}
                  className="min-w-0 flex-1 truncate font-medium text-text hover:text-brand"
                  lang="en"
                >
                  {p.name}
                </Link>
                <button
                  type="button"
                  onClick={() => removeSavedPlace(p.id)}
                  aria-label={t("remove", { name: p.name })}
                  className="flex size-10 items-center justify-center rounded-lg text-muted hover:text-text"
                >
                  <X aria-hidden className="size-4" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
