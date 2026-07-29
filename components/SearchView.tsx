"use client";

import { useState } from "react";
import { ProductIcon } from "./CategoryIcon";
import { ChevronLeftIcon, SearchIcon } from "./Icons";
import { StatusBar } from "./StatusBar";
import { TabBar, type PhoneTab } from "./TabBar";
import type { Profile } from "@/lib/types";

/** Placeholder results — this is a demo overlay, not a real search. */
const DUMMY = [
  { name: "Amul Butter 500g", price: 275 },
  { name: "Dabur Honey 250g", price: 199 },
  { name: "Lay's Classic Salted", price: 20 },
  { name: "Colgate MaxFresh 150g", price: 99 },
  { name: "Thums Up 750ml", price: 45 },
];

export function SearchView({
  profile,
  onClose,
  onTab,
}: {
  profile: Profile;
  onClose: () => void;
  onTab: (tab: PhoneTab) => void;
}) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const results = q
    ? DUMMY.filter((d) => d.name.toLowerCase().includes(q))
    : DUMMY;

  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar />

      <header className="flex shrink-0 items-center gap-2.5 px-4 py-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close search"
          className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#F4F3F5] transition-colors hover:bg-[#E9E8EC] active:scale-[0.94]"
        >
          <ChevronLeftIcon className="h-[18px] w-[18px]" />
        </button>
        <div className="flex flex-1 items-center gap-2.5 rounded-[14px] bg-[#F4F3F5] px-3.5 py-2.5">
          <SearchIcon className="h-[17px] w-[17px] shrink-0 text-ink-faint" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={profile.searchPlaceholder}
            className="w-full bg-transparent text-[13.5px] outline-none placeholder:text-ink-faint"
          />
        </div>
      </header>

      <div className="no-scrollbar flex-1 overflow-y-auto px-4 pb-4">
        <p className="pt-1 pb-2 text-[10px] font-bold uppercase tracking-[0.08em] text-ink-faint">
          {q ? "Results" : "Popular right now"}
        </p>
        <div className="space-y-3">
          {results.length === 0 && (
            <p className="text-[13px] text-ink-soft">
              No matches for &ldquo;{query}&rdquo;.
            </p>
          )}
          {results.map((item) => (
            <div key={item.name} className="flex items-center gap-3">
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
              <button
                type="button"
                className="shrink-0 rounded-[9px] border border-hairline bg-white px-3 py-1 text-[11px] font-bold tracking-wide transition-colors hover:border-purple-line hover:bg-purple-tint hover:text-purple-brand active:scale-[0.96]"
              >
                ADD
              </button>
            </div>
          ))}
        </div>
        <p className="pt-4 text-[11px] text-ink-faint">
          Demo search — results are placeholders.
        </p>
      </div>

      <TabBar active="search" onSelect={onTab} />
    </div>
  );
}
