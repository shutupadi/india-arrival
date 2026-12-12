"use client";

import { useCallback, useId, useRef, useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, ChevronDown, Globe } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { LOCALES, type Locale } from "@/i18n/locales";
import type { LocaleCoverage } from "@/i18n/coverage";
import { rememberLocale } from "@/lib/locale-switch";
import { useDismissable } from "@/lib/useDismissable";
import { cn } from "@/lib/cn";

export function useSwitchLocale() {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const switchTo = useCallback(
    (locale: Locale) => {
      rememberLocale(locale);
      // Keep the current page and its query string (e.g. filters) when switching.
      const search = typeof window !== "undefined" ? window.location.search : "";
      const hash = typeof window !== "undefined" ? window.location.hash : "";
      startTransition(() => {
        router.replace(`${pathname}${search}${hash}`, { locale, scroll: false });
      });
    },
    [router, pathname],
  );
  return { switchTo, isPending };
}

export function StatusLabel({ coverage }: { coverage?: LocaleCoverage }) {
  const t = useTranslations("Language");
  if (!coverage) return null;
  switch (coverage.status) {
    case "complete":
      return <>{t("statusComplete")}</>;
    case "draft":
      return <>{t("statusDraft")}</>;
    case "partial":
      return <>{t("statusPartial", { percent: coverage.percent })}</>;
    default:
      return <>{t("statusFallback")}</>;
  }
}

export function LanguageSelector({ coverage, compact = false }: { coverage: LocaleCoverage[]; compact?: boolean }) {
  const t = useTranslations("Language");
  const locale = useLocale() as Locale;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const close = useCallback(() => setOpen(false), []);
  useDismissable(ref, open, close);
  const { switchTo, isPending } = useSwitchLocale();
  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];
  const byCode = new Map(coverage.map((c) => [c.code, c]));

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={t("current", { language: current.nativeName })}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 text-[0.95rem] text-muted transition-colors hover:text-text"
        data-testid="language-button"
      >
        <Globe aria-hidden className="size-5" />
        {!compact && <span className="font-medium">{current.nativeName}</span>}
        <ChevronDown aria-hidden className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label={t("choose")}
          className="absolute end-0 top-full z-50 mt-2 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface shadow-[var(--shadow-soft)]"
        >
          <p className="border-b border-border px-4 py-3 text-sm font-semibold text-text">{t("choose")}</p>
          <ul className="max-h-[min(60vh,26rem)] overflow-y-auto py-1" aria-busy={isPending}>
            {LOCALES.map((l) => {
              const selected = l.code === locale;
              return (
                <li key={l.code}>
                  <button
                    type="button"
                    lang={l.intl}
                    dir={l.dir}
                    aria-current={selected ? "true" : undefined}
                    onClick={() => {
                      setOpen(false);
                      if (!selected) switchTo(l.code);
                    }}
                    className={cn(
                      "flex min-h-12 w-full items-center gap-3 px-4 py-2 text-start transition-colors hover:bg-bg-subtle",
                      selected && "bg-brand-soft",
                    )}
                    data-testid={`language-option-${l.code}`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium text-text">{l.nativeName}</span>
                      <span className="block text-xs text-muted" lang={locale} dir="auto">
                        <StatusLabel coverage={byCode.get(l.code)} />
                      </span>
                    </span>
                    {selected && <Check aria-hidden className="size-4 shrink-0 text-brand" />}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="border-t border-border px-4 py-3 text-xs text-muted">{t("note")}</p>
        </div>
      )}
    </div>
  );
}
