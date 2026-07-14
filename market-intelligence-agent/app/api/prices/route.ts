import { NextResponse } from "next/server";
import { getMarketQuotes } from "@/lib/coingecko";

export const runtime = "nodejs";

export async function GET() {
  try {
    const quotes = await getMarketQuotes();
    return NextResponse.json({ quotes });
  } catch (err) {
    console.error("Failed to load market quotes", err);
    return NextResponse.json(
      { error: "Unable to reach CoinGecko right now." },
      { status: 502 }
    );
  }
}
