"use client";

import { ProductIcon } from "./CategoryIcon";
import { FirstTimeBadge, PriceRow } from "./CrossingCard";
import { ChevronLeftIcon, HeartIcon, ShareIcon } from "./Icons";
import { StatusBar } from "./StatusBar";
import { type CardContent, REFUND_CAP } from "@/lib/types";

const STEPS = [
  { label: "Step 1", text: "Try it at home" },
  { label: "Step 2", text: 'Tap "Not for me"' },
  { label: "Step 3", text: "Refunded in 24h" },
];

/** Renders **bold** spans so a model-written sentence can emphasise its point. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function ProductScreen({
  card,
  onBack,
}: {
  card: CardContent;
  onBack: () => void;
}) {
  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar />

      <header className="flex shrink-0 items-center gap-3 px-4 py-2">
        <button
          type="button"
          onClick={onBack}
          className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#F4F3F5]"
          aria-label="Back"
        >
          <ChevronLeftIcon className="h-[18px] w-[18px]" />
        </button>
        <h1 className="flex-1 truncate text-[16px] font-semibold tracking-tight">
          {card.category}
        </h1>
        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#F4F3F5]">
          <HeartIcon className="h-[17px] w-[17px]" />
        </span>
        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#F4F3F5]">
          <ShareIcon className="h-[17px] w-[17px]" />
        </span>
      </header>

      <div className="no-scrollbar flex-1 overflow-y-auto px-4 pb-6">
        <div className="relative">
          <ProductIcon
            name={card.product}
            category={card.category}
            tone="accent"
            className="aspect-square w-full rounded-[18px]"
            glyphClassName="h-[34%] w-[34%]"
          />
          <div className="absolute left-3 top-3">
            <FirstTimeBadge category={card.category} />
          </div>
          <div className="absolute bottom-3.5 right-4 flex items-center gap-1">
            <span className="block h-[4px] w-[14px] rounded-full bg-purple-brand" />
            <span className="block h-[4px] w-[4px] rounded-full bg-purple-brand/25" />
            <span className="block h-[4px] w-[4px] rounded-full bg-purple-brand/25" />
          </div>
        </div>

        <h2 className="mt-4 text-[23px] font-bold leading-tight tracking-tight">
          {card.product}
        </h2>
        <p className="mt-1.5 text-[13px] text-ink-soft">
          {card.meta} · Delivered in 8 minutes
        </p>
        <div className="mt-3">
          <PriceRow price={card.price} mrp={card.mrp} size="lg" />
        </div>

        <section className="mt-5 rounded-[18px] bg-green-tint p-4">
          <div className="flex items-center gap-2.5">
            <span className="block h-[26px] w-[26px] shrink-0 rounded-[9px] bg-green-brand" />
            <h3 className="text-[16px] font-bold tracking-tight">
              Full refund if you don&apos;t like it
            </h3>
          </div>
          <p className="mt-2.5 text-[13.5px] leading-[1.5] text-ink">
            Open it, try it, decide. If it isn&apos;t for you, tell us in the app
            — <strong className="font-semibold">no return needed, keep the pack</strong>.
            The full ₹{card.price} lands in your Zepto balance within 24 hours.
          </p>
          <div className="mt-3.5 grid grid-cols-3 gap-2">
            {STEPS.map((step) => (
              <div key={step.label} className="rounded-[11px] bg-white p-2.5">
                <div className="text-[9px] font-bold uppercase tracking-[0.06em] text-ink-faint">
                  {step.label}
                </div>
                <div className="mt-1 text-[12px] font-semibold leading-snug">
                  {step.text}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11.5px] leading-snug text-ink-soft">
            Applies to your first order from any new shelf · once per shelf ·
            covered up to ₹{REFUND_CAP}
          </p>
        </section>

        <section className="mt-3.5 rounded-[18px] bg-purple-tint p-4">
          <h3 className="text-[14.5px] font-bold tracking-tight">
            Why we picked this for you
          </h3>
          <ul className="mt-2.5 space-y-2">
            {card.why.map((reason, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-[7px] block h-[5px] w-[5px] shrink-0 rounded-full bg-purple-brand" />
                <span className="text-[13px] leading-[1.5]">
                  <RichText text={reason} />
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3.5 flex items-center justify-between gap-3">
            <span className="text-[11.5px] text-ink-soft">
              Based on your order history only
            </span>
            <button
              type="button"
              className="text-[12.5px] font-bold text-purple-brand"
            >
              Manage picks
            </button>
          </div>
        </section>

        {card.specs && card.specs.length > 0 && (
          <div className="mt-3.5 grid grid-cols-2 gap-2.5">
            {card.specs.map((spec) => (
              <div key={spec.label} className="rounded-[13px] bg-[#F7F6F8] p-3">
                <div className="text-[9px] font-bold uppercase tracking-[0.06em] text-ink-faint">
                  {spec.label}
                </div>
                <div className="mt-1 text-[14px] font-semibold">{spec.value}</div>
              </div>
            ))}
          </div>
        )}

        {card.sold_by && (
          <p className="mt-4 text-[11.5px] text-ink-faint">{card.sold_by}</p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3.5 bg-white px-4 pt-3 pb-5 shadow-[0_-8px_24px_-16px_rgba(0,0,0,0.35)]">
        <div className="shrink-0">
          <div className="text-[17px] font-bold leading-tight">₹{card.price}</div>
          <div className="text-[12px] text-ink-faint line-through">₹{card.mrp}</div>
        </div>
        <button
          type="button"
          className="flex-1 rounded-[16px] bg-purple-brand py-4 text-[16px] font-semibold text-white transition-colors hover:bg-purple-deep"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
