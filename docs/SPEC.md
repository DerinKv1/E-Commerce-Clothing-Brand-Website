# KORA — Storefront Specification (`SPEC.md`)

## 1. Product Scope & Track

- **Track:** Standard Track — complete client-hydrated editorial streetwear storefront with URL-synced catalog filtering, realistic variant inventory, persistent cart/wishlist, shoppable lookbook, and a 3-step demo checkout.
- **Language & Currency:** Turkish (`lang="tr"`), TRY integer prices (`₺`, `tr-TR` locale formatting via `formatTRY` in `src/lib/format.ts`).
- **Backend & Persistence:** **No external backend.** Cart, wishlist, and applied coupon persist in `localStorage` under versioned keys (`kora_cart_v1`, `kora_wishlist_v1`, `kora_coupon_v1` in `src/lib/storage.ts`), hydrated strictly post-mount to eliminate SSR mismatches.
- **Demo Boundaries:** Checkout (`/odeme`) and footer newsletter are strictly simulated client-side — zero payment transmission, zero real order fulfillment, zero server email storage. `/odeme` displays a prominent Demo Mode banner and a one-click *"Demo Bilgileriyle Doldur"* helper. No fabricated reviews, star ratings, partner logos, certifications, or business stats appear anywhere.

---

## 2. Catalog Overview & Taxonomies

### 5 Categories (`CATEGORIES` in `src/lib/catalog.ts`)

| Slug | Label | Short Label | SKUs | GSM / Weight Band | Price Band | Home 4-Category Showcase |
| --- | --- | --- | ---: | --- | --- | --- |
| `t-shirt` | Ağır Gramajlı Tişört | Tişört | 4 | `280–300 GSM` | `₺1.190–₺1.490` | Yes |
| `hoodie` | Oversize Hoodie | Hoodie | 4 | `460–520 GSM` | `₺2.690–₺3.290` | Yes |
| `sweatshirt` | Crewneck Sweatshirt | Sweatshirt | 2 | `460–480 GSM` | `₺2.390–₺2.590` | Yes |
| `zip-hoodie` | Zip-Up Hoodie | Zip Hoodie | 2 | `480–500 GSM` | `₺2.990–₺3.190` | Yes |
| `aksesuar` | Aksesuar | Aksesuar | 2 | `10–16 oz` (`285–540` `gsmValue`) | `₺790–₺990` | Via featured capsule, nav & `/magaza` |

- **Featured Capsule (`FEATURED_PRODUCTS`):** **8 SKUs** (`2 t-shirt`, `2 hoodie`, `1 sweatshirt`, `1 zip-hoodie`, `2 aksesuar`) ordered by `featuredOrder` `1–8` so every category is represented on `/`.
- **Fit tokens (`ALL_FITS`):** `Boxy` (5 SKUs), `Oversize` (5 SKUs), `Relaxed` (2 SKUs), `Tek Beden` (2 SKUs).
- **Color tokens (`COLOR_META`):** `kemik`, `tas`, `toprak`, `haki`, `antrasit`, `siyah`.
- **Low-stock threshold:** `LOW_STOCK_THRESHOLD = 2` (`1–2` units show low-stock warning; `0` disables size as sold out).

---

## 3. Complete 14-SKU Catalog Matrix (`src/lib/catalog.ts`)

Each SKU maps 1-to-1 to `public/images/products/<slug>.png` (`864x1152` RGB PNG).

