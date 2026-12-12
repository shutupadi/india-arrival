"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { useCurrency } from "@/lib/preferences/currency";
import { convert, formatMoney } from "@/lib/currency/convert";
import type { RateTable } from "@/lib/currency/types";
import { getLocaleDefinition } from "@/i18n/locales";
import { CurrencySelector } from "@/components/layout/CurrencySelector";

type State = { status: "loading" } | { status: "error" } | { status: "ready"; table: RateTable };

export function CurrencyConverter() {
  const t = useTranslations("Essentials.converter");
  const format = useFormatter();
  const intl = getLocaleDefinition(useLocale()).intl;
  const currency = useCurrency();
  const id = useId();
  const [amount, setAmount] = useState("2500");
  const [state, setState] = useState<State>({ status: "loading" });

  const load = useCallback(async () => {
    setState({ status: "loading" });
    try {
      const res = await fetch("/api/exchange-rates");
      if (!res.ok) throw new Error(String(res.status));
      setState({ status: "ready", table: (await res.json()) as RateTable });
    } catch {
      setState({ status: "error" });
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch
    void load();
  }, [load]);

  const value = Number(amount);
  const invalid = amount.trim() === "" || !Number.isFinite(value) || value < 0;
  const converted = state.status === "ready" && !invalid ? convert(value, "INR", currency, state.table) : null;

  return (
    <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6" data-testid="currency-converter">
      <h2 className="text-xl font-semibold text-text">{t("title")}</h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id} className="block text-sm font-medium text-text">
            {t("amountInr")}
          </label>
          <input
            id={id}
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))}
            aria-invalid={invalid}
            aria-describedby={invalid ? `${id}-error` : undefined}
            className="mt-2 min-h-12 w-full rounded-[var(--radius-control)] border border-border bg-bg px-3 text-lg text-text aria-[invalid=true]:border-danger"
            data-testid="converter-amount"
          />
          {invalid && (
            <p id={`${id}-error`} className="mt-2 text-sm text-danger">
              {t("invalid")}
            </p>
          )}
        </div>
        <div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-text">{t("approx")}</span>
            <CurrencySelector />
          </div>
          <div className="mt-1 min-h-12 text-3xl font-semibold text-text" aria-live="polite" data-testid="converter-result">
            {state.status === "loading" && <span className="text-base font-normal text-muted">{t("loading")}</span>}
            {state.status === "ready" && converted !== null && <>≈ {formatMoney(converted, currency, intl, { approximate: true })}</>}
          </div>
        </div>
      </div>

      {state.status === "error" && (
        <div role="alert" className="mt-5 flex flex-wrap items-center gap-3 rounded-lg bg-danger-soft p-4 text-sm text-danger">
          <AlertTriangle aria-hidden className="size-4" />
          <span className="flex-1">{t("error")}</span>
          <button type="button" onClick={load} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 font-medium underline">
            <RefreshCw aria-hidden className="size-4" />
            {t("retry")}
          </button>
        </div>
      )}

      {state.status === "ready" && (
        <div className="mt-5 space-y-2 text-xs text-muted">
          {state.table.isFixture && (
            <p
              className="flex items-center gap-2 rounded-lg bg-accent-soft p-3 text-sm font-medium text-accent-text"
              data-testid="fixture-warning"
            >
              <AlertTriangle aria-hidden className="size-4 shrink-0" />
              {t("fixtureWarning")}
            </p>
          )}
          <p>
            {t("updated", {
              date: format.dateTime(new Date(state.table.updatedAt), { dateStyle: "medium", timeStyle: "short" }),
              provider: state.table.providerName,
            })}
            {state.table.attributionUrl && (
              <>
                {" · "}
                <a href={state.table.attributionUrl} target="_blank" rel="noopener noreferrer" className="underline">
                  {t("attribution")}
                </a>
              </>
            )}
          </p>
          <p>{t("disclaimer")}</p>
        </div>
      )}
    </div>
  );
}
