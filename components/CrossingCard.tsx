"use client";

import { ProductIcon } from "./CategoryIcon";
import { type CardContent, REFUND_CAP, discountPct } from "@/lib/types";

export function RefundStrip({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center gap-2 rounded-[12px] bg-green-tint px-3 py-2.5 ${className}`}
    >
      <span className="block h-[9px] w-[9px] shrink-0 rounded-full bg-green-brand" />
      <span className="text-[12.5px] font-medium text-ink">
        Full refund if you don&apos;t like it · up to ₹{REFUND_CAP}
      </span>
    </div>
  );
}

export function FirstTimeBadge({ category }: { category: string }) {
  return (
    <span className="inline-block rounded-[7px] bg-purple-tint px-2 py-[5px] text-[9.5px] font-bold uppercase tracking-[0.06em] text-purple-brand">
      First time in {category}
    </span>
  );
}

export function PriceRow({
  price,
  mrp,
  size = "md",
}: {
  price: number;
  mrp: number;
  size?: "md" | "lg";
}) {
  const pct = discountPct(price, mrp);
  return (
    <div className="flex items-baseline gap-2">
      <span
        className={`font-bold tracking-tight ${
          size === "lg" ? "text-[26px]" : "text-[20px]"
        }`}
      >
        ₹{price}
      </span>
      <span
        className={`text-ink-faint line-through ${
          size === "lg" ? "text-[15px]" : "text-[13px]"
        }`}
      >
        ₹{mrp}
      </span>
      {pct > 0 &&
        (size === "lg" ? (
          <span className="rounded-md bg-green-tint px-2 py-[3px] text-[12px] font-semibold text-green-brand">
            {pct}% off
          </span>
        ) : (
          <span className="text-[12.5px] font-semibold text-green-brand">
            {pct}% off
          </span>
        ))}
    </div>
  );
}

/**
 * The one outlined element on the home screen. Everything around it is flat,
 * so the purple rule is what marks this as new.
 */
export function CrossingCard({
  card,
  onOpen,
  onAdd,
  ctaLabel = "Add to cart",
  variant = "full",
}: {
  card: CardContent;
  onOpen: () => void;
  /** When provided, the CTA adds to cart instead of opening the detail view. */
  onAdd?: () => void;
  ctaLabel?: string;
  /** "full" = the home-feed hero card; "compact" = the slim cart suggestion. */
  variant?: "full" | "compact";
}) {
  const isDeal = card.lever === "DEAL";
  const saving = card.mrp - card.price;

  if (variant === "compact") {
    return <CompactCrossingCard card={card} onOpen={onOpen} onAdd={onAdd} />;
  }

  return (
    <section className="rounded-[20px] border border-purple-line bg-white p-3.5">
      <header className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="block h-[7px] w-[7px] shrink-0 rounded-full bg-purple-brand" />
          <span className="text-[13.5px] font-semibold leading-tight text-ink">
            {card.reason_line}
          </span>
        </div>
        {isDeal && card.expires_in ? (
          <span className="shrink-0 pt-[1px] text-[11.5px] font-medium text-ink-soft">
            {card.expires_in}
          </span>
        ) : (
          <span className="flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full bg-[#F2F1F4] text-[11px] font-semibold text-ink-soft">
            ?
          </span>
        )}
      </header>

      <button
        type="button"
        onClick={onOpen}
        className="mt-3 flex w-full gap-3.5 text-left"
      >
        <div className="w-[104px] shrink-0">
          <ProductIcon
            name={card.product}
            category={card.category}
            tone="accent"
            className="h-[104px] w-[104px] rounded-[14px]"
            glyphClassName="h-[46%] w-[46%]"
          />
          {isDeal && (
            <div className="mt-2 rounded-[10px] bg-purple-brand px-2 py-1.5 text-center text-white">
              <div className="text-[13px] font-bold leading-none">
                {discountPct(card.price, card.mrp)}% OFF
              </div>
              <div className="mt-[3px] text-[8px] font-semibold uppercase tracking-[0.05em] text-white/80">
                You save ₹{saving}
              </div>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <FirstTimeBadge category={card.category} />
          <h3 className="mt-1.5 text-[16px] font-semibold leading-[1.25] tracking-tight">
            {card.product}
          </h3>
          <p className="mt-1 text-[12.5px] leading-snug text-ink-soft">
            {card.meta}
          </p>
          <div className="mt-2">
            <PriceRow price={card.price} mrp={card.mrp} />
          </div>
          {isDeal && card.value_line && (
            <p className="mt-1.5 text-[12px] leading-snug text-ink-soft">
              {card.value_line}
            </p>
          )}
        </div>
      </button>

      <RefundStrip className="mt-3.5" />

      <button
        type="button"
        onClick={onAdd ?? onOpen}
        className="mt-3 w-full rounded-[14px] bg-purple-brand py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-purple-deep active:scale-[0.99]"
      >
        {ctaLabel}
      </button>
    </section>
  );
}

/**
 * Slim horizontal version of the same offer for the checkout moment: it reads
 * as an "add before checkout" suggestion, not a hero card. Same data, layout
 * only differs.
 */
function CompactCrossingCard({
  card,
  onOpen,
  onAdd,
}: {
  card: CardContent;
  onOpen: () => void;
  onAdd?: () => void;
}) {
  const pct = discountPct(card.price, card.mrp);
  return (
    <section className="rounded-[16px] border border-purple-line bg-white p-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpen}
          aria-label="View offer"
          className="shrink-0 transition-transform active:scale-[0.97]"
        >
          <ProductIcon
            name={card.product}
            category={card.category}
            tone="accent"
            className="h-12 w-12 rounded-[11px]"
          />
        </button>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[13.5px] font-semibold leading-tight">
            {card.product}
          </h3>
          <span className="mt-1 inline-block rounded-[6px] bg-purple-tint px-1.5 py-[2px] text-[8.5px] font-bold uppercase tracking-[0.05em] text-purple-brand">
            First time in {card.category}
          </span>
        </div>

        <div className="shrink-0 text-right leading-tight">
          <div className="text-[15px] font-bold">₹{card.price}</div>
          <div className="text-[11px] text-ink-faint line-through">
            ₹{card.mrp}
          </div>
          {pct > 0 && (
            <div className="text-[10px] font-semibold text-green-brand">
              {pct}% off
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onAdd ?? onOpen}
          className="shrink-0 rounded-[11px] bg-purple-brand px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-purple-deep active:scale-[0.96]"
        >
          Add
        </button>
      </div>

      <p className="mt-2 flex items-center gap-1.5 text-[11px] text-ink-soft">
        <span className="block h-[7px] w-[7px] shrink-0 rounded-full bg-green-brand" />
        Full refund if you don&apos;t like it
      </p>
    </section>
  );
}
