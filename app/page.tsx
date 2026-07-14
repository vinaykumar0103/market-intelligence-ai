"use client";

import { useEffect, useState } from "react";
import { AssetQuote } from "@/lib/types";
import PriceTicker from "@/components/PriceTicker";
import PriceCard from "@/components/PriceCard";
import ChatPanel from "@/components/ChatPanel";

const POLL_INTERVAL_MS = 20_000;

export default function DashboardPage() {
  const [quotes, setQuotes] = useState<AssetQuote[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/prices");
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Failed to load prices");
        if (!cancelled) {
          setQuotes(data.quotes);
          setUpdatedAt(new Date());
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load prices");
        }
      }
    }

    load();
    const id = setInterval(load, POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return (
    <main className="min-h-screen">
      <PriceTicker quotes={quotes} />

      <div className="mx-auto max-w-6xl px-6 py-10">
        <header className="mb-8 flex items-end justify-between">
          <div>
            <h1 className="font-display text-2xl font-medium text-mist-100">Signal</h1>
            <p className="font-mono text-xs text-mist-400 mt-1">
              Live market intelligence — Phase 1 &amp; 2 foundation
            </p>
          </div>
          <div className="font-mono text-xs text-mist-400">
            {updatedAt ? `updated ${updatedAt.toLocaleTimeString()}` : "loading…"}
          </div>
        </header>

        {error && (
          <div className="mb-6 rounded border border-signal-down/40 bg-signal-down/10 px-4 py-3 font-mono text-xs text-signal-down">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
            {(quotes.length ? quotes : Array.from({ length: 3 })).map((q, i) =>
              q ? (
                <PriceCard key={(q as AssetQuote).id} quote={q as AssetQuote} />
              ) : (
                <div
                  key={i}
                  className="h-[122px] animate-pulse rounded-lg border border-ink-600 bg-ink-900"
                />
              )
            )}
          </div>

          <div className="h-[520px] lg:h-auto">
            <ChatPanel />
          </div>
        </div>
      </div>
    </main>
  );
}