| # | Slug | SKU | Turkish Name | Category | GSM / Spec (`gsmValue`) | Price | Fit | Color | Stock by Size | Feat (Ord / Rel) | Sibling Links | Detail Macro (`details/`) |
| ---: | --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- | --- |
| 1 | `kemik-280-boxy-tee` | `KORA-TS-280-KMK` | Kemik 280 Boxy Tişört | `t-shirt` | `280 GSM` (`280`) | `₺1.190` | `Boxy` | `kemik` | XS:4 S:6 M:8 L:5 XL:2 | Yes (`1` / `10`) | `zeytin-280-boxy-tee`, `toprak-290-relaxed-tee`, `antrasit-300-yikamali-tee` | `fabric-jersey-280gsm.png` |
| 2 | `zeytin-280-boxy-tee` | `KORA-TS-280-ZYT` | Zeytin 280 Boxy Tişört | `t-shirt` | `280 GSM` (`280`) | `₺1.290` | `Boxy` | `haki` | XS:2 S:5 M:6 L:4 **XL:0** | No (`9` / `11`) | `kemik-280-boxy-tee`, `toprak-290-relaxed-tee`, `antrasit-300-yikamali-tee` | `fabric-jersey-280gsm.png` |
| 3 | `toprak-290-relaxed-tee` | `KORA-TS-290-TPR` | Toprak 290 Rahat Kesim Tişört | `t-shirt` | `290 GSM` (`290`) | `₺1.390` | `Relaxed` | `toprak` | **XS:0** S:4 M:7 L:3 XL:2 | No (`10` / `12`) | `kemik-280-boxy-tee`, `zeytin-280-boxy-tee`, `antrasit-300-yikamali-tee` | `fabric-jersey-280gsm.png` |
| 4 | `antrasit-300-yikamali-tee` | `KORA-TS-300-ANT` | Antrasit 300 Yıkamalı Tişört | `t-shirt` | `300 GSM` (`300`) | `₺1.490` | `Oversize` | `antrasit` | XS:3 S:4 M:5 L:6 XL:2 | Yes (`4` / `14`) | `kemik-280-boxy-tee`, `zeytin-280-boxy-tee`, `toprak-290-relaxed-tee` | `fabric-jersey-280gsm.png` |
| 5 | `tas-460-oversize-hoodie` | `KORA-HD-460-TAS` | Sıcak Taş 460 Oversize Hoodie | `hoodie` | `460 GSM` (`460`) | `₺2.690` | `Oversize` | `tas` | XS:2 S:4 M:6 L:5 XL:1 | No (`11` / `6`) | `kemik-480-oversize-hoodie`, `haki-480-boxy-hoodie`, `siyah-520-heavy-hoodie` | `fabric-terry-480gsm.png` |
| 6 | `kemik-480-oversize-hoodie` | `KORA-HD-480-KMK` | Kemik 480 Ağır Hoodie | `hoodie` | `480 GSM` (`480`) | `₺2.890` | `Oversize` | `kemik` | XS:3 S:5 M:7 L:4 XL:2 | Yes (`2` / `9`) | `tas-460-oversize-hoodie`, `haki-480-boxy-hoodie`, `siyah-520-heavy-hoodie` | `fabric-terry-480gsm.png` |
| 7 | `haki-480-boxy-hoodie` | `KORA-HD-480-HAK` | Haki 480 Boxy Hoodie | `hoodie` | `480 GSM` (`480`) | `₺2.990` | `Boxy` | `haki` | XS:1 S:3 M:5 **L:0** XL:2 | No (`12` / `7`) | `tas-460-oversize-hoodie`, `kemik-480-oversize-hoodie`, `siyah-520-heavy-hoodie` | `fabric-terry-480gsm.png` |
| 8 | `siyah-520-heavy-hoodie` | `KORA-HD-520-SYH` | Yıkamalı Siyah 520 Hoodie | `hoodie` | `520 GSM` (`520`) | `₺3.290` | `Oversize` | `siyah` | **XS:0** S:2 M:5 L:4 XL:2 | Yes (`3` / `13`) | `tas-460-oversize-hoodie`, `kemik-480-oversize-hoodie`, `haki-480-boxy-hoodie` | `fabric-terry-480gsm.png` |
| 9 | `kemik-460-crewneck` | `KORA-SW-460-KMK` | Kemik 460 Boxy Crewneck | `sweatshirt` | `460 GSM` (`460`) | `₺2.390` | `Boxy` | `kemik` | XS:3 S:5 M:6 L:4 XL:1 | Yes (`5` / `5`) | `antrasit-480-crewneck` | `fabric-terry-480gsm.png` |
| 10 | `antrasit-480-crewneck` | `KORA-SW-480-ANT` | Antrasit 480 Crewneck | `sweatshirt` | `480 GSM` (`480`) | `₺2.590` | `Relaxed` | `antrasit` | XS:2 S:4 M:5 L:3 **XL:0** | No (`13` / `4`) | `kemik-460-crewneck` | `fabric-terry-480gsm.png` |
| 11 | `tas-480-zip-hoodie` | `KORA-ZH-480-TAS` | Sıcak Taş 480 Fermuarlı Hoodie | `zip-hoodie` | `480 GSM` (`480`) | `₺2.990` | `Oversize` | `tas` | XS:2 S:4 M:4 L:3 XL:1 | No (`14` / `8`) | `siyah-500-zip-hoodie` | `fabric-terry-480gsm.png` |
| 12 | `siyah-500-zip-hoodie` | `KORA-ZH-500-SYH` | Yıkamalı Siyah 500 Zip Hoodie | `zip-hoodie` | `500 GSM` (`500`) | `₺3.190` | `Boxy` | `siyah` | XS:1 S:3 M:6 L:4 XL:2 | Yes (`6` / `3`) | `tas-480-zip-hoodie` | `fabric-terry-480gsm.png` |
| 13 | `washed-twill-6-panel-cap` | `KORA-AK-285-ANT` | Washed Twill 6-Panel Cap | `aksesuar` | `10 oz Twill` (`285`) | `₺790` | `Tek Beden` | `antrasit` | Tek Beden:8 | Yes (`7` / `2`) | *(none)* | `fabric-canvas-16oz.png`¹ |
| 14 | `heavy-16oz-canvas-studio-tote` | `KORA-AK-540-KMK` | Heavy 16oz Canvas Studio Tote | `aksesuar` | `16 oz Kanvas` (`540`) | `₺990` | `Tek Beden` | `kemik` | Tek Beden:6 | Yes (`8` / `1`) | *(none)* | `fabric-canvas-16oz.png` |

