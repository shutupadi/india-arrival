import { NextResponse } from "next/server";
import { getExchangeRates } from "@/lib/currency";

export const revalidate = 21600; // 6 hours

export async function GET() {
  const table = await getExchangeRates("USD");
  return NextResponse.json(table, {
    headers: { "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400" },
  });
}
