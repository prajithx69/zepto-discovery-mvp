export const LEVERS = ["BRAND", "DEAL", "GUARANTEE"] as const;
export type Lever = (typeof LEVERS)[number];

/**
 * Top-level categories a shopper can buy from. Shared by the custom-basket
 * dropdown and the prompt builder so the two never drift apart.
 */
export const CATEGORIES = [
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
] as const;
export type Category = (typeof CATEGORIES)[number];

/** Rupee cap on the "try it, keep it, get refunded" promise. */
export const REFUND_CAP = 500;

export interface Spec {
  label: string;
  value: string;
}

/**
 * What /api/generate returns and what the crossing card renders.
 *
 * The eight fields the brief specifies are required. The trailing optional
 * fields are presentation-only extras the mockups call for (the deal badge
 * timer, the value line, the PDP spec boxes) and the one-line PM rationale —
 * the card degrades gracefully when the model omits them.
 */
export interface CardContent {
  lever: Lever;
  reason_line: string;
  product: string;
  category: string;
  meta: string;
  price: number;
  mrp: number;
  why: string[];

  /** One sentence, shown in the PM view, on why this lever was chosen. */
  lever_reason?: string;
  /** DEAL only: e.g. "₹15 a glass · cheaper than your usual cola run". */
  value_line?: string;
  /** DEAL only: e.g. "6h left". */
  expires_in?: string;
  /** PDP spec boxes, e.g. FORMULA / SHELF LIFE. */
  specs?: Spec[];
  /** PDP footer, e.g. "Sold by Zepto Marketplace · Mfd. by Dabur India Ltd." */
  sold_by?: string;
}

export interface ShelfItem {
  name: string;
  price: number;
}

export interface HistoryLine {
  item: string;
  category: string;
  count: number;
  note?: string;
}

export interface Profile {
  id: string;
  name: string;
  blurb: string;
  address: string;
  searchPlaceholder: string;
  history: HistoryLine[];
  categoriesShopped: string[];
  buyAgain: ShelfItem[];
  recommended: ShelfItem[];
  /** Rendered before the model has been called, so the phone is never empty. */
  seedCard: CardContent;
}

export function discountPct(price: number, mrp: number): number {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}
