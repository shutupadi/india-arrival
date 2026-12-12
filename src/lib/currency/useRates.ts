"use client";

import { useEffect, useState } from "react";
import type { RateTable } from "./types";

let pending: Promise<RateTable | null> | null = null;

/** Fetch the rate table once per page load and share it between components. */
export function useRates(): RateTable | null {
  const [table, setTable] = useState<RateTable | null>(null);
  useEffect(() => {
    pending ??= fetch("/api/exchange-rates")
      .then((r) => (r.ok ? (r.json() as Promise<RateTable>) : null))
      .catch(() => null);
    let active = true;
    pending.then((t) => active && setTable(t));
    return () => {
      active = false;
    };
  }, []);
  return table;
}
