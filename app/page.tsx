"use client";

import { useMemo, useState } from "react";
import { AccountView } from "@/components/AccountView";
import { CartScreen, type CartItem } from "@/components/CartScreen";
import { CustomBasket, emptyRow } from "@/components/CustomBasket";
import type { BasketRow } from "@/components/CustomBasket";
import { HomeScreen } from "@/components/HomeScreen";
import { ProductScreen } from "@/components/ProductScreen";
import { SearchView } from "@/components/SearchView";
import type { PhoneTab } from "@/components/TabBar";
import { DEFAULT_PROFILE_ID, PROFILES, getProfile } from "@/lib/profiles";
import type { CardContent, Lever, Profile } from "@/lib/types";
import { validateCard } from "@/lib/validate";

type Source = "seed" | "model";
type Slot = { card: CardContent; source: Source };
type View = PhoneTab | "detail";

/** Seed the cart with the top few "buy again" staples for the active profile. */
function initialCart(profile: Profile): CartItem[] {
  return profile.buyAgain.slice(0, 3).map((it) => ({
    id: it.name,
    name: it.name,
    price: it.price,
    qty: 1,
  }));
}

const CUSTOM_ID = "custom";

/** Shown on the phone in custom mode before the evaluator generates anything. */
const CUSTOM_PLACEHOLDER_CARD: CardContent = {
  lever: "GUARANTEE",
  reason_line: "Build a basket, then generate",
  product: "Your crossing offer appears here",
  category: "Personal care",
  meta: "Enter items on the left · press Generate offer",
  price: 99,
  mrp: 149,
  why: [
    "Add at least two items to the basket.",
    "Claude picks a shelf this basket has never bought from.",
  ],
  lever_reason:
    "Enter a basket and generate to see which lever the model reasons its way to.",
};

/** Background chrome for the custom phone — the hero card is what matters. */
const CUSTOM_CHROME = {
  address: "Custom basket · evaluator mode",
  searchPlaceholder: "Search for anything...",
  buyAgain: [
    { name: "Toned Milk 1L pouch", price: 68 },
    { name: "Brown Bread 400g", price: 45 },
    { name: "Farm Eggs 6pc", price: 66 },
    { name: "Tata Salt 1kg", price: 28 },
  ],
  recommended: [
    { name: "Amul Butter 500g", price: 275 },
    { name: "Parle-G 800g", price: 85 },
    { name: "Maggi 4-pack", price: 60 },
  ],
};

type BuiltCustomProfile = Profile & { orders: number };

/** Turn the editable rows into the clean history the model and phone consume. */
function buildCustomProfile(rows: BasketRow[]): BuiltCustomProfile {
  const history = rows
    .map((r) => ({
      item: r.item.trim(),
      category: r.category,
      count: parseInt(r.count, 10),
    }))
    .filter(
      (r) => r.item !== "" && r.category !== "" && Number.isFinite(r.count) && r.count >= 1,
    );

  const categoriesShopped = [...new Set(history.map((h) => h.category))];
  const orders = history.reduce((sum, h) => sum + h.count, 0);

  return {
    id: CUSTOM_ID,
    name: "Custom shopper",
    blurb: "",
    address: CUSTOM_CHROME.address,
    searchPlaceholder: CUSTOM_CHROME.searchPlaceholder,
    history,
    categoriesShopped,
    buyAgain: CUSTOM_CHROME.buyAgain,
    recommended: CUSTOM_CHROME.recommended,
    seedCard: CUSTOM_PLACEHOLDER_CARD,
    orders,
  };
}

const LEVER_STYLE: Record<Lever, string> = {
  BRAND: "bg-purple-tint text-purple-brand",
  DEAL: "bg-[#FFF1DF] text-[#8A4B00]",
  GUARANTEE: "bg-green-tint text-green-brand",
};

const LEVER_MEANING: Record<Lever, string> = {
  BRAND: "A brand they already trust carries them into a new aisle.",
  DEAL: "No brand bridge exists, so price does the arguing.",
  GUARANTEE: "Removing the downside beats lowering the price.",
};

function initialSlots(): Record<string, Slot> {
  const entries: [string, Slot][] = PROFILES.map((p) => [
    p.id,
    { card: p.seedCard, source: "seed" as Source },
  ]);
  entries.push([
    CUSTOM_ID,
    { card: CUSTOM_PLACEHOLDER_CARD, source: "seed" as Source },
  ]);
  return Object.fromEntries(entries);
}

