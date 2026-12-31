# KORA — Architectural Decision Records (`DECISIONS.md`)

Concise log of technical, repository, UX, and asset-sourcing decisions for the KORA storefront (`feat/kora-casual-storefront`).

---

## ADR-001: Next.js 15.5.31 + React 19.3.1 + Tailwind v4.3.5 with Pinned Compatible Tooling

- **Status:** Accepted · **Date:** 2026-12-31
- **Context:** Installing floating latest tags on Next.js 15 risks breaking incompatibilities with ESLint 10, TypeScript 7, and `@types/node` 26, while `vitest` + `jsdom` lacks native `<dialog>` modal APIs.
- **Decision:** Pin exact compatible versions in `package.json` / `package-lock.json` (zero `--force` / `--legacy-peer-deps`):
  - Runtime: `next@15.5.31`, `react@19.3.1`, `react-dom@19.3.1`, `lucide-react@1.98.0`, `motion@15.0.4`.
  - Styling & lint/types: `tailwindcss@4.3.5`, `@tailwindcss/postcss@4.3.5`, `eslint@9.39.5`, `eslint-config-next@15.5.31`, `@eslint/eslintrc@3.3.7`, `typescript@5.9.3`, `@types/node@22.20.8`, `@types/react@19.3.4`, `@types/react-dom@19.3.0`.
  - Testing: `vitest@5.1.2`, `vite@8.4.6`, `@vitejs/plugin-react@6.4.0`, `jsdom@31.3.0`, `@testing-library/jest-dom@8.0.0`, `@testing-library/react@16.3.3`, `@testing-library/user-event@14.6.15`, `@testing-library/dom@^10.0.0`.
  - `next.config.ts` keeps `reactStrictMode: true` and `images: { formats: ["image/avif", "image/webp"] }` (optimization enabled for Vercel; `unoptimized` left unset).
  - `vitest.setup.ts` polyfills `HTMLDialogElement.prototype.{show,showModal,close}` (verified `undefined` in `jsdom@31.3.0`) and provides a plain `MediaQueryList` fallback for `window.matchMedia` so `vi.restoreAllMocks()` cannot break it.
- **Consequences & Caveats:**
  - `eslint@9.39.5` prints an upstream deprecation warning because `eslint-config-next@15.5.31` constrains ESLint to `<= 9.x`. Do **not** upgrade to ESLint 10 on Next 15.
  - `npm audit --omit=dev` flags 2 upstream advisories (1 moderate, 1 high) solely in `next@15.5.31`'s nested `postcss <= 8.5.22`; the only suggested fix is breaking `npm audit fix --force` to `next@16.5.3`. Intentionally retained on Next 15 per requirements.
  - `@emnapi/runtime@1.11.3` appears as `extraneous` under `npm ls --depth=0` (npm 12 hoisting an optional bundled peer of `@tailwindcss/oxide-wasm32-wasi@4.3.5`); `npm ls --depth=0` exits `0`.
  - Vite 8 emits a non-blocking ESM-loader notice on `vitest.config.ts` because `package.json` intentionally omits `"type": "module"` for standard Next.js 15 CJS config compatibility.

---

## ADR-002: Preservation of All 357 Web Development Studio v1.4.3 Starter Files

- **Status:** Accepted · **Date:** 2026-12-31
- **Context:** The target repository initializes with 357 Web Development Studio v1.4.3 files (`.agents/`, `.codex/`, `AGENTS.md`, `agents/`, `templates/`, `scripts/`, `MANIFEST.json`, `SKILL_LOCK.json`, `ROLE_SKILL_MAP.json`, root `README.md`, `DECISION_LOG.md`, etc.) committed at `4b151b4`. Project rules forbid modifying those starter files.
- **Decision:** Keep all 357 starter files completely untouched. Place storefront code directly at root (`src/`, `public/`, root configs), isolate project documentation under `docs/` (`DESIGN.md`, `SPEC.md`, `DECISIONS.md`), ignore build/env artifacts via `.gitignore`, and exclude starter directories in `tsconfig.json` and `eslint.config.mjs`.
- **Consequences & Caveats:**
  - `scripts/validate_studio.py` lines 50–51 enforce an **exact-set** file equality check against `MANIFEST.json`:
    ```python
    actual_files={p.relative_to(root).as_posix() for p in root.rglob("*") if p.is_file() and ".git" not in p.relative_to(root).parts and "__pycache__" not in p.relative_to(root).parts}
    assert actual_files=={e["path"] for e in manifest["files"]}|{"MANIFEST.json"}
    ```
    That assertion applies to the clean **setup snapshot** only and will naturally fail once application files (`package.json`, `src/`, `public/`, `docs/`) are added. The authoritative starter-preservation verification gate for this repo is **`git diff 4b151b4 --stat`** returning empty output.

