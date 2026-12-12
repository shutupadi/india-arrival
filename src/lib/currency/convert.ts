import type { RateTable } from "./types";

/**
 * Convert an amount between currencies using a rate table with any base.
 * Returns null when either currency is missing from the table.
 */
export function convert(amount: number, from: string, to: string, table: RateTable): number | null {
  if (!Number.isFinite(amount)) return null;
  if (from === to) return amount;
  const rateFrom = from === table.base ? 1 : table.rates[from];
  const rateTo = to === table.base ? 1 : table.rates[to];
  if (!rateFrom || !rateTo || rateFrom <= 0 || rateTo <= 0) return null;
  return (amount / rateFrom) * rateTo;
}

/**
 * Round an approximate converted value so it does not look more precise than it is.
 * Keeps 2 significant figures for small values and whole units for larger ones.
 */
export function roundApproximate(value: number): number {
  const abs = Math.abs(value);
  if (abs === 0) return 0;
  if (abs < 1) return Number(value.toPrecision(2));
  if (abs < 10) return Math.round(value * 10) / 10;
  if (abs < 10_000) return Math.round(value);
  return Math.round(value / 10) * 10;
}

export function formatMoney(amount: number, currency: string, locale: string, options: { approximate?: boolean } = {}): string {
  const value = options.approximate ? roundApproximate(amount) : amount;
  const isWhole = Number.isInteger(value);
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    // INR is shown in the Indian digit grouping when the locale supports it.
    minimumFractionDigits: isWhole ? 0 : undefined,
    maximumFractionDigits: isWhole ? 0 : 2,
  }).format(value);
}

/** Localised currency display name, e.g. "Euro" or "Euro" in German. */
export function currencyName(code: string, locale: string): string {
  try {
    return new Intl.DisplayNames([locale], { type: "currency" }).of(code) ?? code;
  } catch {
    return code;
  }
}
