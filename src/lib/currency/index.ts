import "server-only";
import type { ExchangeRateProvider, RateTable } from "./types";
import { fixtureProvider } from "./providers/fixture";
import { openErApiProvider } from "./providers/open-er-api";

const providers: Record<string, ExchangeRateProvider> = {
  fixture: fixtureProvider,
  "open-er-api": openErApiProvider,
};

/** Integration layer: swap providers with EXCHANGE_RATE_PROVIDER without touching callers. */
export async function getExchangeRates(base = "USD"): Promise<RateTable> {
  const id = process.env.EXCHANGE_RATE_PROVIDER ?? "open-er-api";
  const provider = providers[id] ?? fixtureProvider;
  try {
    return await provider.getRates(base);
  } catch (error) {
    console.warn(`[exchange-rates] ${provider.id} failed, using development fixture`, error);
    return fixtureProvider.getRates(base);
  }
}