---

## ADR-003: Native `<dialog>` Modal Suite Over Custom JS Overlays

- **Status:** Accepted · **Date:** 2026-12-31
- **Context:** Custom `div[role="dialog"]` overlays require fragile manual focus traps, `inert` tree management, `aria-modal` bookkeeping, and `body { overflow: hidden }` scroll locks that break mobile Safari viewports and jump scrollbars.
- **Decision:** Implement every modal/drawer (`CartDrawer`, `SearchModal`, `SizeGuideModal`, `MobileMenuDrawer`, `CatalogFilterDrawer`) via a shared `<NativeDialog>` primitive using the HTML Living Standard `<dialog>` API and `showModal()`:
  - **Omit** `role="dialog"`, `aria-modal`, custom JS focus traps, `inert` toggling, and `body { overflow: hidden }` / `position: fixed`.
  - **Light dismiss:** `closedby="any"` plus a Safari fallback (dismiss only when BOTH `pointerdown` and `pointerup` land outside `dialog.getBoundingClientRect()`, preventing text-selection drags from dismissing).
  - **Scroll containment:** `overscroll-behavior: contain` on **both** `dialog:modal` and `dialog::backdrop` paired with `overflow: hidden` on `::backdrop` (without `overflow: hidden`, `::backdrop` defaults to `visible` and ignores `overscroll-behavior`).
  - **Discrete transitions:** Scope `display: flex` to `dialog[open]`, include `overlay` in `transition-property`, keep `transition-behavior: allow-discrete` as a separate declaration, use `@starting-style` under `@media (prefers-reduced-motion: no-preference)`, and intercept `cancel` through a lazy `canTransitionDisplay()` probe + `[data-closing]` + `getAnimations()` exit fallback for Firefox (bug 1882408) and Safari.
  - **TypeScript:** `node_modules/@types/react/index.d.ts` (v19.3.4) already declares `closedby?: "any" | "closerequest" | "none"`; `src/types/jsx.d.ts` maintains minimal augmentation with a targeted ESLint suppression for TS's required unused generic parameter name `T`.
- **Consequences:** Built-in browser top layer, native `Esc` handling, automatic background inertness, automatic focus restoration, and minimal JS surface. Progressive enhancement applies to Safari (`closedby` / non-scrollable `overscroll-behavior: contain`) and Firefox (`overlay` / discrete `display` transition).

---

## ADR-004: ASCII Coupon Normalization & Turkish Diacritic Folding

- **Status:** Accepted · **Date:** 2026-12-31
- **Context:** In JavaScript under Node v22.23.5, `"hosgeldin10".toLocaleUpperCase("tr-TR")` evaluates to **`"HOSGELDİN10"`** (dotted capital `İ`), silently breaking strict equality against `"HOSGELDIN10"`. Conversely, catalog search must match Turkish users typing with or without diacritics (`"yikamali"`, `"TISORT"`, `"sapka"`, `"canta"`).
- **Decision:** Separate the two helpers in `src/lib/format.ts`:
  - `normalizeCouponCode(raw)`: `raw.trim().toUpperCase().replace(/İ/g, "I").replace(/Ş/g, "S")` — maps `"hosgeldin10"`, `"hoşgeldin10"`, and `"HOSGELDİN10"` reliably to `"HOSGELDIN10"`.
  - `foldTurkish(raw)`: lowercases with `.toLocaleLowerCase("tr-TR")`, strips combining dot `\u0307`, and folds `ı→i, ş→s, ğ→g, ü→u, ö→o, ç→c`.
  - Removed cross-category styling words (`"tişört"`, `"hoodie"`) from 3 product descriptions in `src/lib/catalog.ts` (using `"iç katman"` / `"dış katmanların"`) so searching `"TISORT"` returns strictly the 4 t-shirt SKUs and `"kemik hoodie"` returns strictly `kemik-480-oversize-hoodie`.
