"use client";

import { ProductIcon } from "./CategoryIcon";
import { CrossingCard } from "./CrossingCard";
import { StatusBar } from "./StatusBar";
import { TabBar, type PhoneTab } from "./TabBar";
import type { CardContent } from "@/lib/types";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

/** Flat delivery fee, only charged when the cart has something in it. */
export const DELIVERY_FEE = 25;

function Stepper({
  qty,
  onDelta,
}: {
  qty: number;
  onDelta: (delta: number) => void;
}) {
  return (
    <div className="flex items-center overflow-hidden rounded-[9px] border border-purple-line">
      <button
        type="button"
        onClick={() => onDelta(-1)}
        aria-label="Decrease quantity"
        className="flex h-[28px] w-[26px] items-center justify-center text-[16px] font-semibold text-purple-brand disabled:opacity-40"
        disabled={qty <= 1}
      >
        −
      </button>
      <span className="w-[24px] text-center text-[13px] font-semibold tabular-nums">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onDelta(1)}
        aria-label="Increase quantity"
        className="flex h-[28px] w-[26px] items-center justify-center text-[15px] font-semibold text-purple-brand"
      >
        +
      </button>
    </div>
  );
}

export function CartScreen({
  card,
  items,
  onQty,
  onAddCrossing,
  onOpenCrossing,
  tab,
  onTab,
}: {
  card: CardContent;
  items: CartItem[];
  onQty: (id: string, delta: number) => void;
  onAddCrossing: () => void;
  onOpenCrossing: () => void;
  tab: PhoneTab;
  onTab: (tab: PhoneTab) => void;
}) {
  const itemTotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const delivery = items.length > 0 ? DELIVERY_FEE : 0;
  const grandTotal = itemTotal + delivery;
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar />

      <header className="flex items-baseline justify-between px-4 pt-2 pb-1">
        <h1 className="text-[19px] font-bold tracking-tight">Your cart</h1>
        <span className="text-[12.5px] text-ink-soft">
          {count} item{count === 1 ? "" : "s"}
        </span>
      </header>

      <div className="no-scrollbar flex-1 overflow-y-auto px-4 pb-4">
        {/* Checkout-moment placement of the crossing offer. */}
        <section className="mt-1.5">
          <div className="mb-2 flex items-center gap-2">
            <span className="block h-[7px] w-[7px] shrink-0 rounded-full bg-purple-brand" />
            <h2 className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-purple-brand">
              Add before you checkout
            </h2>
          </div>
          <CrossingCard
            card={card}
            variant="compact"
            onOpen={onOpenCrossing}
            onAdd={onAddCrossing}
          />
          <p className="mt-1.5 text-[11.5px] leading-snug text-ink-faint">
            Shown at the checkout moment — a lower-friction slot than the home
            feed, since they&apos;re already paying.
          </p>
        </section>

        {/* Line items */}
        <section className="mt-5">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-faint">
            In your cart
          </h2>
          <div className="mt-2.5 space-y-3">
            {items.length === 0 && (
              <p className="text-[13px] text-ink-soft">Your cart is empty.</p>
            )}
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <ProductIcon
                  name={item.name}
                  className="h-11 w-11 shrink-0 rounded-[10px]"
                  glyphClassName="h-[46%] w-[46%]"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium leading-tight">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[12px] text-ink-faint">
                    ₹{item.price}
                  </p>
                </div>
                <Stepper qty={item.qty} onDelta={(d) => onQty(item.id, d)} />
                <span className="w-[46px] shrink-0 text-right text-[13px] font-bold tabular-nums">
                  ₹{item.price * item.qty}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Order summary */}
        <section className="mt-5 rounded-[16px] bg-[#F7F6F8] p-4">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-faint">
            Order summary
          </h2>
          <div className="mt-2.5 space-y-2 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-ink-soft">Item total</span>
              <span className="font-medium tabular-nums">₹{itemTotal}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-ink-soft">Delivery fee</span>
              <span className="font-medium tabular-nums">₹{delivery}</span>
            </div>
            <div className="mt-1 flex items-center justify-between border-t border-hairline pt-2.5">
              <span className="text-[14px] font-bold">Grand total</span>
              <span className="text-[15px] font-bold tabular-nums">
                ₹{grandTotal}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Pay bar */}
      <div className="flex shrink-0 items-center gap-3.5 bg-white px-4 pt-3 pb-3 shadow-[0_-8px_24px_-16px_rgba(0,0,0,0.35)]">
        <div className="shrink-0">
          <div className="text-[17px] font-bold leading-tight tabular-nums">
            ₹{grandTotal}
          </div>
          <div className="text-[11px] text-ink-faint">
            {count} item{count === 1 ? "" : "s"}
          </div>
        </div>
        <button
          type="button"
          className="flex-1 rounded-[16px] bg-purple-brand py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-purple-deep"
        >
          Proceed to pay
        </button>
      </div>

      <TabBar active={tab} onSelect={onTab} />
    </div>
  );
}
