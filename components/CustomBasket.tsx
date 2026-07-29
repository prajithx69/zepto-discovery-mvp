"use client";

import { CATEGORIES } from "@/lib/types";

/** One editable purchase row. `count` is kept as a string for input friendliness. */
export interface BasketRow {
  item: string;
  category: string;
  count: string;
}

export function emptyRow(): BasketRow {
  return { item: "", category: "", count: "" };
}

export function CustomBasket({
  rows,
  onChange,
  onAdd,
  onRemove,
  categoriesShopped,
}: {
  rows: BasketRow[];
  onChange: (index: number, patch: Partial<BasketRow>) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
  categoriesShopped: string[];
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-faint">
          Your basket
        </h2>
        <span className="text-[11px] text-ink-faint">
          item · category · count
        </span>
      </div>

      <div className="mt-2.5 space-y-2">
        {rows.map((row, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              type="text"
              value={row.item}
              onChange={(e) => onChange(i, { item: e.target.value })}
              placeholder="Item name"
              className="min-w-0 flex-1 rounded-[10px] bg-[#F4F3F5] px-3 py-2 text-[13px] outline-none placeholder:text-ink-faint focus:ring-2 focus:ring-purple-line"
            />
            <select
              value={row.category}
              onChange={(e) => onChange(i, { category: e.target.value })}
              className={`w-[124px] shrink-0 rounded-[10px] bg-[#F4F3F5] px-2.5 py-2 text-[13px] outline-none focus:ring-2 focus:ring-purple-line ${
                row.category ? "text-ink" : "text-ink-faint"
              }`}
            >
              <option value="">Category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={1}
              value={row.count}
              onChange={(e) => onChange(i, { count: e.target.value })}
              placeholder="0"
              className="w-[56px] shrink-0 rounded-[10px] bg-[#F4F3F5] px-2.5 py-2 text-[13px] outline-none placeholder:text-ink-faint focus:ring-2 focus:ring-purple-line"
            />
            <button
              type="button"
              onClick={() => onRemove(i)}
              aria-label="Remove item"
              className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full text-ink-faint transition-colors hover:bg-[#FDECEC] hover:text-[#A32020]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="h-[15px] w-[15px]"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="mt-3 rounded-full border border-hairline bg-white px-4 py-2 text-[12.5px] font-semibold text-ink transition-colors hover:bg-[#F4F3F5]"
      >
        + Add item
      </button>

      <div className="mt-4">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-faint">
          Categories shopped · derived
        </h2>
        {categoriesShopped.length > 0 ? (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {categoriesShopped.map((c) => (
              <span
                key={c}
                className="rounded-full bg-purple-tint px-2.5 py-1 text-[11.5px] font-medium text-purple-brand"
              >
                {c}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-[12.5px] text-ink-faint">
            Pick a category on each row and it shows up here.
          </p>
        )}
      </div>
    </div>
  );
}
