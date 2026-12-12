"use client";

import { useLocale, useTranslations } from "next-intl";
import { useCurrency } from "@/lib/preferences/currency";
import { useRates } from "@/lib/currency/useRates";
import { convert, formatMoney } from "@/lib/currency/convert";
import { getLocaleDefinition } from "@/i18n/locales";

/** "₹1,100 ≈ $13": the official rupee price first, then an approximate conversion. */
export function InrPrice({ amount }: { amount: number }) {
  const t = useTranslations("Destination");
  const intl = getLocaleDefinition(useLocale()).intl;
  const currency = useCurrency();
  const rates = useRates();
  if (amount === 0) return <span className="font-semibold text-text">{t("free")}</span>;
  const converted = rates && currency !== "INR" ? convert(amount, "INR", currency, rates) : null;
  return (
    <span className="whitespace-nowrap">
      <span className="font-semibold text-text">{formatMoney(amount, "INR", "en-IN")}</span>
      {converted !== null && (
        <span className="ms-2 text-sm text-muted" data-testid="price-converted">
          {t("approx", { amount: formatMoney(converted, currency, intl, { approximate: true }) })}
          {rates?.isFixture ? "*" : ""}
        </span>
      )}
    </span>
  );
}