**Inventory verification:**
- **5 out-of-stock (`0`) variants:** `zeytin-280-boxy-tee` (`XL`), `toprak-290-relaxed-tee` (`XS`), `haki-480-boxy-hoodie` (`L`), `siyah-520-heavy-hoodie` (`XS`), `antrasit-480-crewneck` (`XL`).
- **Low-stock (`1–2`):** present across all 12 apparel SKUs; featured SKUs retain `>= 4` units on `M`, `L`, and `Tek Beden` for frictionless testing.
- ¹ `washed-twill-6-panel-cap` pairs with `fabric-canvas-16oz.png` using the explicit honest caption *"Ağır dokuma pamuklu yüzey dokusu (temsili makro doku)"*.

---

## 4. Lookbook & Media Mapping (`src/lib/lookbook.ts`)

| Look ID | Title | Subtitle | Asset (`public/images/lookbook/`) | Mapped Product Slugs |
| --- | --- | --- | --- | --- |
| `look-01` | Beton & Kemik | Monokrom açık ton katmanlar | `look-01-beton-kemik.png` | `kemik-280-boxy-tee`, `kemik-480-oversize-hoodie`, `heavy-16oz-canvas-studio-tote` |
| `look-02` | Yıkamalı Antrasit | Koyu nötr yüzeyler, yumuşak yıkama | `look-02-yikamali-antrasit.png` | `antrasit-300-yikamali-tee`, `antrasit-480-crewneck`, `washed-twill-6-panel-cap` |
| `look-03` | Stüdyo Katmanları | Toprak ve sıcak taş geçişi | `look-03-studyo-katmanlari.png` | `toprak-290-relaxed-tee`, `tas-480-zip-hoodie`, `heavy-16oz-canvas-studio-tote` |

- **Remaining 4 local images (total = 21 PNGs, zero orphans):** `hero/kora-hero-main.png` (`1344x756`), `details/fabric-terry-480gsm.png`, `details/fabric-jersey-280gsm.png`, `details/fabric-canvas-16oz.png` (`864x1152`).
- **PDP gallery (`getProductGallery(product)`):** Returns `[product, detail, ...matchingLookbookSlides]`. Primary slide uses `priority` + `fetchPriority="high"`; hidden secondary slides use `fetchPriority="low"` + `loading="lazy"`.
- **Related items (`getRelatedProducts(product, 4)`):** Picks same-category siblings first (excluding self), then complements with cross-category outfit pairings (`RELATED_CATEGORY_PRIORITY`) until exact length `4` with zero duplicates.
- **Lookbook bulk action:** *"Tüm Kombini Sepete Ekle"* adds each selected size while strictly clamping to variant stock; already-maxed items are skipped and reported honestly in the toast.

