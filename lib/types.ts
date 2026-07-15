export type AssetId = "bitcoin" | "ethereum" | "solana" | "dogecoin";

export interface AssetQuote {
  id: AssetId;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  sparkline: number[];
  lastUpdated: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatRequestBody {
  messages: ChatMessage[];
}
