# KORA — Design System (`DESIGN.md`)

## 1. Brand Positioning

- **Name:** **KORA**
- **Tagline:** *"Ağır gramajlı günlük formlar."*
- **Origin & Aesthetic:** Istanbul-born, editorial minimal heavyweight streetwear. Restrained quiet-luxury utility anchored in dense matte cotton textiles (280–520 GSM knits, 10–16 oz wovens), architectural proportions, sharp hairline geometry, and natural warm-limestone studio light.
- **Language & Locale:** Turkish UI/copy (`lang="tr"`), TRY integer currency (`₺`, `tr-TR` formatting, `tabular-nums`).

---

## 2. Color Palette & WCAG Contrast Matrix

All values are registered in `src/app/globals.css` under Tailwind CSS v4 `@theme inline`. Contrast ratios below were empirically computed via relative luminance formula against the listed backgrounds.

| Token | Hex | Role | Contrast Notes & Guardrails |
| --- | --- | --- | --- |
| `--color-canvas` | `#F6F4F0` | Primary page background (*Kemik Beyazı*) | Base light canvas |
| `--color-surface` | `#EFECE6` | Section bands, cards, badges (*Sıcak Taş*) | Secondary surface |
| `--color-elevated` | `#FAF9F6` | Dialogs, sticky order summary, elevated header | Highest light surface |
| `--color-photo-bg` | `#ECE8E1` | Studio photography limestone backdrop | **Do NOT place `#6E6A63` normal text directly here (`4.40:1` fail)** |
| `--color-ink` | `#141413` | Primary text, primary buttons, active states (*Yıkamalı Siyah*) | `16.78:1` on canvas · `15.63:1` on surface · `17.51:1` on elevated · `15.10:1` on photo-bg (AAA) |
| `--color-ink-secondary` | `#524F4A` | Secondary copy, descriptions, photo metadata (*Taş Grisi*) | `7.42:1` on canvas · `6.91:1` on surface · `7.74:1` on elevated · `6.68:1` on photo-bg (AA/AAA) |
| `--color-ink-muted` | `#6E6A63` | Muted helper text on light UI surfaces **only** | `4.90:1` on canvas · `4.56:1` on surface (narrow AA margin) · `5.11:1` on elevated · **`4.40:1` on `#ECE8E1` (FAIL AA normal text; large text `3.0:1` only)** |
| `--color-hairline` | `#DDD8CE` | Decorative `1px` layout dividers & card edges | `1.29:1` on canvas · `1.20:1` on surface · `1.35:1` on elevated — **decorative ONLY (fails WCAG 1.4.11 `3:1`)** |
| `--color-border-control` | `#8C867C` | Interactive input/select borders & light swatch outlines | `3.29:1` on canvas · `3.06:1` on surface · `3.43:1` on elevated — **PASS WCAG 1.4.11 `3:1`** |
| `--color-accent-earth` | `#7C5C47` | Subtle editorial accent & hover/active highlights | `5.50:1` on canvas · `5.12:1` on surface · `#FAF9F6` on earth = `5.73:1` · `#FFFFFF` on earth = `6.04:1` (AA) |
| `--color-success` | `#2C5E3B` | In-stock, free-shipping threshold met, demo receipt | `6.90:1` on canvas · `6.43:1` on surface · `#FAF9F6` on success = `7.20:1` (AA/AAA) |
| `--color-warning` | `#8C5A1B` | Low stock (`<= 2`), `KORA15` minimum notice | `5.32:1` on canvas · `4.96:1` on surface · `#FAF9F6` on warning = `5.55:1` (AA) |
| `--color-error` | `#A62B2B` | Validation errors, invalid coupons, destructive alerts | `6.37:1` on canvas · `5.93:1` on surface · `#FAF9F6` on error = `6.64:1` (AA) |

### Colorway Swatch Tokens (`COLOR_META` in `src/lib/catalog.ts`)

| Token | Label | Hex | Border Outline |
| --- | --- | --- | --- |
| `kemik` | Kemik | `#EAE5DC` | Required: `1px solid #8C867C` |
| `tas` | Sıcak Taş | `#D8D0C3` | Required: `1px solid #8C867C` |
| `toprak` | Toprak | `#7C5C47` | None |
| `haki` | Haki | `#585D4A` | None |
| `antrasit` | Antrasit | `#343432` | None |
| `siyah` | Yıkamalı Siyah | `#1E1E1D` | None |