---

## 5. Pricing, Shipping & Coupon Rules (`src/lib/pricing.ts`)

| Constant / Code | Rule | Exact Behavior |
| --- | --- | --- |
| `FREE_SHIPPING_THRESHOLD` | `2500` (`₺2.500`) | Evaluated strictly on **`discountedSubtotal = Math.max(0, subtotal - discountAmount)`** |
| `STANDARD_SHIPPING_FEE` | `149` (`₺149`) | `₺0` when cart empty, `discountedSubtotal >= 2500`, OR coupon `KARGO0` |
| `EXPRESS_SHIPPING_FEE` | `249` (`₺249`) | Always `₺249` when cart non-empty (free-shipping threshold and `KARGO0` never waive Express) |
| `HOSGELDIN10` | `10%` off `subtotal` | `Math.round(subtotal * 0.10)`, no minimum subtotal (non-empty cart) |
| `KORA15` | `15%` off `subtotal` | `Math.round(subtotal * 0.15)`, minimum `subtotal >= 3000` (`KORA15_MIN_SUBTOTAL`); dynamically suspended if cart drops below `₺3.000` |
| `KARGO0` | Free Standard shipping | `discountAmount = 0`; `waivesStandardShipping = true`; returns `status: "express_incompatible"` if Express is selected |

- **Single coupon policy:** Only 1 coupon active at a time; entering a new valid code replaces the previous code.
- **Normalization (`src/lib/format.ts`):** `normalizeCouponCode` trims, applies ASCII `.toUpperCase()`, and replaces `İ→I`, `Ş→S` (avoiding Turkish `.toLocaleUpperCase("tr-TR")` turning `"hosgeldin10"` into `"HOSGELDİN10"`). Search uses `foldTurkish` (lowercases with `tr-TR`, strips `\u0307`, folds `ı→i, ş→s, ğ→g, ü→u, ö→o, ç→c`).
- **Evaluation order (`evaluateCoupon`):** Empty input → Invalid code (even on empty cart) → Empty cart (valid codes) → `HOSGELDIN10` / `KORA15` / `KARGO0`.
- **Exact Turkish UI messages:**
  - Empty input: `"Lütfen bir kupon kodu girin."`
  - Unknown code: `"Geçersiz kupon kodu. Lütfen kontrol edip tekrar deneyin."`
  - Empty cart: `"Kupon uygulamak için sepetinize ürün ekleyin."`
  - `KORA15` below `₺3.000`: `"KORA15 kodu en az ₺3.000 sepet tutarında geçerlidir."`
  - `KARGO0` with Express: `"KARGO0 kodu yalnızca Standart kargoda geçerlidir."`
  - Free-shipping progress: `` `Ücretsiz standart kargoya ${formatTRY(freeShippingRemaining)} kaldı.` ``
  - Free-shipping met: `"Ücretsiz standart kargo kazandınız."`
  - Coupon applied: `` `${code} kuponu uygulandı.` ``

---

## 6. Route Architecture & SEO