- **Consequences:** Deterministic coupon matching for both Turkish and English keyboards and clean, high-precision Turkish catalog search, verified by 30 unit tests in `src/lib/__tests__/{pricing,filters}.test.ts`.

---

## ADR-005: Acyclic `catalog.ts` ↔ `lookbook.ts` Boundary, Hydration-Safe Storage & Honest Colorways

- **Status:** Accepted · **Date:** 2026-12-31
- **Context:** PDP galleries need product shots, fabric macros, and any lookbook frame featuring that SKU. Importing lookbook helpers inside `catalog.ts` would create circular module dependencies. Separately, reading `localStorage` during SSR causes React 19 hydration mismatches, and switching colorways to unphotographed colors would misrepresent inventory.
- **Decision:**
  - **Acyclic modules:** `src/lib/catalog.ts` holds product data, `detailImage`, `detailCaption`, and stock helpers with zero dependency on `lookbook.ts`. `src/lib/lookbook.ts` imports `type { Product, ProductGalleryImage }` from `./catalog` and exports `LOOKBOOK_ENTRIES`, `getLookbookForProduct`, and `getProductGallery(product)`.
  - **Hydration-safe storage (`src/lib/storage.ts`):** Versioned keys (`kora_cart_v1`, `kora_wishlist_v1`, `kora_coupon_v1`), `typeof window === "undefined"` guards, `try/catch` JSON/quota protection, `sanitizeCartItems` (merges duplicate `(slug, size)` lines, drops invalid/sold-out SKUs, clamps strictly to variant stock), and `sanitizeWishlist` (deduplicates, validates slugs). UI reads storage strictly after mount (empty server snapshot).
  - **Honest colorway switching:** `siblingSlugs` link via `<Link>` strictly between real photographed SKUs in the same silhouette, updating the studio image, SKU, price, and variant stock truthfully.
- **Consequences:** Clean one-way dependency graph, zero hydration warnings, tamper-resilient `localStorage`, and accurate product photography on every colorway selection.

---

## ADR-006: Visual Asset Provenance & `gemini-nano-banana-3` Quota Mitigation

- **Status:** Accepted (temporary quota fallback; drop-in replacement path documented) · **Date:** 2026-12-31
- **Context:** The initial plan targeted 21 locally generated images via `default_api:generate_image` in `public/images/`. After generating **3 of 4** reference frames (`hero/kora-hero-main.png`, `details/fabric-terry-480gsm.png`, `details/fabric-jersey-280gsm.png`), the 4th call (`fabric_canvas_macro`) failed with:
  ```text
  GenerateContent failed: generic::resource_exhausted: llm call failed within quota check: generic::resource_exhausted: Quota exceeded for model gemini-nano-banana-3: retry after 4h59m11.28336219s
  ```
- **Decision:** Rather than leaving missing assets, writing dummy placeholders, or retrying a ~5-hour exhausted quota:
  - Retain the **3 genuine `generate_image` assets** (JPEG artifacts converted to authentic 8-bit RGB PNG via `Pillow 13.0.0`, `optimize=True`) as KORA's visual benchmark.
  - Curate the remaining **18 assets** from **18 unique free-license Pexels photographs** (`images.pexels.com` CDN, zero `generate_image` calls), rejecting any candidate with third-party logos, prints, hang-tags, wrong garment silhouettes, or neon backgrounds.
  - Downscale/crop from `>= 1000px` wide native crops (zero upscaling) to exact `864x1152` (`3:4`) RGB PNG using `Image.Resampling.LANCZOS`, and apply deterministic `Pillow 13.0.0` highlight-weighted warm-limestone RGB LUT grading calibrated against the 3 generated reference frames (`kora-hero-main.png` bg `[211.1, 202.8, 191.1]`, `fabric-terry-480gsm.png` bg `[191.4, 184.6, 173.1]`, `fabric-jersey-280gsm.png` bg `[211.3, 208.2, 198.5]`).
  - Visually inspect every single final PNG individually via `view_file`. Re-crop/rebuild any framing defect (`tas-460-oversize-hoodie.png`, `kemik-460-crewneck.png`, `look-03-studyo-katmanlari.png`, `antrasit-300-yikamali-tee.png`, `heavy-16oz-canvas-studio-tote.png`).