---

## 3. Typography System

Fonts are loaded via `next/font/google` in `src/app/layout.tsx` with `display: "swap"` and attached as CSS variables on `<html lang="tr">`. Both `latin` and `latin-ext` subsets are required for full Turkish glyph support (`Ç, Ğ, İ, Ö, Ş, Ü, ç, ğ, ı, ö, ş, ü`).

| Role | Family | Variable | Subsets | Weights | Usage & Discipline |
| --- | --- | --- | --- | --- | --- |
| Display / Headings | `Space Grotesk` | `--font-space-grotesk` | `latin`, `latin-ext` | `400`, `500`, `600`, `700` | **Max weight `700`** — never use `font-extrabold` (`800`), which synthesizes |
| Body / UI | `Plus Jakarta Sans` | `--font-plus-jakarta` | `latin`, `latin-ext` | `400`, `500`, `600`, `700` | Readable UI copy, forms, descriptions, navigation |
| Technical / Mono | `IBM Plex Mono` | `--font-ibm-plex-mono` | `latin`, `latin-ext` | `400`, `500`, `600` | Static font (explicit weights required); GSM specs, SKUs, prices, cart counts, `KORA-XXXX` receipts |

### Tailwind v4 Mapping & Fallbacks

```css
@theme inline {
  --font-display: var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-plus-jakarta), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-ibm-plex-mono), ui-monospace, "SFMono-Regular", Menlo, monospace;
}
```

### Scale, Numerals & Readability Rules
- **Numeric alignment:** Apply `font-mono tabular-nums` to all TRY prices, GSM badges, cart quantities, free-shipping counters, and order IDs.
- **Units & leading:** Use `rem` (never `px`) for `font-size`. Use unitless `line-height` (`1.05–1.15` on display headlines, `1.5` on body copy).
- **Fluid sizing & zoom safety:** Hero `<h1>` uses `clamp(2.25rem, 1.5rem + 3.2vw, 4.25rem)` (max/min ratio `1.89 <= 2.5`), keeping 200% browser zoom compliant with WCAG 1.4.4.
- **Line length & wrapping:** Cap editorial paragraphs at `max-w-[60ch]`. Use `text-wrap: balance` on headings and `text-wrap: pretty` on prose (never globally on `*`).
- **Tone & casing:** Use sentence case for buttons, CTAs, and Turkish prose; reserve uppercase strictly for technical abbreviations (`GSM`, `SKU`, coupon codes, size labels `XS`–`XL`). Avoid decorative all-caps eyebrow clutter.
- **`₺` (`U+20BA`) glyph verification note:** Native inclusion of the Turkish Lira sign (`₺`, `U+20BA`) inside Google Fonts' `latin-ext` subsets for `Space Grotesk`, `Plus Jakarta Sans`, and `IBM Plex Mono` could not be confirmed offline prior to build. System fallback stacks are declared above; verify `₺1.190` visually at `1440x900` and `390x844` during live browser QA.

---

## 4. Layout, Geometry & Interactive States

- **Radii:** Sharp architectural edges — `--radius-none: 0px` and `--radius-xs: 2px` only. Avoid pill/rounded-xl card chrome; swatches use sharp square geometry for consistency.
- **Depth & borders:** Flat editorial layering via tonal surface shifts (`#F6F4F0` → `#EFECE6` → `#FAF9F6`) and `1px solid var(--color-hairline)` dividers rather than drop shadows. All interactive controls (`input`, `select`, `textarea`, light swatches) use `1px solid var(--color-border-control)` (`#8C867C`, `>= 3:1` non-text contrast).
- **Sizing & touch targets:** Never lock text-bearing buttons, tabs, or badges to a fixed `height` — use `min-block-size`. Ensure targets are `>= 24x24px` (form controls `min-block-size: 48px`, `52px` under `@media (pointer: coarse)`). Form input font size is `max(1rem, 1em)` to prevent iOS Safari auto-zoom.
- **Focus visibility:** Global `:focus-visible` ring — `outline: 2px solid var(--color-ink); outline-offset: 2px;` (`16.78:1` on canvas). Never suppress focus outlines or place positive `tabindex`.
- **Aspect ratios (CLS prevention):** Hero container `aspect-[16/9]` (or full-bleed framed ratio matching `1344x756`); product cards, lookbook cards, and fabric macros `aspect-[3/4]` (matching `864x1152`).

