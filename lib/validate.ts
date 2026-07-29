import { LEVERS, type CardContent, type Lever } from "./types";

/**
 * Phrases that mean the model narrated a change of mind instead of just
 * answering. Any of these in the shopper-facing or PM-facing reasoning blocks
 * the card from rendering — a card that argues with itself is worse than no
 * card.
 */
const SELF_CORRECTION_PATTERNS: RegExp[] = [
  /\bactually\b/i,
  /\bwait\b/i,
  /on second thought/i,
  /let me (reconsider|rethink|revise|correct|try again)/i,
  /\bi apologi[sz]e\b/i,
  /\bsorry\b/i,
  /\bcorrection\b/i,
  /\bscratch that\b/i,
  /\bi mean\b/i,
  /\bmy mistake\b/i,
  /\bi was wrong\b/i,
  /\bhmm+\b/i,
  /\binstead,? let me\b/i,
  /\bon reflection\b/i,
  /\brevising\b/i,
];

export type ValidationResult =
  | { ok: true; card: CardContent }
  | { ok: false; reason: string };

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

function findSelfCorrection(text: string): string | null {
  for (const pattern of SELF_CORRECTION_PATTERNS) {
    const match = text.match(pattern);
    if (match) return match[0];
  }
  return null;
}

/**
 * Gate between the model's output and the phone. Returns the card only if the
 * lever is one we render and the reasoning reads as a final answer.
 */
export function validateCard(raw: unknown): ValidationResult {
  if (typeof raw !== "object" || raw === null) {
    return { ok: false, reason: "Model did not return a JSON object." };
  }
  const c = raw as Record<string, unknown>;

  if (!isNonEmptyString(c.lever)) {
    return { ok: false, reason: "Missing `lever`." };
  }
  const lever = c.lever.trim().toUpperCase();
  if (!(LEVERS as readonly string[]).includes(lever)) {
    return {
      ok: false,
      reason: `Lever "${c.lever}" is not one of ${LEVERS.join(" / ")}.`,
    };
  }

  const requiredStrings: Array<keyof CardContent> = [
    "reason_line",
    "product",
    "category",
    "meta",
  ];
  for (const key of requiredStrings) {
    if (!isNonEmptyString(c[key])) {
      return { ok: false, reason: `Missing or empty \`${key}\`.` };
    }
  }

  const price = Number(c.price);
  const mrp = Number(c.mrp);
  if (!Number.isFinite(price) || price <= 0) {
    return { ok: false, reason: "`price` is not a positive number." };
  }
  if (!Number.isFinite(mrp) || mrp <= 0) {
    return { ok: false, reason: "`mrp` is not a positive number." };
  }
  if (price >= mrp) {
    return { ok: false, reason: "`price` is not below `mrp`." };
  }

  const why = Array.isArray(c.why) ? c.why.filter(isNonEmptyString) : [];
  if (why.length === 0) {
    return { ok: false, reason: "`why` is empty." };
  }

  // Self-correction check across everything the model wrote in prose.
  const proseFields: Array<[string, string]> = [
    ["reason_line", c.reason_line as string],
    ["meta", c.meta as string],
    ...why.map((w, i) => [`why[${i}]`, w] as [string, string]),
  ];
  if (isNonEmptyString(c.lever_reason)) {
    proseFields.push(["lever_reason", c.lever_reason]);
  }
  if (isNonEmptyString(c.value_line)) {
    proseFields.push(["value_line", c.value_line]);
  }

  for (const [field, text] of proseFields) {
    const hit = findSelfCorrection(text);
    if (hit) {
      return {
        ok: false,
        reason: `Self-correction language ("${hit}") in \`${field}\`.`,
      };
    }
  }

  const specs = Array.isArray(c.specs)
    ? c.specs
        .filter(
          (s): s is { label: string; value: string } =>
            typeof s === "object" &&
            s !== null &&
            isNonEmptyString((s as Record<string, unknown>).label) &&
            isNonEmptyString((s as Record<string, unknown>).value),
        )
        .slice(0, 2)
    : undefined;

  const card: CardContent = {
    lever: lever as Lever,
    reason_line: (c.reason_line as string).trim(),
    product: (c.product as string).trim(),
    category: (c.category as string).trim(),
    meta: (c.meta as string).trim(),
    price: Math.round(price),
    mrp: Math.round(mrp),
    why,
    lever_reason: isNonEmptyString(c.lever_reason)
      ? c.lever_reason.trim()
      : undefined,
    value_line: isNonEmptyString(c.value_line) ? c.value_line.trim() : undefined,
    expires_in: isNonEmptyString(c.expires_in) ? c.expires_in.trim() : undefined,
    specs: specs && specs.length ? specs : undefined,
    sold_by: isNonEmptyString(c.sold_by) ? c.sold_by.trim() : undefined,
  };

  return { ok: true, card };
}
