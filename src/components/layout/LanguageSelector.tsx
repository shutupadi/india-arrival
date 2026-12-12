"use client";

import { useCallback, useId, useMemo, useRef, useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, ChevronDown, Globe, X } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { LOCALES, type Locale } from "@/i18n/locales";
import type { LocaleCoverage } from "@/i18n/coverage";
import { rememberLocale } from "@/lib/locale-switch";
import { cn } from "@/lib/cn";

export function useSwitchLocale() {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const switchTo = useCallback(
    (locale: Locale, save = true) => {
      rememberLocale(locale, save);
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

export function LanguageSelector({ coverage }: { coverage: LocaleCoverage[] }) {
  const t = useTranslations("Language");
  const tc = useTranslations("Common");
  const locale = useLocale() as Locale;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [save, setSave] = useState(true);
  const { switchTo, isPending } = useSwitchLocale();
  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];
  const byCode = new Map(coverage.map((c) => [c.code, c]));
  // Each language's name in the visitor's current interface language, e.g. "Japanisch" in German.
  const names = useMemo(() => {
    try {
      return new Intl.DisplayNames([current.intl], { type: "language" });
    } catch {
      return null;
    }
  }, [current.intl]);
  const displayName = (l: (typeof LOCALES)[number]) => names?.of(l.code === "zh" ? "zh-Hans" : l.code) ?? l.englishName;

  const open = () => {
    setSave(true);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={t("current", { language: current.nativeName })}
        onClick={open}
        className="flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 text-[0.95rem] text-muted transition-colors hover:text-text"
        data-testid="language-button"
      >
        <Globe aria-hidden className="size-5" />
        <span className="hidden font-medium sm:inline">{current.nativeName}</span>
        <ChevronDown aria-hidden className="size-4" />
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(e) => {
          // Clicking the backdrop (the dialog element itself) closes it.
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto w-[min(48rem,calc(100vw-1.5rem))] max-h-[calc(100dvh-1.5rem)] overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface p-0 text-text shadow-[var(--shadow-soft)] backdrop:bg-black/40"
        data-testid="language-dialog"
      >
        <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col">
          <div className="flex items-center justify-between gap-4 px-5 pb-3 pt-5 sm:px-6">
            <h2 id={titleId} className="text-xl font-semibold text-text sm:text-2xl">
              {t("choose")}
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label={tc("close")}
              className="flex size-11 shrink-0 items-center justify-center rounded-lg text-muted hover:text-text"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <ul
            className="grid flex-1 grid-cols-1 gap-2 overflow-y-auto px-5 pb-2 min-[400px]:grid-cols-2 sm:grid-cols-3 sm:px-6"
            aria-busy={isPending}
          >
            {LOCALES.map((l) => {
              const selected = l.code === locale;
              return (
                <li key={l.code}>
                  <button
                    type="button"
                    aria-current={selected ? "true" : undefined}
                    onClick={() => {
                      close();
                      if (selected) rememberLocale(l.code, save);
                      else switchTo(l.code, save);
                    }}
                    className={cn(
                      "flex min-h-14 w-full flex-col justify-center rounded-[var(--radius-control)] border px-3 py-2 text-start transition-colors",
                      selected ? "border-brand bg-brand text-on-brand" : "border-border bg-surface hover:border-brand",
                    )}
                    data-testid={`language-option-${l.code}`}
                  >
                    <span className="flex items-start gap-2">
                      <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
                        <span lang={l.intl} dir={l.dir} className="whitespace-nowrap font-semibold">
                          {l.nativeName}
                        </span>
                        {displayName(l) !== l.nativeName && (
                          <span className={cn("text-sm", selected ? "opacity-85" : "text-muted")} suppressHydrationWarning>
                            {displayName(l)}
                          </span>
                        )}
                      </span>
                      {selected && <Check aria-hidden className="mt-1 size-4 shrink-0" />}
                    </span>
                    <span className={cn("mt-0.5 block text-xs", selected ? "opacity-85" : "text-muted")}>
                      <StatusLabel coverage={byCode.get(l.code)} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-border px-5 py-4 sm:px-6">
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[0.95rem] text-text">
              <input
                type="checkbox"
                checked={save}
                onChange={(e) => setSave(e.target.checked)}
                className="size-5 shrink-0 accent-[var(--color-brand)]"
                data-testid="language-save"
              />
              {t("save")}
            </label>
            <p className="mt-1 text-xs text-muted">{t("note")}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
