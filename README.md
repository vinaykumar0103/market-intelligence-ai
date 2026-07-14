<<<<<<< HEAD
# Signal — AI Market Intelligence Agent (Phase 1 + 2)

A working foundation for the full roadmap: a live crypto dashboard (BTC/ETH/SOL via CoinGecko)
plus an AI chat panel that answers questions grounded in that live data.

## What's included

- **Live prices** — `app/api/prices/route.ts` fetches CoinGecko server-side (keeps your
  requests off the client, avoids CORS, and caches for 15s to stay under the free-tier rate limit).
- **AI Analyst chat** — `app/api/chat/route.ts` injects the current prices into the system
  prompt so answers reference real numbers instead of guessing.
- **Dashboard UI** — scrolling ticker, price cards with sparklines, terminal-styled chat, all in
  Tailwind with no external chart library (keeps the bundle light for later phases).

## Setup

```bash
npm install
cp .env.example .env.local
# edit .env.local and add your OPENAI_API_KEY
npm run dev
```

Open http://localhost:3000. Prices load immediately (no key needed — CoinGecko's public API
is free). The chat panel needs `OPENAI_API_KEY` set in `.env.local`.

## Notes on the model name

`OPENAI_MODEL` defaults to `gpt-4o-mini` in `.env.example` as a safe, cheap baseline. OpenAI's
lineup moves fast — check https://platform.openai.com/docs/models for whatever's current and
cost-appropriate before you rely on this in production.

## Where this fits in the bigger roadmap

This covers Phase 1 (dashboard) and Phase 2 (AI chat) from the full plan. The structure is set
up so later phases slot in cleanly:

- `lib/coingecko.ts` → swap/extend for Binance, add more assets
- `app/api/chat/route.ts` → this is where Phase 3's agent tool-calling logic goes (give the
  model a `getNews` / `getOnChainData` tool instead of just pre-baked context)
- `components/` → add a `NewsPanel`, `IndicatorPanel`, `AlertsFeed` following the same pattern
- Add Redis here before Phase 4 (news) or Phase 7 (on-chain) — you'll hit free-tier API rate
  limits fast once you're pulling from multiple sources

## Known limitations (by design, for this phase)

- No auth, no database, no persistence — chat history resets on refresh
- No technical indicators yet (Phase 5)
- No alerts (Phase 10)
- Single OpenAI call per message, no streaming — fine for now, worth adding once responses
  get longer
=======
# market-intelligence-agent
>>>>>>> e70749b27ac08c4a95ff3b544f9a1a73dfb7e3bb
