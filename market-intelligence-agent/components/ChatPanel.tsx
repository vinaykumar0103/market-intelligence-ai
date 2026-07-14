"use client";

import { useRef, useState } from "react";
import { ChatMessage } from "@/lib/types";

const SUGGESTIONS = ["Summarize ETH right now", "Is BTC overextended?", "Explain SOL's 24h move"];

export default function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const next = [...messages, { role: "user" as const, content: trimmed }];
    setMessages(next);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Request failed");
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
      requestAnimationFrame(() =>
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
      );
    }
  }

  return (
    <div className="flex h-full flex-col rounded-lg border border-ink-600 bg-ink-900">
      <div className="flex items-center gap-2 border-b border-ink-600 px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-signal-up" />
        <span className="font-display text-sm tracking-wide text-mist-200">AI Analyst</span>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.length === 0 && (
          <div className="space-y-3">
            <p className="font-mono text-xs text-mist-400">
              Ask about current prices, trend, or what might be driving a move. Answers are grounded
              in the live data on this page — not financial advice.
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded border border-ink-600 px-2.5 py-1 font-mono text-xs text-mist-300 hover:border-signal-amber/50 hover:text-signal-amber"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
            <div
              className={`inline-block max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                m.role === "user"
                  ? "bg-signal-amber/10 text-mist-100"
                  : "bg-ink-800 text-mist-200"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="font-mono text-xs text-mist-400">analyzing…</div>
        )}
        {error && (
          <div className="font-mono text-xs text-signal-down">{error}</div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 border-t border-ink-600 p-3"
      >
        <span className="font-mono text-signal-amber">&gt;</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about BTC, ETH, SOL…"
          className="flex-1 bg-transparent font-mono text-sm text-mist-100 placeholder:text-mist-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded bg-signal-amber/90 px-3 py-1.5 font-mono text-xs font-medium text-ink-950 disabled:opacity-40"
        >
          Send
        </button>
      </form>
    </div>
  );
}
