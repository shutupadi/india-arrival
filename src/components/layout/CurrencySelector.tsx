"use client";

import { useCallback, useId, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, ChevronDown } from "lucide-react";
import { CURRENCIES, type CurrencyCode } from "@/config/currencies";
import { setCurrency, useCurrency } from "@/lib/preferences/currency";
import { currencyName } from "@/lib/currency/convert";
import { getLocaleDefinition } from "@/i18n/locales";
import { useDismissable } from "@/lib/useDismissable";
import { cn } from "@/lib/cn";

export function CurrencySelector({ align = "end" }: { align?: "start" | "end" }) {
  const t = useTranslations("Currency");
  const locale = useLocale();
  const intl = getLocaleDefinition(locale).intl;
  const currency = useCurrency();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);
  useDismissable(ref, open, close);

  const options = useMemo(() => CURRENCIES.map((code) => ({ code, name: currencyName(code, intl) })), [intl]);
  const q = query.trim().toLowerCase();
  const filtered = q ? options.filter((o) => o.code.toLowerCase().includes(q) || o.name.toLowerCase().includes(q)) : options;

  const choose = (code: CurrencyCode) => {
    setCurrency(code);
    close();
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${t("label")}: ${currency}`}
        onClick={() => (open ? close() : setOpen(true))}
        className="flex min-h-11 items-center gap-1 rounded-lg px-2.5 text-[0.95rem] font-medium text-muted transition-colors hover:text-text"
        data-testid="currency-button"
      >
        <span suppressHydrationWarning>{currency}</span>
        <ChevronDown aria-hidden className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label={t("choose")}
          className={cn(
            "absolute top-full z-50 mt-2 w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface shadow-[var(--shadow-soft)]",
            align === "end" ? "end-0" : "start-0",
          )}
        >
          <div className="border-b border-border p-3">
            <label className="sr-only" htmlFor={`${panelId}-search`}>
              {t("search")}
            </label>
            <input
              id={`${panelId}-search`}
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("search")}
              className="min-h-11 w-full rounded-lg border border-border bg-bg px-3 text-base text-text placeholder:text-muted"
            />
          </div>
          <ul className="max-h-[min(55vh,22rem)] overflow-y-auto py-1">
            {filtered.length === 0 && <li className="px-4 py-3 text-sm text-muted">{t("noResults", { query })}</li>}
            {filtered.map((o) => {
              const selected = o.code === currency;
              return (
                <li key={o.code}>
                  <button
                    type="button"
                    aria-current={selected ? "true" : undefined}
                    onClick={() => choose(o.code)}
                    className={cn(
                      "flex min-h-11 w-full items-center gap-3 px-4 text-start transition-colors hover:bg-bg-subtle",
                      selected && "bg-brand-soft",
                    )}
                    data-testid={`currency-option-${o.code}`}
                  >
                    <span className="w-12 shrink-0 font-semibold text-text">{o.code}</span>
                    <span className="min-w-0 flex-1 truncate text-sm text-muted">{o.name}</span>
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
