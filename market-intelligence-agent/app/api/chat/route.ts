import { NextResponse } from "next/server";
import OpenAI from "openai";
import { getMarketQuotes } from "@/lib/coingecko";
import { ChatRequestBody } from "@/lib/types";

export const runtime = "nodejs";

// Set OPENAI_MODEL in your .env.local — OpenAI's naming changes over time,
// so check https://platform.openai.com/docs/models for the current slug
// before relying on this default.
const MODEL = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

export async function POST(req: Request) {
    console.log("===== ENV DEBUG =====");
  console.log("Working Directory:", process.cwd());
  console.log("API KEY:", process.env.OPENAI_API_KEY);
  console.log("MODEL:", process.env.OPENAI_MODEL);

  
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not set on the server." },
      { status: 500 }
    );
  }
  console.log("API KEY:", process.env.OPENAI_API_KEY);
console.log("MODEL:", process.env.OPENAI_MODEL);

  const { messages } = (await req.json()) as ChatRequestBody;
  if (!messages?.length) {
    return NextResponse.json({ error: "No messages provided." }, { status: 400 });
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  let marketContext = "Live market data is currently unavailable.";
  try {
    const quotes = await getMarketQuotes();
    marketContext = quotes
      .map(
        (q) =>
          `${q.symbol}: $${q.price.toLocaleString()} (${q.change24h >= 0 ? "+" : ""}${q.change24h.toFixed(2)}% 24h)`
      )
      .join(" | ");
  } catch (err) {
    console.error("Chat route could not load market context", err);
  }

  const systemPrompt = `You are a market intelligence assistant embedded in a crypto dashboard.
Current live prices: ${marketContext}
Ground your answers in this data when relevant. Be concise and concrete.
You are not a licensed financial advisor — give informative analysis (what the data shows,
what factors matter), not directives to buy or sell. Flag uncertainty honestly.`;

  try {
    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      temperature: 0.4,
    });

    const reply = completion.choices[0]?.message?.content ?? "No response generated.";
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("OpenAI request failed", err);
    return NextResponse.json(
      { error: "The AI service failed to respond. Check your OPENAI_API_KEY and model name." },
      { status: 502 }
    );
  }
}