### Complete 21-Row Asset Provenance Table

All 21 files reside under `public/images/` as authentic 8-bit RGB PNGs (`21` unique SHA-256 hashes verified directly from disk).

| # | `target_path` (under `public/images/`) | Source Type | Source Artifact / CDN URL & Page Hint | License | Raw Dims | Final Dims | Bytes | SHA-256 (16-hex) | Visual Check & Notes |
| ---: | --- | --- | --- | --- | --- | --- | ---: | --- | --- |
| 1 | `hero/kora-hero-main.png` | `generate_image` (`worker_assets_a`) | `kora_hero_main_1798701463007.jpg` (converted via Pillow to PNG) | Generated local asset | JPEG (`16:9`) | `1344x756` RGB PNG | `1259556` | `d73e1d5ced5666e1` | PASS — sunlit limestone gallery, open left ~45% negative space, 2 models right side, zero text/logos. |
| 2 | `details/fabric-terry-480gsm.png` | `generate_image` (`worker_assets_a`) | `fabric_terry_macro_1798701476966.jpg` (converted via Pillow to PNG) | Generated local asset | JPEG (`3:4`) | `864x1152` RGB PNG | `1536456` | `92422d59ac616731` | PASS — bone-stone 480gsm French terry loop-back fold on `#ECE8E1` limestone, flatlock seam, zero tags/text. |
| 3 | `details/fabric-jersey-280gsm.png` | `generate_image` (`worker_assets_a`) | `fabric_jersey_macro_1798701492021.jpg` (converted via Pillow to PNG) | Generated local asset | JPEG (`3:4`) | `864x1152` RGB PNG | `1799003` | `806959bdc50314c5` | PASS — washed charcoal-black 280gsm single-jersey & 1x1 rib collar on `#ECE8E1`, zero tags/logos. |
| 4 | `details/fabric-canvas-16oz.png` | Pexels (`worker_assets_b1`) | `https://images.pexels.com/photos/7533973/pexels-photo-7533973.jpeg?auto=compress&cs=tinysrgb&w=2000`<br>Page: `.../photo/canvas-fabric-in-close-up-photography-7533973/` | Pexels License (Free Stock Photo) | `2000x1333` | `864x1152` RGB PNG | `1298508` | `30be16df4ee6cffe` | PASS — macro raw unbleached cotton canvas weave, natural flecks & selvedge; no text/marks. |
| 5 | `lookbook/look-01-beton-kemik.png` | Pexels (`worker_assets_b1`) | `https://images.pexels.com/photos/6311256/pexels-photo-6311256.jpeg?auto=compress&cs=tinysrgb&w=2000`<br>Page: `.../photo/serious-young-black-male-in-stylish-outfit-standing-in-white-studio-6311256/` | Pexels License (Free Stock Photo) | `2000x1333` | `864x1152` RGB PNG | `329270` | `a21b8e4e925df267` | PASS — bone/cream oversized hoodie & sweatpants on warm limestone studio wall; centered, zero logos. |
| 6 | `lookbook/look-02-yikamali-antrasit.png` | Pexels (`worker_assets_b1`) | `https://images.pexels.com/photos/29037371/pexels-photo-29037371.jpeg?auto=compress&cs=tinysrgb&w=1600`<br>Page: `.../photo/stylish-woman-in-gray-outfit-under-indoor-lighting-29037371/` | Pexels License (Free Stock Photo) | `1600x2000` | `864x1152` RGB PNG | `1363201` | `2a0e2afc98f16f68` | PASS — washed grey/charcoal layered sweatshirt & wide trousers in moody architectural space; zero logos. |
| 7 | `lookbook/look-03-studyo-katmanlari.png` | Pexels (`worker_assets_b1`) | `https://images.pexels.com/photos/3754251/pexels-photo-3754251.jpeg?auto=compress&cs=tinysrgb&w=1600`<br>Page: `.../photo/photo-of-man-wearing-beige-sweater-3754251/` | Pexels License (Free Stock Photo) | `1600x2400` | `864x1152` RGB PNG | `829669` | `c0e3cee641f292de` | PASS (re-cropped `y=160..2293` for sneaker margin) — sand crewneck layered over dark collar, stone wall, zero logos. |
| 8 | `products/kemik-280-boxy-tee.png` | Pexels (`worker_assets_b1`) | `https://images.pexels.com/photos/18257675/pexels-photo-18257675.jpeg?auto=compress&cs=tinysrgb&w=1600`<br>Page: `.../photo/white-t-shirt-hanging-on-a-hanger-18257675/` | Pexels License (Free Stock Photo) | `1600x2355` | `864x1152` RGB PNG | `610380` | `cf3feddacc347141` | PASS (caveat) — boxy off-white tee on rack, limestone wall; **tiny generic unbranded inside neck size label (`XL(180/96A)`)**, zero brand logos. |
| 9 | `products/zeytin-280-boxy-tee.png` | Pexels (`worker_assets_b1`) | `https://images.pexels.com/photos/7048267/pexels-photo-7048267.jpeg?auto=compress&cs=tinysrgb&w=1600`<br>Page: `.../photo/woman-in-green-crew-neck-t-shirt-7048267/` | Pexels License (Free Stock Photo) | `1600x2844` | `864x1152` RGB PNG | `1118139` | `a51eafa16d059832` | PASS — muted sage/olive crewneck cotton tee, warm stone linen backdrop; zero logos/tags. |
| 10 | `products/toprak-290-relaxed-tee.png` | Pexels (`worker_assets_b1`) | `https://images.pexels.com/photos/10204122/pexels-photo-10204122.jpeg?auto=compress&cs=tinysrgb&w=1600`<br>Page: `.../photo/portrait-of-man-10204122/` | Pexels License (Free Stock Photo) | `1600x2000` | `864x1152` RGB PNG | `888913` | `6962f00cfc998906` | PASS (caveat) — earth/clay pocket tee, beige wall, zero logos; source photo frames right at top edge of model's hair. |
| 11 | `products/antrasit-300-yikamali-tee.png` | Pexels (`worker_assets_b1`) | `https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=2400`<br>Page: `.../photo/a-black-shirt-hanging-on-the-wall-8532616/` | Pexels License (Free Stock Photo) | `2400x1600` | `864x1152` RGB PNG | `701393` | `3f785498fa504bb9` | PASS (re-cropped unpadded `x=599..1799`) — washed-charcoal tee on sunlit wall, blank tag, zero logos; left sleeve tip meets left border cleanly. |
| 12 | `products/washed-twill-6-panel-cap.png` | Pexels (`worker_assets_b1`) | `https://images.pexels.com/photos/38655380/pexels-photo-38655380.jpeg?auto=compress&cs=tinysrgb&w=2000`<br>Page: `.../photo/close-up-of-a-textured-baseball-cap-in-monochrome-38655380/` | Pexels License (Free Stock Photo) | `2000x1506` | `864x1152` RGB PNG | `852991` | `8a1bd23a48e5b239` | PASS (caveat) — **macro crop** of curved dark charcoal twill cap brim & tonal stitching; chosen to avoid third-party logos on full-silhouette stock caps. |
| 13 | `products/heavy-16oz-canvas-studio-tote.png` | Pexels (`worker_assets_b1`) | `https://images.pexels.com/photos/6786907/pexels-photo-6786907.jpeg?auto=compress&cs=tinysrgb&w=1600`<br>Page: `.../photo/fashion-man-person-hand-6786907/` | Pexels License (Free Stock Photo) | `1600x2844` | `864x1152` RGB PNG | `664202` | `e276c2b0b9ed289b` | PASS (rebuilt w/ 335px seamless left-only beige sweep extension) — full blank natural ecru heavy canvas tote, zero logos. |
| 14 | `products/tas-460-oversize-hoodie.png` | Pexels (`worker_assets_b2`) | `https://images.pexels.com/photos/7945745/pexels-photo-7945745.jpeg?auto=compress&cs=tinysrgb&w=2000`<br>Page: `.../photo/attractive-young-female-model-touching-hood-of-beige-hoodie-7945745/` | Pexels License (free commercial, no attribution required) | `2000x3000` | `864x1152` RGB PNG | `1435226` | `be829260f9d3bf8c` | PASS (re-cropped `box=(242,740,1757,2760)` removing top bar & bottom briefs) — stone/greige oversized hoodie, matte wall `#7d7269`, zero logos. |
| 15 | `products/kemik-480-oversize-hoodie.png` | Pexels (`worker_assets_b2`) | `https://images.pexels.com/photos/6311503/pexels-photo-6311503.jpeg?auto=compress&cs=tinysrgb&w=2000`<br>Page: `.../photo/unemotional-african-american-man-in-hoodie-in-studio-6311503/` | Pexels License (free commercial, no attribution required) | `2000x3000` | `864x1152` RGB PNG | `453870` | `6d932411256f5190` | PASS — bone/cream pullover hoodie, kangaroo pocket, studio wall `#c9c3bc` (same studio series as `6311495`), zero logos. |
| 16 | `products/haki-480-boxy-hoodie.png` | Pexels (`worker_assets_b2`) | `https://images.pexels.com/photos/19522875/pexels-photo-19522875.jpeg?auto=compress&cs=tinysrgb&w=2000`<br>Page: `.../photo/young-brunette-woman-in-green-hoodie-19522875/` | Pexels License (free commercial, no attribution required) | `2000x3000` | `864x1152` RGB PNG | `685738` | `5c16531b53d8d0bf` | PASS — muted olive/moss hoodie, cool snow bg harmonized to neutral mist `#bcc4be` (`R-B=-1.4`), zero logos. |
| 17 | `products/siyah-520-heavy-hoodie.png` | Pexels (`worker_assets_b2`) | `https://images.pexels.com/photos/6311495/pexels-photo-6311495.jpeg?auto=compress&cs=tinysrgb&w=2000`<br>Page: `.../photo/black-male-in-studio-on-white-background-6311495/` | Pexels License (free commercial, no attribution required) | `2000x1333` | `864x1152` RGB PNG | `273811` | `150fa7094604034a` | PASS — matte black heavy hoodie front view, studio seamless `#d1ccc5` (same series as `6311503`), zero logos. |
| 18 | `products/kemik-460-crewneck.png` | Pexels (`worker_assets_b2`) | `https://images.pexels.com/photos/7036517/pexels-photo-7036517.jpeg?auto=compress&cs=tinysrgb&w=2000`<br>Page: `.../photo/tender-young-woman-in-sweatshirt-7036517/` | Pexels License (free commercial, no attribution required) | `2000x3000` | `864x1152` RGB PNG | `664828` | `71ab664bc0ff605a` | PASS (re-cropped `box=(180,480,1860,2720)`) — ecru/cream oversized crewneck (no hood, ribbed V-insert), wall `#a6a49e`, zero logos. |
| 19 | `products/antrasit-480-crewneck.png` | Pexels (`worker_assets_b2`) | `https://images.pexels.com/photos/28888095/pexels-photo-28888095.jpeg?auto=compress&cs=tinysrgb&w=2000`<br>Page: `.../photo/casual-portrait-of-a-stylish-man-in-black-sweater-28888095/` | Pexels License (free commercial, no attribution required) | `2000x2801` | `864x1152` RGB PNG | `905208` | `f7eda77c86982b68` | PASS — matte charcoal crewneck sweatshirt (no hood), studio backdrop `#cdccc5`, zero logos. |
| 20 | `products/tas-480-zip-hoodie.png` | Pexels (`worker_assets_b2`) | `https://images.pexels.com/photos/5825332/pexels-photo-5825332.jpeg?auto=compress&cs=tinysrgb&w=2000`<br>Page: `.../photo/a-man-in-gray-zip-up-hoodie-jacket-looking-sideways-5825332/` | Pexels License (free commercial, no attribution required) | `2000x3000` | `864x1152` RGB PNG | `1417203` | `d0d37e400fe9ff61` | PASS (caveat) — **heather stone-grey** zip-up hoodie (rather than warm tan), metal front zipper, plaster wall `#ada7a2`, zero logos. |
| 21 | `products/siyah-500-zip-hoodie.png` | Pexels (`worker_assets_b2`) | `https://images.pexels.com/photos/8499040/pexels-photo-8499040.jpeg?auto=compress&cs=tinysrgb&w=2000`<br>Page: `.../photo/a-man-wearing-a-black-jacket-8499040/` | Pexels License (free commercial, no attribution required) | `2000x1333` | `864x1152` RGB PNG | `680515` | `b69bd9f5289ce146` | PASS (caveat) — matte black **hooded zip pullover** (visible center zipper teeth + kangaroo pocket, not open full-zip cardigan), seamless `#e1ded8`, zero logos. |