| Route | Rendering / Params | Functional & SEO Requirements |
| --- | --- | --- |
| `/` | Static | Static announcement bar (no marquee), sticky header (`⌘K`/`Ctrl+K` search, wishlist/cart badges, mobile drawer), LCP hero (`priority`, `fetchPriority="high"`, single `<h1>`), 4-category showcase, 8-product featured capsule (Quick-Add size bar + Wishlist toggle), GSM craftsmanship band (3 macro images, zero fake logos/stats), 3-look Lookbook strip, footer with demo newsletter. Title: `KORA — Ağır Gramajlı Günlük Formlar`. |
| `/magaza` | Server page + `<Suspense><CatalogClient /></Suspense>` | URL-synced params (`src/lib/filters.ts`): `kategori` (`t-shirt`, `hoodie`, `sweatshirt`, `zip-hoodie`, `aksesuar`), `beden` (`XS`, `S`, `M`, `L`, `XL`, `Tek Beden`), `renk` (`kemik`, `tas`, `toprak`, `haki`, `antrasit`, `siyah`), `fit` (`Boxy`, `Oversize`, `Relaxed`, `Tek Beden`), `siralama` (`one-cikan`, `fiyat-artan`, `fiyat-azalan`, `gsm-azalan`, `yeni`), `q` (Turkish-folded search). Unknown enums safely ignored. Desktop filters + mobile `<dialog>` filter drawer + active chips + Clear All + empty state. Canonical `/magaza`. |
| `/urun/[slug]` | SSG (`generateStaticParams`, 14 slugs), `await params` | Multi-image gallery, honest `<Link>` colorway switcher, stock-aware size selector, Add to Cart + Wishlist toggle, native `<dialog>` Size Guide modal, 4 non-exclusive `<details>` accordions (*Kumaş & Gramaj*, *Beden & Kalıp*, *Bakım Talimatları*, *Kargo & İade*), 4 related items. Dynamic `generateMetadata` + `Product` JSON-LD (`name`, `description`, `sku`, `image`, `brand: "KORA"`, `offers` with `priceCurrency: "TRY"` and real stock-derived `availability`) — **no `aggregateRating` or `review`**. Unknown slug calls `notFound()`. |
| `/lookbook` | Static | 3 editorial looks, per-item size selectors, single item add, and one-click *"Tüm Kombini Sepete Ekle"* respecting stock limits + toast feedback. |
| `/favoriler` | Client-hydrated | Persistent `localStorage` wishlist with Quick-Add size selector, remove action, empty state linking to `/magaza`. `robots: { index: false, follow: true }`. |
| `/odeme` | Client-hydrated 3-step wizard | Prominent Demo Mode banner + *"Demo Bilgileriyle Doldur"* button. **Step 1:** İletişim & Teslimat (`name`, `email`, `tel`, `street-address`, `address-level2`, optional `postal-code`). **Step 2:** Kargo (`Standart ₺149` / ücretsiz `>= ₺2.500` veya `KARGO0`; `Ekspres ₺249`). **Step 3:** Demo Kart (`cc-number`, `cc-name`, `cc-exp`, `cc-csc`) → client-generated order receipt `KORA-XXXX` (post-submit only, never during SSR) + cart reset. Sticky order summary with coupon input. Empty cart shows Turkish CTA to `/magaza` (keeping confirmation receipt visible right after submit). `robots: { index: false, follow: false }`. |
| `src/app/sitemap.ts` | Metadata route | Canonical indexable URLs only: `/`, `/magaza`, `/lookbook`, and 14 `/urun/[slug]` routes via `SITE_URL` (`src/lib/site.ts`). Excludes `/favoriler`, `/odeme`, and query-param variants. |
| `src/app/robots.ts` | Metadata route | `allow: "/"`, `disallow: "/odeme"`, sitemap `${SITE_URL}/sitemap.xml`. |
| `src/app/not-found.tsx` | Error route | Editorial Turkish 404 with single `<h1>` and links to `/` and `/magaza`. |

### Global Overlays & Notifications
- `CartDrawer` (live `₺2.500` free-shipping progress bar, stock-bounded qty controls, coupon input)
- `SearchModal` (`⌘K` / `Ctrl+K` shortcut, closes any other open modal cleanly first)
- `SizeGuideModal` (triggered from PDP)
- `MobileMenuDrawer`
- `CatalogFilterDrawer` (`/magaza` mobile)
- Pre-mounted `aria-live="polite"` toast region with explicit Close button, paused auto-dismiss on focus/hover, suppressed visually behind open modal `<dialog>`.

---

## 7. Modern Web Guidance & Accessibility Acceptance Criteria

