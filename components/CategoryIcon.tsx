import type { Category } from "@/lib/types";

/**
 * Guess a product's category from its name, so shelf and cart items — which
 * only carry a name and price — can still show a category-appropriate icon.
 * Demo-level: keyword match, first hit wins, falls back to Grocery.
 */
const RULES: [RegExp, Category][] = [
  [/dishwash|detergent|cleaner|floor|toilet|phenyl|harpic|\bvim\b|surf|freshener|spray/i, "Home care"],
  [/milk|butter|cheese|curd|paneer|ghee|yogurt|yoghurt|dahi|\beggs?\b|amul/i, "Dairy"],
  [/toothpaste|paste|face ?wash|soap|shampoo|handwash|bathing bar|lotion|cream|deodorant|nivea|dove|colgate/i, "Personal care"],
  [/chips|kurkure|bhujia|namkeen|popcorn|chikki|biscuit|cookie|parle|good day|50-?50|munch|bingo|snack|maska|wafer|rusk/i, "Snacks"],
  [/cola|coke|thums|pepsi|monster|red ?bull|sting|energy|juice|cold ?brew|coffee|\btea\b|soda|\bwater\b|brew|drink/i, "Beverages"],
  [/pencil|\bpen\b|notebook|eraser|stationery|marker|\bcopy\b/i, "Stationery"],
  [/\bpet\b|\bdog\b|cat food|whiskas|pedigree|kibble|\bpaw\b/i, "Pet"],
  [/charger|cable|\bplug\b|battery|bulb|adapter|earphone|headphone|\busb\b/i, "Electronics"],
  [/diaper|\bbaby\b|pampers|wipes/i, "Baby"],
  [/apple|banana|tomato|onion|potato|vegetable|fruit|spinach|produce/i, "Fresh produce"],
  [/atta|\bdal\b|rice|salt|sugar|\boil\b|honey|noodles|maggi|flour|masala|basmati|almond|muesli|bread|croissant|\bbun\b/i, "Grocery"],
];

export function guessCategory(name: string): Category {
  for (const [re, cat] of RULES) if (re.test(name)) return cat;
  return "Grocery";
}

function Glyph({ category, className }: { category: Category; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  switch (category) {
    case "Personal care":
      return (
        <svg {...common}>
          <path d="M12 3.5c3 3.8 5 6.4 5 9a5 5 0 0 1-10 0c0-2.6 2-5.2 5-9Z" />
        </svg>
      );
    case "Beverages":
      return (
        <svg {...common}>
          <path d="M7 8h10l-1 11a2 2 0 0 1-2 1.8H10a2 2 0 0 1-2-1.8L7 8Z" />
          <path d="M6 8h12" />
          <path d="M13 3l-1.4 5" />
        </svg>
      );
    case "Snacks":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="10" cy="9.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="11" r="1" fill="currentColor" stroke="none" />
          <circle cx="11" cy="14.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Grocery":
      return (
        <svg {...common}>
          <path d="M6.5 8h11l-1 11.5a1 1 0 0 1-1 .9H8.5a1 1 0 0 1-1-.9L6.5 8Z" />
          <path d="M9.5 8a2.5 2.5 0 0 1 5 0" />
        </svg>
      );
    case "Home care":
      return (
        <svg {...common}>
          <rect x="9" y="10" width="6" height="10" rx="1" />
          <path d="M10 10V7h3v3M13 5.5h3.5M9 8H6" />
        </svg>
      );
    case "Dairy":
      return (
        <svg {...common}>
          <path d="M8 9l1-3.5h6L16 9v11H8z" />
          <path d="M9 5.5 12 8l3-2.5" />
        </svg>
      );
    case "Electronics":
      return (
        <svg {...common}>
          <path d="M9 3v4M15 3v4M7.5 7h9v2.5a4.5 4.5 0 0 1-9 0V7ZM12 14v6" />
        </svg>
      );
    case "Pet":
      return (
        <svg {...common}>
          <ellipse cx="8" cy="9.5" rx="1.4" ry="1.9" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="8.5" rx="1.4" ry="1.9" fill="currentColor" stroke="none" />
          <ellipse cx="16" cy="9.5" rx="1.4" ry="1.9" fill="currentColor" stroke="none" />
          <path
            d="M12 12.5c2.3 0 4 1.7 4 3.5S14.2 20 12 20s-4-.2-4-2 1.7-3.5 4-3.5Z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
    case "Stationery":
      return (
        <svg {...common}>
          <path d="M5 19l1.3-3.7L15 6.6l2.4 2.4L8.7 17.7 5 19Z" />
          <path d="M13.2 8.4 15.6 10.8" />
        </svg>
      );
    case "Fresh produce":
      return (
        <svg {...common}>
          <path d="M5.5 18.5C5.5 11 10.5 6 18.5 5.5c.5 8-4.5 13-13 13Z" />
          <path d="M8.5 15.5 15.5 8.5" />
        </svg>
      );
    case "Baby":
      return (
        <svg {...common}>
          <path d="M12 19.5s-6.5-4-6.5-8.6A3.4 3.4 0 0 1 12 8.4a3.4 3.4 0 0 1 6.5 2.5c0 4.6-6.5 8.6-6.5 8.6Z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M6.5 8h11l-1 11.5a1 1 0 0 1-1 .9H8.5a1 1 0 0 1-1-.9L6.5 8Z" />
        </svg>
      );
  }
}

/**
 * A tinted, rounded product thumbnail with a centred category glyph — the
 * stand-in for a real product photo. `tone="accent"` uses the purple accent
 * (for the crossing card so it stays prominent); default is a soft neutral.
 */
export function ProductIcon({
  name,
  category,
  tone = "neutral",
  className = "",
  glyphClassName = "h-1/2 w-1/2",
}: {
  name?: string;
  category?: Category | string;
  tone?: "neutral" | "accent";
  className?: string;
  glyphClassName?: string;
}) {
  const cat = ((category as Category) ??
    guessCategory(name ?? "")) as Category;
  const toneCls =
    tone === "accent"
      ? "bg-purple-tint text-purple-brand"
      : "bg-[#F1F0F4] text-ink-soft";
  return (
    <div className={`flex items-center justify-center ${toneCls} ${className}`}>
      <Glyph category={cat} className={glyphClassName} />
    </div>
  );
}
