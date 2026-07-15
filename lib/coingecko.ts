import { AssetId, AssetQuote } from "./types";

const COINGECKO_IDS: AssetId[] = ["bitcoin", "ethereum", "solana", "dogecoin"]
const SYMBOLS: Record<AssetId, string> = {
  bitcoin: "BTC",
  ethereum: "ETH",
  solana: "SOL",
  dogecoin: "DOGE",
};

// Free-tier CoinGecko allows ~10-30 req/min depending on the day.
// We cache server-side for CACHE_TTL_MS so a busy dashboard with several
// tabs open doesn't burn through the quota.
const CACHE_TTL_MS = 15_000;
let cache: { data: AssetQuote[]; fetchedAt: number } | null = null;

interface CoinGeckoMarketResponse {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  sparkline_in_7d?: { price: number[] };
}

export async function getMarketQuotes(): Promise<AssetQuote[]> {
  if (cache && Date.now() - cache.fetchedAt < CACHE_TTL_MS) {
    return cache.data;
  }

  const url = new URL("https://api.coingecko.com/api/v3/coins/markets");
  url.searchParams.set("vs_currency", "usd");
  url.searchParams.set("ids", COINGECKO_IDS.join(","));
  url.searchParams.set("sparkline", "true");
  url.searchParams.set("price_change_percentage", "24h");

  const res = await fetch(url.toString(), {
    headers: { accept: "application/json" },
    // Next.js server fetch cache — belt-and-suspenders alongside our own cache
    next: { revalidate: 15 },
  });

  if (!res.ok) {
    if (cache) return cache.data; // serve stale data rather than erroring out
    throw new Error(`CoinGecko request failed: ${res.status}`);
  }

  const raw = (await res.json()) as CoinGeckoMarketResponse[];

  const data: AssetQuote[] = COINGECKO_IDS.map((id) => {
    const match = raw.find((r) => r.id === id);
    return {
      id,
      symbol: SYMBOLS[id],
      name: match?.name ?? id,
      price: match?.current_price ?? 0,
      change24h: match?.price_change_percentage_24h ?? 0,
      sparkline: match?.sparkline_in_7d?.price?.slice(-48) ?? [],
      lastUpdated: new Date().toISOString(),
    };
  });

  cache = { data, fetchedAt: Date.now() };
  return data;
}
