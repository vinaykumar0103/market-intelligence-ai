"use client";

import { AssetQuote } from "@/lib/types";

export default function PriceTicker({ quotes }: { quotes: AssetQuote[] }) {
  const items = quotes.length ? [...quotes, ...quotes] : [];

  return (
    <div className="border-b border-ink-600 bg-ink-900/60 overflow-hidden">
      <div className="flex w-max animate-[scroll_28s_linear_infinite] py-2">
        {items.map((q, i) => {
          const positive = q.change24h >= 0;
          return (
            <div
              key={`${q.id}-${i}`}
              className="flex items-center gap-2 px-6 font-mono text-xs whitespace-nowrap"
            >
              <span className="text-mist-300">{q.symbol}</span>
              <span className="text-mist-100 tabular-nums">
                ${q.price.toLocaleString()}
              </span>
              <span className={positive ? "text-signal-up" : "text-signal-down"}>
                {positive ? "▲" : "▼"} {Math.abs(q.change24h).toFixed(2)}%
              </span>
              <span className="text-ink-600 pl-4">/</span>
            </div>
          );
        })}
      </div>
      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
