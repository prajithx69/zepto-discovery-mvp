"use client";

import { AvatarIcon } from "./Icons";
import { StatusBar } from "./StatusBar";
import { TabBar, type PhoneTab } from "./TabBar";
import type { Profile } from "@/lib/types";

const MENU = [
  { label: "Orders", sub: "Track & reorder" },
  { label: "Addresses", sub: "Home, work & more" },
  { label: "Wallet", sub: "₹0 balance" },
  { label: "Help", sub: "FAQs and support" },
];

function ChevronRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-ink-faint"
      aria-hidden
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function AccountView({
  profile,
  onTab,
}: {
  profile: Profile;
  onTab: (tab: PhoneTab) => void;
}) {
  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar />

      <header className="px-4 pt-2 pb-1">
        <h1 className="text-[19px] font-bold tracking-tight">Account</h1>
      </header>

      <div className="no-scrollbar flex-1 overflow-y-auto px-4 pb-4">
        <div className="mt-2 flex items-center gap-3 rounded-[16px] bg-purple-tint p-4">
          <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#2A2830]">
            <AvatarIcon className="h-[26px] w-[26px] text-white" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-bold">{profile.name}</p>
            <p className="truncate text-[12px] text-ink-soft">
              {profile.address}
            </p>
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-[16px] border border-hairline">
          {MENU.map((row, i) => (
            <button
              key={row.label}
              type="button"
              className={`flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#F7F6F8] active:bg-[#F1F0F4] ${
                i > 0 ? "border-t border-hairline" : ""
              }`}
            >
              <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#F1F0F4] text-[13px] font-bold text-purple-brand">
                {row.label[0]}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13.5px] font-semibold leading-tight">
                  {row.label}
                </span>
                <span className="block text-[11.5px] text-ink-faint">
                  {row.sub}
                </span>
              </span>
              <ChevronRight />
            </button>
          ))}
        </div>

        <p className="pt-4 text-[11px] text-ink-faint">
          Demo profile view — menu items are non-functional.
        </p>
      </div>

      <TabBar active="account" onSelect={onTab} />
    </div>
  );
}
