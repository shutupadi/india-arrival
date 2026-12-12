export interface RateTable {
  /** All rates are "units of currency per 1 unit of base". */
  base: string;
  rates: Record<string, number>;
  /** ISO timestamp of when the provider last updated these rates. */
  updatedAt: string;
  providerId: string;
  providerName: string;
  attributionUrl?: string;
  /** True when these are development sample rates, not real market data. */
  isFixture: boolean;
}

export interface ExchangeRateProvider {
  id: string;
  name: string;
  getRates(base: string): Promise<RateTable>;
}
