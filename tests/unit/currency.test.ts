import { describe, expect, it } from "vitest";
import { convert, formatMoney, roundApproximate } from "@/lib/currency/convert";
import type { RateTable } from "@/lib/currency/types";
import { fixtureProvider } from "@/lib/currency/providers/fixture";

const table: RateTable = {
  base: "USD",
  rates: { USD: 1, INR: 80, EUR: 0.8, JPY: 160 },
  updatedAt: "2026-01-01T00:00:00Z",
  providerId: "test",
  providerName: "Test",
  isFixture: true,
};

describe("convert", () => {
  it("returns the same amount for the same currency", () => {
    expect(convert(2500, "INR", "INR", table)).toBe(2500);
  });
  it("converts through the base currency", () => {
    expect(convert(2500, "INR", "EUR", table)).toBeCloseTo(25);
    expect(convert(80, "INR", "USD", table)).toBeCloseTo(1);
    expect(convert(1, "USD", "INR", table)).toBeCloseTo(80);
  });
  it("returns null for unknown currencies or invalid amounts", () => {
    expect(convert(100, "INR", "XYZ", table)).toBeNull();
    expect(convert(Number.NaN, "INR", "USD", table)).toBeNull();
  });
});

describe("roundApproximate", () => {
  it("avoids false precision", () => {
    expect(roundApproximate(0.01234)).toBe(0.012);
    expect(roundApproximate(3.456)).toBe(3.5);
    expect(roundApproximate(29.41)).toBe(29);
    expect(roundApproximate(12345)).toBe(12350);
    expect(roundApproximate(0)).toBe(0);
  });
});

describe("formatMoney", () => {
  it("uses Indian digit grouping for INR in Indian English", () => {
    expect(formatMoney(250000, "INR", "en-IN")).toBe("₹2,50,000");
  });
  it("formats approximate values in the selected locale", () => {
    expect(formatMoney(29.41, "EUR", "de", { approximate: true })).toMatch(/29\s?€/);
    expect(formatMoney(3.456, "USD", "en", { approximate: true })).toBe("$3.50");
  });
});

describe("fixture provider", () => {
  it("is always flagged as sample data", async () => {
    const rates = await fixtureProvider.getRates("USD");
    expect(rates.isFixture).toBe(true);
    expect(rates.rates.INR).toBeGreaterThan(0);
  });
  it("rebases to the requested currency", async () => {
    const rates = await fixtureProvider.getRates("EUR");
    expect(rates.base).toBe("EUR");
    expect(rates.rates.EUR).toBeCloseTo(1);
  });
});
