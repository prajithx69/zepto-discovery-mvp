"use client";

import { useState } from "react";
import { ProductIcon, guessCategory } from "./CategoryIcon";
import { CrossingCard } from "./CrossingCard";
import {
  AvatarIcon,
  BoltIcon,
  ChevronDownIcon,
  SearchIcon,
  WalletIcon,
} from "./Icons";
import { StatusBar } from "./StatusBar";
import { TabBar, type PhoneTab } from "./TabBar";
import type { CardContent, Profile, ShelfItem } from "@/lib/types";

const CHIPS = ["All", "Grocery", "Snacks", "Beverages", "Personal care"];

function Shelf({ title, items }: { title: string; items: ShelfItem[] }) {
  return (
    <section className="mt-6">
      <div className="flex items-baseline justify-between px-4">
        <h2 className="text-[17px] font-bold tracking-tight">{title}</h2>
        <button
          type="button"
          className="text-[13px] font-medium text-ink-soft transition-colors hover:text-ink"
        >
          See all
        </button>
      </div>
      {items.length === 0 ? (
        <p className="px-4 pt-3 text-[12.5px] text-ink-faint">
          Nothing in this category here.
        </p>
      ) : (
        <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-4 pb-1">
          {items.map((item) => (
            <div key={item.name} className="w-[104px] shrink-0">
              <ProductIcon
                name={item.name}
                className="h-[104px] w-[104px] rounded-[14px]"
                glyphClassName="h-[38%] w-[38%]"
              />
              <p className="mt-2 line-clamp-2 text-[12.5px] font-medium leading-snug">
                {item.name}
              </p>
              <div className="mt-1.5 flex items-center justify-between gap-1">
                <span className="text-[13px] font-bold">₹{item.price}</span>
                <button
                  type="button"
                  className="rounded-[9px] border border-hairline bg-white px-2.5 py-1 text-[11px] font-bold tracking-wide transition-colors hover:border-purple-line hover:bg-purple-tint hover:text-purple-brand active:scale-[0.96]"
                >
                  ADD
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function HomeScreen({
  profile,
  card,
  onOpen,
  tab,
  onTab,
}: {
  profile: Profile;
  card: CardContent;
  onOpen: () => void;
  tab: PhoneTab;
  onTab: (tab: PhoneTab) => void;
}) {
  const [chip, setChip] = useState("All");

  // Visual-state selection that also filters the shelves when it's easy —
  // shelf items carry no category, so we infer one from the name.
  const filterByChip = (items: ShelfItem[]) =>
    chip === "All"
      ? items
      : items.filter((it) => guessCategory(it.name) === chip);

  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar />

      <div className="no-scrollbar flex-1 overflow-y-auto">
        <header className="flex items-start justify-between gap-3 px-4 pt-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <BoltIcon className="h-[19px] w-[19px] shrink-0" />
              <h1 className="whitespace-nowrap text-[19.5px] font-bold tracking-tight">
                Delivered in 8 minutes
              </h1>
            </div>
            <div className="mt-0.5 flex items-center gap-1">
              <span className="shrink-0 text-[12.5px] font-semibold">Home -</span>
              <span className="truncate text-[12.5px] text-ink-soft">
                {profile.address}
              </span>
              <ChevronDownIcon className="h-4 w-4 shrink-0 text-ink" />
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 pt-1">
            <span className="flex items-center gap-1 rounded-full bg-[#F2F1F4] px-2.5 py-1.5">
              <WalletIcon className="h-[15px] w-[15px] text-purple-brand" />
              <span className="text-[12.5px] font-semibold">₹0</span>
            </span>
            <button
              type="button"
              onClick={() => onTab("account")}
              aria-label="Account"
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#2A2830] transition-transform hover:opacity-90 active:scale-[0.94]"
            >
              <AvatarIcon className="h-[21px] w-[21px] text-white" />
            </button>
          </div>
        </header>

        <div className="mt-3.5 px-4">
          <button
            type="button"
            onClick={() => onTab("search")}
            className="flex w-full items-center gap-2.5 rounded-[14px] bg-[#F4F3F5] px-3.5 py-3 text-left transition-colors hover:bg-[#ECEBEE]"
          >
            <SearchIcon className="h-[17px] w-[17px] text-ink-faint" />
            <span className="text-[13.5px] text-ink-faint">
              {profile.searchPlaceholder}
            </span>
          </button>
        </div>

        <div className="no-scrollbar mt-3.5 flex gap-2 overflow-x-auto px-4">
          {CHIPS.map((c) => {
            const active = c === chip;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setChip(c)}
                className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors active:scale-[0.97] ${
                  active
                    ? "bg-purple-brand text-white"
                    : "border border-hairline bg-white text-ink hover:bg-[#F4F3F5]"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        <div className="mt-4 px-4">
          <CrossingCard card={card} onOpen={onOpen} />
        </div>

        <Shelf title="Buy again" items={filterByChip(profile.buyAgain)} />
        <Shelf
          title="Recommended for you"
          items={filterByChip(profile.recommended)}
        />

        <p className="px-4 pt-6 pb-5 text-[12.5px] text-ink-faint">
          You&apos;re all caught up
        </p>
      </div>

      <TabBar active={tab} onSelect={onTab} />
    </div>
  );
}