*(Base URL prefix for abbreviated `Page:` hints above is `https://www.pexels.com`.)*

### Known Visual Caveats & License Note
1. **Natural backdrop brightness variance:** Across real stock photography, backgrounds span `#7d7269` (`tas-460-oversize-hoodie.png`) through `#e1ded8` (`siyah-500-zip-hoodie.png`) rather than matching one travertine wall pixel-for-pixel. (`6311503` and `6311495` are two distinct photographs from the same seamless studio shoot.)
2. **Silhouette / framing nuances:**
   - `washed-twill-6-panel-cap.png` — macro brim/stitching detail rather than full-silhouette cap view.
   - `kemik-280-boxy-tee.png` — tiny generic unbranded inside neck size label (`XL(180/96A)`).
   - `siyah-500-zip-hoodie.png` — hooded zip pullover rather than open full-zip cardigan.
   - `tas-480-zip-hoodie.png` — heather stone-grey fleece rather than warm tan.
   - `toprak-290-relaxed-tee.png` — cropped right at top of model's hair; `antrasit-300-yikamali-tee.png` — left sleeve tip touches left crop edge cleanly.
   - `heavy-16oz-canvas-studio-tote.png` — includes 335px seamless left-side paper sweep extension (verified seam-free visually).
3. **HTML license page check:** Automated `curl` to `www.pexels.com` photo pages returned HTTP `403` in this environment. License labels (`Pexels License`) come from `google_search` metadata for each Pexels URL; spot-check those 18 pages in a regular browser prior to any commercial launch.
4. **Drop-in replacement path:** Once `gemini-nano-banana-3` quota resets (or if replaced by original studio photography), overwrite the exact file at `public/images/<folder>/<filename>.png` (`1344x756` for hero, `864x1152` RGB PNG for `3:4` assets — priority candidates: `washed-twill-6-panel-cap.png`, `details/fabric-canvas-16oz.png`, `tas-460-oversize-hoodie.png`, `siyah-500-zip-hoodie.png`). Zero code changes are required; update the matching SHA-256 and provenance row above after replacement.

---

## ADR-007: Canonical `NEXT_PUBLIC_SITE_URL` & Zero Fabricated Claims

- **Status:** Accepted · **Date:** 2026-12-31
- **Context:** `sitemap.ts`, `robots.ts`, `metadataBase`, and `Product` JSON-LD require absolute canonical URLs without hardcoding a fake live merchant domain, and storefront integrity rules forbid invented reviews, ratings, logos, partner claims, or delivery guarantees.
- **Decision:** Centralize `SITE_URL` in `src/lib/site.ts`:
  ```ts
  export const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "https://kora-store.vercel.app";
  ```
  Override `NEXT_PUBLIC_SITE_URL` in Vercel environment variables upon production domain assignment. Emit `Product` JSON-LD using solely verified catalog facts (`name`, `description`, `sku`, `image`, `brand`, `offers` with real stock-derived `availability`) — zero `aggregateRating`, `review`, customer counts, trust seals, or partner logo walls.
- **Consequences:** Portable deployment across preview and production domains with honest SEO metadata and clean Schema.org markup.