- [ ] Every modal uses native `<dialog>` + `showModal()`, `closedby="any"` + Safari `pointerdown`/`pointerup` outside-rect fallback, `overscroll-behavior: contain` on `dialog:modal` and `dialog::backdrop` (`overflow: hidden`), `display` scoped to `dialog[open]`, `@starting-style` + `overlay` + separate `transition-behavior: allow-discrete` + `canTransitionDisplay()` / `[data-closing]` fallback.
- [ ] Zero `role="dialog"`, zero `aria-modal`, zero custom JS focus traps, zero `body { overflow: hidden }` scroll locks.
- [ ] Single `autocomplete="name"` with Unicode pattern (`[\p{L}\.\- ']+`), `type="email"`, `type="tel"` (hint above input), `<textarea autocomplete="street-address">`, `autocomplete="address-level2"`, optional `postal-code`.
- [ ] Demo card inputs: `cc-number` (`type="text"`, `inputmode="numeric"`, allows spaces/paste, never `type="number"`), `cc-name`, `cc-exp` (hint `"Format: AA/YY (ör. 08/28)"` above input linked via `aria-describedby`), `cc-csc` (`type="text"`, `inputmode="numeric"`, **unmasked** — never `type="password"`).
- [ ] `useAccessibleFormErrors` sets `aria-invalid="false"` initially, stores error IDs only in `data-error` (merged into `aria-describedby` solely while `:user-invalid` matches without clobbering hint IDs), announces blur/change errors after 500ms via single polite live region, never disables submit to block validation, and moves focus to first invalid field (or next step heading `tabindex="-1"` on valid progression).
- [ ] Search forms wrapped in `<search>` landmark.
- [ ] LCP image (`hero/kora-hero-main.png` on `/`, slide 0 on `/urun/[slug]`) uses `priority` + `fetchPriority="high"` (never with `loading="lazy"`); hidden secondary PDP gallery slides use `fetchPriority="low"` + `loading="lazy"`; below-the-fold images use `loading="lazy"` alone.
- [ ] PDP accordions use adjacent non-exclusive `<details>` with plain text in `<summary>` (no headings inside `<summary>`).
- [ ] Skip link `<a href="#main-content">`, single `<main id="main-content">`, distinct `<nav aria-label>`, single `<h1>` per route, `aria-pressed` on Wishlist buttons, `aria-current="page"` / `aria-current="step"`, no `<button>` nested inside `<a>`, `>= 24x24px` target sizes (`48px` controls).
- [ ] `<MotionConfig reducedMotion="user">`, static announcement bar (no marquee), no `#6E6A63` small text on `#ECE8E1`, `#8C867C` interactive borders.
- [ ] `useSearchParams()` wrapped in `<Suspense>` on `/magaza`; no `router.replace()` inside `useEffect` depending on `searchParams`/`router`.
- [ ] `localStorage` hydrated strictly post-mount; `KORA-XXXX` generated only on submit.

---

## 8. Verification Gates Checklist

*(Executed after UI/App assembly completes — M6 verification milestone.)*

- [ ] `npm run lint` exits `0` (0 errors, 0 warnings)
- [ ] `npm run typecheck` exits `0`
- [ ] `npm test` exits `0` (Vitest unit tests `pricing.test.ts`, `filters.test.ts` + component test `CartDrawer.test.tsx`, 100% pass)
- [ ] `npm run build` exits `0` (14 `/urun/[slug]` static params generated, zero Suspense bailout errors)
- [ ] `git diff 4b151b4 --stat` is completely empty (all 357 studio v1.4.3 starter files untouched)
- [ ] Live `npm run start` browser QA on Desktop (`1440x900`) and Mobile (`390x844`):
  - All 6 routes + 404 render cleanly with 0 console errors
  - All 21 PNG assets load with `naturalWidth > 0`
  - Visual check of `₺` glyph in `IBM Plex Mono`, `Space Grotesk`, `Plus Jakarta Sans`
  - Modal light-dismiss, `Esc` close, `⌘K`/`Ctrl+K` shortcut, checkout `:user-invalid` + `aria-invalid` flow, and `Product` JSON-LD verified
  - Desktop & mobile screenshots captured for `walkthrough.md`
