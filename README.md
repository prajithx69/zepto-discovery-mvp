# Zepto — cross-category discovery

Prototype of a single home-feed card that argues a shopper into a shelf they've
never bought from. Claude reads the shopper's purchase history and picks one of
three levers — **BRAND**, **DEAL**, or **GUARANTEE** — then writes the card copy.

## Run it

```bash
npm install
cp .env.example .env.local   # add your ANTHROPIC_API_KEY
npm run dev
```

## Deploy

Import the repo into Vercel and set **`ANTHROPIC_API_KEY`** in Project →
Settings → Environment Variables. Nothing else to configure — no `vercel.json`,
no build overrides.

## What's where

| Path | What it does |
| --- | --- |
| `app/page.tsx` | Profile switcher, purchase-history panel, phone, PM view |
| `app/api/generate/route.ts` | Calls Claude, returns the card JSON |
| `lib/prompt.ts` | **System prompt — replace `SYSTEM_PROMPT` with the real one** |
| `lib/profiles.ts` | **Placeholder profiles — replace all three** |
| `lib/validate.ts` | Client-side gate that blocks display |
| `lib/types.ts` | `CardContent`, `Profile`, `REFUND_CAP` |
| `components/CrossingCard.tsx` | The outlined card (all three lever variants) |
| `components/HomeScreen.tsx` | Screen 1 / 3 |
| `components/ProductScreen.tsx` | Screen 2 |

`lib/prompt.ts` and `lib/profiles.ts` are the two files to swap when the real
prompt and profiles arrive. Everything else reads from their shapes.

## The API contract

`POST /api/generate` takes `{ profile }` and returns `{ card, raw, model }`.
The card object:

```jsonc
{
  "lever": "BRAND",                  // BRAND | DEAL | GUARANTEE
  "reason_line": "...",              // top line of the card
  "product": "Dabur Red Paste 200g",
  "category": "Personal care",       // the new shelf
  "meta": "...",                     // subtitle
  "price": 96,
  "mrp": 135,
  "why": ["...", "...", "..."],      // PDP "Why we picked this for you"

  // optional, presentation only
  "lever_reason": "...",             // one sentence, shown in the PM view
  "value_line": "...",               // DEAL only
  "expires_in": "6h left",           // DEAL only
  "specs": [{ "label": "FORMULA", "value": "Fluoride-free" }],
  "sold_by": "..."
}
```

The first eight fields are required; the card renders without the rest.
`lever_reason` exists because the PM view needs a one-sentence rationale that
isn't shopper-facing — it falls back to a static description of the lever when
the model omits it.

## Model notes

The route uses `claude-sonnet-4-6`. That model doesn't support structured
outputs (`output_config.format`) or strict tool use, so the prompt asks for bare
JSON and the route parses defensively — it strips code fences and slices from
the first `{` to the last `}`. If you later move to a model that supports
structured outputs, replace `extractJson` with a schema on the request and the
parsing problem goes away.

## Validation

`validateCard` runs on the client, between the fetch and the render. It blocks
display when:

- `lever` isn't one of `BRAND` / `DEAL` / `GUARANTEE`
- any prose field (`reason_line`, `meta`, each `why` entry, `lever_reason`,
  `value_line`) contains self-correction language — "actually", "wait", "let me
  reconsider", "on second thought", "hmm", "scratch that", and similar
- a required field is missing or empty, or `price` isn't below `mrp`

A blocked response leaves the previous card on the phone and prints the reason
in the PM view, so a bad generation never silently replaces a good one.

Note that the self-correction check is a blunt keyword match by design — a
legitimate use of the word "actually" in card copy will also block. Loosen the
patterns in `lib/validate.ts` if that turns out to bite.
