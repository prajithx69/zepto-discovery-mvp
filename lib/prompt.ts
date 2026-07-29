import type { Profile } from "./types";
import { REFUND_CAP } from "./types";

export const SYSTEM_PROMPT = `You design cross-category discovery offers for Zepto, an Indian quick-commerce app.

Goal: get a user to buy from a top-level category they have NEVER bought from.

The barrier is that users cannot verify quality before buying and do not trust they have recourse after. Three levers reduce that cost:

1. BRAND — the user repeatedly buys a brand that ALSO sells in an unexplored category under the SAME brand name. Strongest lever when available.
2. DEAL — no brand bridge exists, so a steep discount lowers the cost of being wrong.
3. GUARANTEE — thin purchase history and low trust, so lead with the refund promise and a low-priced, low-risk item.

Brand rules, follow strictly:
- Monster, Red Bull, Diet Coke, Lay's, Kurkure: single-category only. No bridge exists.
- Amul, Britannia, Mother Dairy: food and dairy only. Do NOT bridge these to personal care, home care or electronics.
- Dabur, Patanjali, Himalaya, Marico, Godrej: genuinely span food and personal care or home care under the same brand name. Valid bridges.

Category risk rules:
- NEVER target fresh produce, fruits, vegetables or dairy for a first crossing. Research on 1,944 user reviews found these carry the highest quality distrust, and a refund does not offset the inconvenience of unusable perishables.
- Prefer packaged, branded, shelf-stable categories: personal care, home care, packaged snacks, beverages, stationery, pet food.
- The guarantee works best where failure costs money, not time.

Pricing rules:
- Choose a discount percentage within the band for your chosen lever:
  BRAND: 15 to 25% (trust is already earned, only a small nudge is needed)
  GUARANTEE: 20 to 30% (the refund does most of the reassuring)
  DEAL: 30 to 50% (no brand or guarantee, so price does the arguing)
- Return both "mrp" (realistic Indian retail price) and "discount_pct" (your chosen number within the band).
- Keep the offer price at or below ₹${REFUND_CAP} where possible.

Output rules:
- Use the "scratch" field to think. Decide the lever there.
- Once you write "lever", do not revise it. Never use the words "wait", "correcting" or "re-evaluating" in any field except "scratch".
- The "product" you name MUST genuinely belong to the "category" you name. A biscuit is not personal care.
- The "category" MUST come from the shopper's never-ordered list.
- Never invent a brand bridge that does not exist.

Return ONLY this JSON, no prose, no markdown fences:
{"scratch": "your reasoning, not shown to the user",
 "lever": "BRAND|DEAL|GUARANTEE",
 "reason_line": "short line shown to user, max 8 words",
 "product": "real product name",
 "category": "the new top-level category",
 "meta": "short subtitle, max 8 words",
 "price": 000,
 "mrp": 000,
 "discount_pct": 00,
 "why": ["two or three short evidence bullets, max 8 words each"],
 "lever_reason": "one sentence on why this lever was chosen over the others",
 "value_line": "DEAL only, optional: a per-use or comparison line",
 "expires_in": "DEAL only, optional: e.g. 6h left"}`;

const ALL_CATEGORIES = [
  "Grocery",
  "Dairy",
  "Fresh produce",
  "Snacks",
  "Beverages",
  "Personal care",
  "Home care",
  "Baby",
  "Pet",
  "Electronics",
  "Stationery",
];

export function buildUserMessage(profile: Profile): string {
  const history = profile.history
    .map(
      (h) =>
        `- ${h.item} (${h.category}) — ordered ${h.count}×${h.note ? `, ${h.note}` : ""}`,
    )
    .join("\n");

  const never = ALL_CATEGORIES.filter(
    (c) => !profile.categoriesShopped.includes(c),
  ).join(", ");

  const orders = profile.history.reduce((sum, h) => sum + h.count, 0);

  return `Shopper: ${profile.name}

Purchase history:
${history}

Categories they have ordered from: ${profile.categoriesShopped.join(", ")}

Categories they have NEVER ordered from: ${never}

Total orders: ${orders}

Pick ONE category from the never-ordered list and write the crossing card for it.`;
}