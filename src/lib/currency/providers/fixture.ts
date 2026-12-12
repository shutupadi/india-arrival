import type { ExchangeRateProvider, RateTable } from "../types";

/**
 * DEVELOPMENT FIXTURE — these are illustrative sample values, NOT market rates.
 * The UI always labels them as sample data. Used when no live provider is
 * configured or the live provider is unreachable.
 */
const SAMPLE_PER_USD: Record<string, number> = {
  USD: 1,
  INR: 85,
  EUR: 0.9,
  GBP: 0.78,
  AUD: 1.5,
  CAD: 1.37,
  JPY: 150,
  CNY: 7.2,
  AED: 3.67,
  SAR: 3.75,
  SGD: 1.34,
  BDT: 120,
  NPR: 136,
  CHF: 0.88,
  NZD: 1.65,
  HKD: 7.8,
  KRW: 1380,
  THB: 35,
  MYR: 4.5,
  LKR: 300,
  ZAR: 18,
  RUB: 90,
  BRL: 5.5,
  SEK: 10.5,
  QAR: 3.64,
  KWD: 0.31,
};

export const fixtureProvider: ExchangeRateProvider = {
  id: "fixture",
  name: "Development sample rates",
  async getRates(base: string): Promise<RateTable> {
    const baseRate = SAMPLE_PER_USD[base] ?? 1;
    const rates = Object.fromEntries(Object.entries(SAMPLE_PER_USD).map(([code, perUsd]) => [code, perUsd / baseRate]));
    return {
      base: SAMPLE_PER_USD[base] ? base : "USD",
      rates,
      updatedAt: "2026-01-01T00:00:00.000Z",
      providerId: this.id,
      providerName: this.name,
      isFixture: true,
    };
  },
};
