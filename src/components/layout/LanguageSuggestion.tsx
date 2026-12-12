"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Globe, X } from "lucide-react";
import { LOCALES, matchPreferredLocale, type Locale } from "@/i18n/locales";
import { LOCALE_COOKIE } from "@/i18n/routing";
import type { LocaleCoverage } from "@/i18n/coverage";
import { useSwitchLocale } from "./LanguageSelector";
import { Container } from "@/components/ui/Container";

const STORAGE_KEY = "ia:lang-suggestion";

/**
 * On a first visit, suggest the browser's preferred language instead of
 * redirecting automatically. Dismissal or any explicit choice is remembered.
 */
export function LanguageSuggestion({ coverage }: { coverage: LocaleCoverage[] }) {
  const t = useTranslations("Language");
  const locale = useLocale() as Locale;
  const { switchTo } = useSwitchLocale();
  const [suggested, setSuggested] = useState<Locale | null>(null);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) return;
      if (document.cookie.split("; ").some((c) => c.startsWith(`${LOCALE_COOKIE}=`))) return;
    } catch {
      return;
    }
    const match = matchPreferredLocale(navigator.languages ?? [navigator.language]);
    const cov = coverage.find((c) => c.code === match);
    // Only suggest languages with at least some translated interface text.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads browser-only APIs after mount
    if (match && match !== locale && cov && cov.status !== "fallback") setSuggested(match);
  }, [coverage, locale]);

  if (!suggested) return null;
  const def = LOCALES.find((l) => l.code === suggested)!;
  const cov = coverage.find((c) => c.code === suggested);
  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "dismissed");
    } catch {
      /* ignore */
    }
    setSuggested(null);
  };

  return (
    <div role="region" aria-label={t("label")} className="border-b border-border bg-brand-soft" data-testid="language-suggestion">
      <Container className="flex flex-wrap items-center gap-3 py-2.5 text-sm">
        <Globe aria-hidden className="size-4 shrink-0 text-brand" />
        <p className="min-w-0 flex-1 text-text" dir="auto">
          {t(cov?.status === "complete" ? "suggestion" : "suggestionPartial", { language: def.nativeName })}
        </p>
        <button
          type="button"
          onClick={() => {
            setSuggested(null);
            switchTo(suggested);
          }}
          className="min-h-10 rounded-lg bg-brand px-4 font-medium text-on-brand hover:bg-brand-hover"
          lang={def.intl}
        >
          {t("switch")} · {def.nativeName}
        </button>
        <button type="button" onClick={dismiss} className="flex min-h-10 items-center gap-1 rounded-lg px-3 text-muted hover:text-text">
          <X aria-hidden className="size-4" />
          {t("dismiss")}
        </button>
      </Container>
    </div>
  );
}
