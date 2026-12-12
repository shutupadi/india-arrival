/** Currencies offered in the selector. INR is always shown alongside the selected currency. */
export const CURRENCIES = [
  "INR",
  "USD",
  "EUR",
  "GBP",
  "AUD",
  "CAD",
  "JPY",
  "CNY",
  "AED",
  "SAR",
  "SGD",
  "BDT",
  "NPR",
  "CHF",
  "NZD",
  "HKD",
  "KRW",
  "THB",
  "MYR",
  "LKR",
  "ZAR",
  "RUB",
  "BRL",
  "SEK",
  "QAR",
  "KWD",
] as const;

export type CurrencyCode = (typeof CURRENCIES)[number];
export const DEFAULT_CURRENCY: CurrencyCode = "USD";

export function isCurrency(value: unknown): value is CurrencyCode {
  return typeof value === "string" && (CURRENCIES as readonly string[]).includes(value);
}