export default function Page() {
  const [profileId, setProfileId] = useState(DEFAULT_PROFILE_ID);
  const [slots, setSlots] = useState<Record<string, Slot>>(initialSlots);
  const [view, setView] = useState<View>("home");
  const [loading, setLoading] = useState(false);
  const [blocked, setBlocked] = useState<string | null>(null);
  const [rows, setRows] = useState<BasketRow[]>([
    emptyRow(),
    emptyRow(),
    emptyRow(),
  ]);
  const [cart, setCart] = useState<CartItem[]>(() =>
    initialCart(getProfile(DEFAULT_PROFILE_ID)),
  );

  const isCustom = profileId === CUSTOM_ID;
  const customProfile = useMemo(() => buildCustomProfile(rows), [rows]);
  const profile = isCustom ? customProfile : getProfile(profileId);
  const slot = slots[profileId];
  const card = slot.card;

  // In custom mode, the built history is already filtered to valid rows.
  const validCount = customProfile.history.length;
  const canGenerate = !loading && (!isCustom || validCount >= 2);

  function selectProfile(id: string) {
    setProfileId(id);
    setView("home");
    setBlocked(null);
    // Reset the cart to the newly selected profile's staples.
    setCart(initialCart(id === CUSTOM_ID ? customProfile : getProfile(id)));
  }

  function changeQty(id: string, delta: number) {
    setCart((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i,
      ),
    );
  }

  // Add the crossing offer as a line item; increment if it's already there.
  function addCrossingToCart() {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === card.product);
      if (idx >= 0) {
        return prev.map((i, k) => (k === idx ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        { id: card.product, name: card.product, price: card.price, qty: 1 },
      ];
    });
  }

  function updateRow(index: number, patch: Partial<BasketRow>) {
    setRows((prev) =>
      prev.map((r, i) => (i === index ? { ...r, ...patch } : r)),
    );
  }

  function addRow() {
    setRows((prev) => [...prev, emptyRow()]);
  }

  function removeRow(index: number) {
    setRows((prev) =>
      prev.length > 1 ? prev.filter((_, i) => i !== index) : prev,
    );
  }

  async function generate() {
    setLoading(true);
    setBlocked(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile }),
      });
      const json = await res.json();

      if (!res.ok) {
        setBlocked(json.error ?? `Request failed (${res.status}).`);
        return;
      }

      const result = validateCard(json.card);
      if (!result.ok) {
        // Blocked: keep whatever is already on the phone rather than render this.
        setBlocked(result.reason);
        return;
      }

      setSlots((prev) => ({
        ...prev,
        [profileId]: { card: result.card, source: "model" },
      }));
      setView("home");
    } catch (err) {
      setBlocked(err instanceof Error ? err.message : "Network error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-[1240px] px-4 py-6">
      {/*
        Below lg: a single-column stack in DOM order (heading → controls →
        phone → PM view). At lg: two columns — heading, controls and PM view
        stack down the left, the phone sits sticky in the right column beside
        them so input and output read as one screen.
      */}
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_400px] lg:grid-rows-[auto_auto_1fr] lg:items-start lg:gap-6">
        {/* Heading */}
        <header className="lg:col-start-1 lg:row-start-1">
          <h1 className="text-[22px] font-bold tracking-tight sm:text-[24px]">
            Cross-category discovery
          </h1>
          <p className="mt-1 max-w-[60ch] text-[12.5px] leading-relaxed text-ink-soft">
            One card that argues a shopper into a shelf they have never bought
            from. Claude reads the purchase history and picks the lever — brand,
            deal, or guarantee.
          </p>
        </header>

        {/* Profile switcher */}
        <section className="rounded-[18px] bg-white p-4 lg:col-start-1 lg:row-start-2 lg:self-start">
          <div className="flex flex-wrap items-center gap-2">
            {PROFILES.map((p) => {
              const active = p.id === profileId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => selectProfile(p.id)}
                  className={`rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors ${
                    active
                      ? "bg-purple-brand text-white"
                      : "bg-[#F4F3F5] text-ink hover:bg-[#EAE8EE]"
                  }`}
                >
                  {p.name}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => selectProfile(CUSTOM_ID)}
              className={`rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors ${
                isCustom
                  ? "bg-purple-brand text-white"
                  : "bg-[#F4F3F5] text-ink hover:bg-[#EAE8EE]"
              }`}
            >
              Custom basket
            </button>

            <button
              type="button"
              onClick={generate}
              disabled={!canGenerate}
              className="ml-auto rounded-full bg-ink px-5 py-2 text-[13.5px] font-semibold text-white transition-opacity disabled:opacity-50"
            >
              {loading ? "Generating…" : "Generate offer"}
            </button>
          </div>

          <div className="mt-4 border-t border-hairline pt-3.5">
            {isCustom ? (
              <>
                <CustomBasket
                  rows={rows}
                  onChange={updateRow}
                  onAdd={addRow}
                  onRemove={removeRow}
                  categoriesShopped={customProfile.categoriesShopped}
                />
                {validCount < 2 && (
                  <p className="mt-3 text-[12.5px] text-ink-soft">
                    Enter at least 2 items (name, category and a count of 1+) to
                    generate.
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="text-[13px] leading-relaxed text-ink-soft">
                  {profile.blurb}
                </p>
                <h2 className="mt-3 text-[10px] font-bold uppercase tracking-[0.08em] text-ink-faint">
                  Purchase history · shops{" "}
                  {profile.categoriesShopped.join(", ")}
                </h2>
                <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {profile.history.map((h) => (
                    <li
                      key={h.item}
                      className="flex items-baseline gap-2 text-[12.5px]"
                    >
                      <span className="font-medium">{h.item}</span>
                      <span className="text-ink-faint">
                        {h.category} · {h.count}×{h.note ? ` · ${h.note}` : ""}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>

        {/* Phone */}
        <div className="flex justify-center lg:sticky lg:top-6 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-start">
          <div className="h-[844px] w-[390px] overflow-hidden rounded-[40px] bg-white shadow-[0_24px_60px_-30px_rgba(23,22,26,0.45)]">
            {view === "detail" ? (
              <ProductScreen card={card} onBack={() => setView("home")} />
            ) : view === "cart" ? (
              <CartScreen
                card={card}
                items={cart}
                onQty={changeQty}
                onAddCrossing={addCrossingToCart}
                onOpenCrossing={() => setView("detail")}
                tab="cart"
                onTab={(t: PhoneTab) => setView(t)}
              />
            ) : view === "search" ? (
              <SearchView
                profile={profile}
                onClose={() => setView("home")}
                onTab={(t: PhoneTab) => setView(t)}
              />
            ) : view === "account" ? (
              <AccountView
                profile={profile}
                onTab={(t: PhoneTab) => setView(t)}
              />
            ) : (
              <HomeScreen
                profile={profile}
                card={card}
                onOpen={() => setView("detail")}
                tab="home"
                onTab={(t: PhoneTab) => setView(t)}
              />
            )}
          </div>
        </div>

        {/* PM view */}
        <section className="rounded-[18px] bg-white p-4 lg:col-start-1 lg:row-start-3 lg:self-start">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-faint">
              PM view
            </h2>
            <span
              className={`rounded-full px-3 py-1 text-[11.5px] font-bold tracking-[0.04em] ${
                LEVER_STYLE[card.lever]
              }`}
            >
              {card.lever}
            </span>
            <span className="rounded-full bg-[#F4F3F5] px-3 py-1 text-[11.5px] font-medium text-ink-soft">
              {slot.source === "model"
                ? "generated by claude-sonnet-4-6"
                : "seeded example — press Generate offer"}
            </span>
          </div>

          <p className="mt-2.5 text-[14px] leading-relaxed">
            {card.lever_reason ?? LEVER_MEANING[card.lever]}
          </p>

          <p className="mt-1.5 text-[12.5px] text-ink-soft">
            Chose <span className="font-semibold text-ink">{card.product}</span>{" "}
            in <span className="font-semibold text-ink">{card.category}</span> —
            a shelf {profile.name} has never bought from.
          </p>

          {blocked && (
            <div className="mt-4 rounded-[12px] bg-[#FDECEC] p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#A32020]">
                Blocked before display
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-[#7C1D1D]">
                {blocked}
              </p>
              <p className="mt-1.5 text-[12px] text-[#7C1D1D]/80">
                The phone is still showing the previous card.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
