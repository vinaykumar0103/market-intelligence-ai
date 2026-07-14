"use client";

import { AssetQuote } from "@/lib/types";
import Sparkline from "./Sparkline";

export default function PriceCard({ quote }: { quote: AssetQuote }) {
  const positive = quote.change24h >= 0;

  return (
    <div className="group relative rounded-lg border border-ink-600 bg-ink-900 p-5 transition-colors hover:border-signal-amber/40">
      <div className="flex items-start justify-between">
        <div>
          <div className="font-display text-sm tracking-wide text-mist-300">
            {quote.name}
          </div>
          <div className="font-mono text-xs text-mist-400">{quote.symbol}/USD</div>
        </div>
        <span
          className={`font-mono text-xs px-1.5 py-0.5 rounded ${
            positive
              ? "text-signal-up bg-signal-up/10"
              : "text-signal-down bg-signal-down/10"
          }`}
        >
          {positive ? "+" : ""}
          {quote.change24h.toFixed(2)}%
        </span>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div className="font-mono tabular-nums text-2xl font-medium text-mist-100">
          $
          {quote.price.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: quote.price < 10 ? 4 : 2,
          })}
        </div>
        <Sparkline points={quote.sparkline} positive={positive} />
      </div>
    </div>
  );
}