---

## 5. Photography Art Direction

- **Target mood:** Quiet, brutalist Istanbul daylight gallery aesthetic — warm honed limestone backdrop (`#ECE8E1`), diffused directional side-left daylight, subtle medium-format film grain, dry-hand matte cotton texture.
- **Hard exclusions:** Zero brand logos, chest prints, graphic text, watermarks, neon/colored lighting, glossy synthetic sheen, or cluttered props.
- **Hero framing:** Wide `16:9` (`1344x756`) with the left ~45% reserved as calm sunlit limestone wall so `#141413` editorial typography overlays cleanly without card boxes or dark scrims.
- **Catalog & lookbook framing:** Consistent `3:4` (`864x1152`) RGB PNG framing.
- **Provenance & quota note:** Three hero/macro reference frames were generated via `default_api:generate_image`, and the remaining 18 assets were curated from free-license Pexels photographs graded via warm-limestone Pillow LUTs after `gemini-nano-banana-3` hit quota exhaustion. Full 21-row provenance, caveats, and drop-in replacement guidance are documented in [`docs/DECISIONS.md`](./DECISIONS.md) (ADR-006).

---

## 6. Motion Philosophy

- **Engine & respect for preference:** Wrap the application root in `<MotionConfig reducedMotion="user">` (`motion` v15.0.4). Gate transforms and discrete transitions inside `@media (prefers-reduced-motion: no-preference)`. Under `prefers-reduced-motion: reduce`, shorten durations (e.g. `0.1s`) rather than using `animation-duration: 0.01ms`.
- **Compositor discipline:** Animate `opacity` and `transform` only; never animate layout geometry (`top`/`left`/`width`) or leave off-screen elements stuck at `opacity: 0`.
- **Announcement bar:** Strictly **static** — **no auto-scrolling marquee** (avoids WCAG 2.2.2 distraction/pause-control failures and unnecessary paint work).

---

## 7. Native Overlay & Disclosure Patterns

### Native `<dialog>` Modal Suite
Used for `CartDrawer`, `SearchModal` (`⌘K`/`Ctrl+K`), `SizeGuideModal`, `MobileMenuDrawer`, and `/magaza` mobile filter drawer via a shared `<NativeDialog>` primitive:
- Open strictly with `showModal()`. Do **not** add `role="dialog"`, `aria-modal`, custom JS focus traps, `inert` toggling, or `body { overflow: hidden }` scroll locks.
- Light dismiss via `closedby="any"` plus a Safari `pointerdown`/`pointerup` bounding-rect fallback (dismiss only when both down and up land outside).
- Scroll containment on **both** `dialog:modal { overscroll-behavior: contain; }` and `dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }` (`::backdrop` defaults to `overflow: visible`, ignoring `overscroll-behavior` without `overflow: hidden`).
- Scope `display: flex` to `dialog[open]` (never unconditional `dialog { display: flex }`).
- Enter/exit transitions use `@starting-style`, `overlay` in `transition-property`, and a **separate** `transition-behavior: allow-discrete` declaration under `prefers-reduced-motion: no-preference`, paired with a lazy `canTransitionDisplay()` probe + `[data-closing]` fallback for Firefox (bug 1882408) and Safari.
- Drawer variants slide from inline-end/start (`--dialog-enter-transform: translateX(100%)` / `-100%`) at `height: 100svh; max-height: 100svh; margin: 0`.
- Each modal uses its own `<h1>` linked via `aria-labelledby`, resets `dialog.returnValue = ""` on `close`, and ensures only one modal stays open at a time when `⌘K`/`Ctrl+K` fires.

### Native `<details>` Accordions (PDP)
Used on `/urun/[slug]` for *Kumaş & Gramaj*, *Beden & Kalıp*, *Bakım Talimatları*, and *Kargo & İade*:
- Non-exclusive adjacent `<details>` elements (omitting `name` so shoppers can compare fabric and care side by side).
- Plain text/span inside `<summary>` — **no headings inside `<summary>`** (prevents JAWS/TalkBack from dropping heading semantics).
- Hide native `::marker` (`list-style: none`), render a custom rotated chevron placed immediately next to label text, and progressively enhance `details::details-content` with `interpolate-size: allow-keywords`, `contain: layout`, and `transition-behavior: allow-discrete` inside `@media (prefers-reduced-motion: no-preference)`.
