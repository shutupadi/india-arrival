import { z } from "zod";
import type { ExchangeRateProvider, RateTable } from "../types";

/**
 * ExchangeRate-API open access endpoint (no API key, free, daily updates).
 * Terms require visible attribution, which the UI renders from `attributionUrl`.
 * Docs: https://www.exchangerate-api.com/docs/free
 */
const ResponseSchema = z.object({
  result: z.literal("success"),
  base_code: z.string(),
  time_last_update_unix: z.number(),
  rates: z.record(z.string(), z.number()),
});

export const openErApiProvider: ExchangeRateProvider = {
  id: "open-er-api",
  name: "ExchangeRate-API",
  async getRates(base: string): Promise<RateTable> {
    const res = await fetch(`https://open.er-api.com/v6/latest/${encodeURIComponent(base)}`, {
      next: { revalidate: 60 * 60 * 6 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`open-er-api responded ${res.status}`);
    const data = ResponseSchema.parse(await res.json());
    return {
      base: data.base_code,
      rates: data.rates,
      updatedAt: new Date(data.time_last_update_unix * 1000).toISOString(),
      providerId: this.id,
      providerName: this.name,
      attributionUrl: "https://www.exchangerate-api.com",
      isFixture: false,
    };
  },
};
