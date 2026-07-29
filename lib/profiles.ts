import type { Profile } from "./types";

export const PROFILES: Profile[] = [
  {
    id: "aarti",
    name: "Aarti — brand loyalist",
    blurb: "Buys the same trusted brands weekly. Never left grocery and dairy.",
    address: "H.no 202, Sri Sai Sumangal Residency",
    searchPlaceholder: "Search for atta, dal, coffee...",
    history: [
      { item: "Dabur honey", category: "Grocery", count: 9 },
      { item: "Aashirvaad atta", category: "Grocery", count: 14 },
      { item: "Amul butter", category: "Dairy", count: 22 },
      { item: "Tata salt", category: "Grocery", count: 8 },
      { item: "Maggi noodles", category: "Grocery", count: 11 },
    ],
    categoriesShopped: ["Grocery", "Dairy", "Snacks"],
    buyAgain: [
      { name: "Amul Butter 500g", price: 275 },
      { name: "Toned Milk 1L pouch", price: 68 },
      { name: "Brown Bread 400g", price: 45 },
      { name: "Aashirvaad Atta 5kg", price: 260 },
    ],
    recommended: [
      { name: "Amul Cheese Slices", price: 130 },
      { name: "Tata Tea Gold 500g", price: 285 },
      { name: "Maggi Masala 12-pack", price: 168 },
    ],
    seedCard: {
      lever: "BRAND",
      reason_line: "You've bought Dabur honey 9 times",
      product: "Dabur Red Paste 200g",
      category: "Personal care",
      meta: "Personal care · same brand you already buy",
      price: 96,
      mrp: 135,
      why: ["Strong repeat trust in Dabur", "Dabur sells across food and personal care"],
      lever_reason: "Brand trust already earned in grocery can carry into personal care.",
    },
  },
  {
    id: "prajith",
    name: "Prajith — single-category loyalist",
    blurb: "Deep loyalty to one brand, but it only sells in one aisle.",
    address: "H.no 202, Sri Sai Sumangal Residency",
    searchPlaceholder: "Search for chips, cola, namkeen...",
    history: [
      { item: "Monster Ultra Zero", category: "Beverages", count: 18 },
      { item: "Diet Coke", category: "Beverages", count: 12 },
      { item: "Korean instant noodles", category: "Snacks", count: 9 },
      { item: "Protein cookie", category: "Snacks", count: 6 },
    ],
    categoriesShopped: ["Beverages", "Snacks"],
    buyAgain: [
      { name: "Monster Ultra Zero 350ml", price: 110 },
      { name: "Diet Coke 750ml", price: 45 },
      { name: "Kurkure Masala Munch", price: 20 },
      { name: "Protein Cookie 60g", price: 90 },
    ],
    recommended: [
      { name: "Red Bull 250ml", price: 125 },
      { name: "Lay's Classic Salted", price: 20 },
      { name: "Sting Energy 250ml", price: 20 },
    ],
    seedCard: {
      lever: "DEAL",
      reason_line: "60% off your first personal care pick",
      product: "Nivea Men Face Wash 100ml",
      category: "Personal care",
      meta: "Top-rated, risk-free at this price",
      price: 79,
      mrp: 199,
      why: ["No brand bridge available", "Steep discount lowers the cost of being wrong"],
      lever_reason: "Monster and Diet Coke are single-category brands, so price does the arguing.",
      value_line: "₹79 for a first try · usually ₹199",
      expires_in: "6h left",
    },
  },
  {
    id: "lasya",
    name: "Lasya — cautious, minimal history",
    blurb: "Thin history, low trust, no bad experience. Just doesn't believe it yet.",
    address: "Flat 4B, Lake View Apartments",
    searchPlaceholder: "Search for biscuits, salt, snacks...",
    history: [
      { item: "Lay's chips", category: "Snacks", count: 4 },
      { item: "Britannia biscuits", category: "Snacks", count: 3 },
      { item: "Tata salt", category: "Grocery", count: 2 },
    ],
    categoriesShopped: ["Snacks", "Grocery"],
    buyAgain: [
      { name: "Lay's Classic Salted", price: 20 },
      { name: "Britannia Good Day 250g", price: 50 },
      { name: "Tata Salt 1kg", price: 28 },
      { name: "Parle-G 800g", price: 85 },
    ],
    recommended: [
      { name: "Haldiram Aloo Bhujia", price: 55 },
      { name: "Bourbon Biscuits", price: 45 },
      { name: "Maggi 4-pack", price: 60 },
    ],
    seedCard: {
      lever: "DEAL",
      reason_line: "36% off to try something new",
      product: "Dove Cream Beauty Bathing Bar 100g",
      category: "Personal care",
      meta: "Trusted brand, steep discount, zero risk",
      price: 35,
      mrp: 55,
      why: ["Thin history offers no brand bridge", "Low price and a familiar name reduce perceived risk"],
      lever_reason: "With only three brands in her basket, recognition plus a low price does the work.",
    },
  },
];
export const DEFAULT_PROFILE_ID = "aarti";

export function getProfile(id: string): Profile {
  const found = PROFILES.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown profile: ${id}`);
  return found;
}