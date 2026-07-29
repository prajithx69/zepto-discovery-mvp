import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { SYSTEM_PROMPT, buildUserMessage } from "@/lib/prompt";
import type { Profile } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

const MODEL = "claude-sonnet-4-6";

/**
 * Pull the JSON object out of the model's reply. Sonnet 4.6 does not support
 * the structured-output (`output_config.format`) or strict-tool-use paths, so
 * the prompt asks for bare JSON and we parse defensively here. Anything that
 * survives parsing is still validated client-side before it reaches the phone.
 */
function extractJson(text: string): unknown {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1] : text;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error("No JSON object found in the model response.");
  }
  return JSON.parse(candidate.slice(start, end + 1));
}

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY is not set." },
      { status: 500 },
    );
  }

  let profile: Profile;
  try {
    const body = (await request.json()) as { profile?: Profile };
    if (!body?.profile?.name || !Array.isArray(body.profile.history)) {
      throw new Error("Body must be { profile: { name, history, ... } }.");
    }
    profile = body.profile;
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Invalid request body." },
      { status: 400 },
    );
  }

  const client = new Anthropic();

  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 2000,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: buildUserMessage(profile) }],
    });

    const text = response.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("")
      .trim();

    if (!text) {
      return NextResponse.json(
        { error: `Model returned no text (stop_reason: ${response.stop_reason}).` },
        { status: 502 },
      );
    }

    let card: unknown;
    try {
      card = extractJson(text);
    } catch {
      return NextResponse.json(
        { error: "Model response was not valid JSON.", raw: text },
        { status: 502 },
      );
    }

    // Clamp the discount to the lever's band and compute the final price here,
    // so the app enforces the pricing story rather than trusting the model's
    // `price`. Uses `discount_pct` + `mrp`; the model never sets price directly.
    const BANDS: Record<string, [number, number]> = {
      BRAND: [15, 25],
      GUARANTEE: [20, 30],
      DEAL: [30, 50],
    };
    const band = BANDS[(card as any).lever] ?? [15, 30];
    let pct = Number((card as any).discount_pct) || band[0];
    pct = Math.max(band[0], Math.min(band[1], pct)); // clamp to band
    (card as any).discount_pct = pct;
    (card as any).price = Math.round((card as any).mrp * (1 - pct / 100));

    return NextResponse.json({ card, raw: text, model: response.model });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) {
      return NextResponse.json(
        { error: "Rate limited by the Claude API. Try again shortly." },
        { status: 429 },
      );
    }
    if (err instanceof Anthropic.APIError) {
      return NextResponse.json(
        { error: `Claude API error ${err.status}: ${err.message}` },
        { status: 502 },
      );
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error." },
      { status: 500 },
    );
  }
}
