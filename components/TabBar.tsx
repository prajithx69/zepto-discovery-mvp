"use client";

import { AccountIcon, CartIcon, HomeIcon, SearchIcon } from "./Icons";

export type PhoneTab = "home" | "search" | "cart" | "account";

const TABS: { key: PhoneTab; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "search", label: "Search" },
  { key: "cart", label: "Cart" },
  { key: "account", label: "Account" },
];

const base =
  "flex w-16 flex-col items-center gap-1 transition-colors active:scale-[0.95]";

/** Bottom nav. All four tabs switch the view inside the phone frame. */
export function TabBar({
  active,
  onSelect,
}: {
  active: PhoneTab;
  onSelect: (tab: PhoneTab) => void;
}) {
  return (
    <nav className="flex shrink-0 items-start justify-around bg-white px-2 pt-2.5 pb-4">
      {TABS.map((tab) => {
        const on = tab.key === active;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onSelect(tab.key)}
            className={`${base} ${on ? "text-purple-brand" : "text-ink-faint hover:text-ink-soft"}`}
          >
            {tab.key === "home" && (
              <HomeIcon className="h-[22px] w-[22px]" active={on} />
            )}
            {tab.key === "search" && <SearchIcon className="h-[22px] w-[22px]" />}
            {tab.key === "cart" && <CartIcon className="h-[22px] w-[22px]" />}
            {tab.key === "account" && (
              <AccountIcon className="h-[22px] w-[22px]" />
            )}
            <span className={`text-[11px] ${on ? "font-semibold" : "font-medium"}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
