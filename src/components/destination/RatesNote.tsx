"use client";

import { useTranslations } from "next-intl";
import { useRates } from "@/lib/currency/useRates";
import { useCurrency } from "@/lib/preferences/currency";

export function RatesNote() {
  const t = useTranslations("Destination");
  const rates = useRates();
  const currency = useCurrency();
  if (!rates || currency === "INR") return null;
  return (
    <p className="mt-2 text-xs text-muted">
      {t("ratesNote")} {rates.isFixture && t("ratesFixture")}
    </p>
  );
}
