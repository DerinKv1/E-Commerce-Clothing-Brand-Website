# KORA Landing Page (`/`) Design Spec

**Date:** 2027-01-01
**Route:** `/` (plus route-aware behavior in `AnnouncementBar` and `Header`)
**Approach:** Chaptered Editorial Story (Approach A)
**Status:** Draft — awaiting user approval

---

## 1. Goal & Principles

Transform `/` from a storefront grid homepage into a **brand-manifesto-first editorial landing page** that introduces the KORA world, proves heavyweight fabric craftsmanship interactively, showcases atmospheric editorial looks, and funnels visitors naturally into the model-free catalog (`/magaza`) and product detail pages (`/urun/[slug]`).

### Locked Design Decisions
1. **Primary Goal:** Capsule story and brand manifesto first; conversion flows to `/magaza`, `/lookbook`, `/urun/[slug]`, and newsletter signup.
2. **Header & Announcement Bar on `/`:**
   - `AnnouncementBar` is hidden on `/` (remains visible on `/magaza`, `/urun/[slug]`, `/lookbook`, `/favoriler`, `/odeme`).
   - `Header` uses a transparent overlay (`fixed top-0 inset-x-0`) over the full-bleed hero on `/` and transitions smoothly to solid opaque limestone (`bg-canvas/95 backdrop-blur-sm border-b border-hairline`) once scrolled past ~48px. All other routes keep the existing sticky opaque header.
3. **Imagery Policy:**
   - Editorial models remain in the Hero (`kora-hero-main.png`) and Lookbook (`look-01`–`look-03`) for atmosphere.
   - Product cards on `/` (the 4 flagship pieces) and `/magaza` remain **100% model-free** studio product photography.
4. **Product Presence on `/`:**
   - Remove the 4-category grid and 8-product quick-add grid from `/`.
   - Include a curated **4 Flagship Pieces** editorial showcase with **no quick-add buttons** — clean studio photography, product title, GSM weight, price (`tabular-nums`), and direct link to `/urun/[slug]`.
5. **Interactive Centerpiece:**
   - Interactive **GSM Fabric Lab** powered by `FocusLens` allowing visitors to switch between:
     - `280–300 GSM` Penye Süprem (`public/images/details/fabric-jersey-280gsm.png`)
     - `460–520 GSM` Üç İplik Şardonsuz French Terry (`public/images/details/fabric-terry-480gsm.png`)
     - `16 oz Kanvas` Ham Pamuklu Ağır Dokuma (`public/images/details/fabric-canvas-16oz.png`)
6. **Motion Choreography:**
   - Desktop (`>= 1024px`, `prefers-reduced-motion: no-preference`): `Lenis` + `GSAP ScrollTrigger` with `gsap.matchMedia()` enabling pinned split narrative in the Manifesto chapter and scroll-driven horizontal/stepped progression in the Lookbook chapter.
   - Mobile (`< 1024px`) and `prefers-reduced-motion: reduce`: calm vertical document flow with zero scroll pinning, zero horizontal overflow, and full content visibility.
7. **Closing Conversion Band:**
   - Dark-ink (`bg-ink text-elevated`) final manifesto band with dual CTAs (`Mağazayı Keşfet` → `/magaza`, `Lookbook` → `/lookbook`) and a compact inline demo newsletter signup form.

### Non-Goals
- Do not modify `/magaza`, `/urun/[slug]`, `/lookbook`, `/favoriler`, or `/odeme` layouts or business logic.
- Do not reintroduce human models into `public/images/products/`.
- Do not fabricate customer reviews, press logos, drop timers, or unverified metrics.
- Do not add heavy WebGL/Three.js scenes; GPU texture inspection is already handled by `FocusLens`.

---

## 2. Page Architecture (Top to Bottom)

### Chapter 0 — Full-Bleed Atmospheric Hero
- **Media:** `/images/hero/kora-hero-main.png` (`priority`, `fetchPriority="high"`, `sizes="100vw"`, `HeroParallaxMedia`).
- **Height:** `min-h-[100svh]` on desktop (clamped sensibly around `max-h-[960px]`) and `min-h-[85svh]` on mobile so the transparent header frames the opening cleanly.
- **Scrim:** Strong warm-limestone gradient on left (desktop) and bottom (mobile) so dark ink copy maintains WCAG AA/AAA contrast without covering the editorial subjects.
- **Content:**
  - Eyebrow: `İstanbul · Ağır Gramajlı Günlük Giyim`
  - `<h1>` via `HeroHeadline` (`BlurText`, preserving `aria-label`): `Ağır gramajlı günlük formlar.`
  - Concise manifesto subtitle describing the 3 core materials (280–300 GSM, 460–520 GSM, 16 oz).
  - Primary CTA with `Magnet`: `Mağazayı Keşfet` (`/magaza`) + secondary ghost button `Kumaşları İncele` (`#kumas-laboratuvari`).
  - Subtle bottom **scroll indicator** (`Aşağı Kaydır` + thin animated vertical hairline, hidden on `reduced-motion`).

### Chapter 1 — Manifesto (Pinned Split on Desktop)
- **Layout:** 12-column editorial grid (`lg:grid-cols-12`) on `bg-canvas` with hairline top/bottom dividers.
- **Left column (`lg:col-span-5`):** Pinned on desktop (`ScrollTrigger` via `gsap.matchMedia()` or sticky CSS fallback paired with GSAP progress indicator) displaying section index `01 / MANİFESTO`, heading `Az parça. Daha yüksek gramaj.`, and short brand statement.
- **Right column (`lg:col-span-7`):** 3 stacked editorial pillars that reveal progressively as the user scrolls:
  1. **Form** — Dropped shoulders, balanced boxy silhouettes, collars that hold structure after repeated washes.
  2. **Doku** — Dense ring-spun jersey, unbrushed 3-thread French Terry, and 16 oz duck canvas chosen for dry matte handfeel.
  3. **Ömür** — 14 timeless core SKUs designed to layer across seasons rather than chase weekly micro-trends.

### Chapter 2 — GSM Fabric Lab (`#kumas-laboratuvari`, `FocusLens` Centerpiece)
- **Client Component:** `src/components/home/FabricLabSection.tsx`.
- **Layout:** Surface-tinted band (`bg-surface border-y border-hairline`).
- **Accessibility:** WAI-ARIA `tablist` / `tab` / `tabpanel` with keyboard arrow navigation (`ArrowLeft` / `ArrowRight` / `Home` / `End`), clear active state, and `aria-selected`.
- **Interactive Media:** Renders `FocusLens` (`width="100%"`, `dispersion={0}`) on the selected macro fabric photo with a clean button toggle (`Merceği Aç` / `Merceği Kapat`) for touch/keyboard users and a hover/pointer loupe on desktop.
- **Technical Specs Panel:** Displays exact GSM / oz weight (`tabular-nums`), weave structure, primary category usage, and a quiet link to the matching filtered catalog (`/magaza?kategori=t-shirt`, `hoodie`, `aksesuar`).
- **Note:** Because `FocusLens` handles pointer events directly, this section is **never pinned** by `ScrollTrigger` so zooming remains completely responsive and jitter-free.

### Chapter 3 — Atmospheric Lookbook Strip (Pinned Progression on Desktop)
- **Client Component:** `src/components/home/LookbookStoryStrip.tsx`.
- **Media:** Existing `LOOKBOOK_ENTRIES` (`look-01-beton-kemik.png`, `look-02-yikamali-antrasit.png`, `look-03-studyo-katmanlari.png`).
- **Desktop (`>= 1024px`):** `ScrollTrigger` pins the section container briefly and smoothly translates the 3 editorial look frames horizontally (or progresses active focus across the 3 looks with a synchronized `01 / 02 / 03` hairline progress indicator).
- **Mobile (`< 1024px`) & Reduced Motion:** Clean vertical stack of the 3 editorial look cards with zero horizontal page overflow.
- **Each Card Links To:** `/lookbook#look-XX` with subtle index number and look title.

### Chapter 4 — 4 Flagship Pieces (Model-Free Editorial Showcase)
- **Data:** 4 hand-picked SKUs from `PRODUCTS`:
  1. `kemik-480-oversize-hoodie`
  2. `siyah-520-heavy-hoodie`
  3. `antrasit-300-yikamali-tee`
  4. `siyah-500-zip-hoodie`
- **Visual Style:** Pure editorial cards (no quick-add, no wishlist clutter, no color swatch bars) displaying the model-free studio product image (`aspect-[4/5]`, `bg-photo-bg`, subtle scale on hover), hairline border, GSM eyebrow, product name, price (`formatPrice`, `tabular-nums`), and direct link to `/urun/[slug]`.
- **Header Row:** Title `İmza Parçalar` + quiet link `Tüm Koleksiyon (14)` → `/magaza`.

### Chapter 5 — Final Dark Manifesto CTA & Inline Demo Newsletter
- **Surface:** `bg-ink text-elevated`.
- **Content:**
  - Eyebrow: `Kapsül 01 · İstanbul`
  - Large display headline: `Gardıropta gürültü yok. Sadece kalıcı formlar.`
  - 3 factual specs in `tabular-nums`: `14 Parça`, `460–520 GSM`, `280–300 GSM`.
  - Dual CTAs: `Mağazayı Keşfet` (`/magaza`, inverted light button) and `Lookbook` (`/lookbook`, subtle light-border button).
  - Compact single-row demo newsletter form (`src/components/home/LandingNewsletterForm.tsx`) with accessible label, email validation after interaction, and honest Turkish demo confirmation (`"Demo modu: e-posta adresiniz kaydedilmedi."`).

---

## 3. Component Changes Summary

| File | Action | Purpose |
| --- | --- | --- |
| `src/components/layout/AnnouncementBar.tsx` | Update (client wrapper) | Hide announcement bar when `pathname === "/"`. |
| `src/components/layout/Header.tsx` | Update | On `/`, render `fixed top-0 inset-x-0` transparent over hero, transitioning to solid `bg-canvas/95 backdrop-blur-sm border-b border-hairline` after `scrollY > 48`. Keep sticky opaque on all other routes. |
| `src/components/home/HeroHeadline.tsx` | Keep / minor tweak | Ensure contrast and vertical rhythm fit full-bleed landing hero. |
| `src/components/home/ManifestoSection.tsx` | Create | Chapter 1 split manifesto with desktop `gsap.matchMedia()` scroll pinning / sticky fallback. |
| `src/components/home/FabricLabSection.tsx` | Create | Chapter 2 accessible tabbed `FocusLens` GSM fabric inspection lab. |
| `src/components/home/LookbookStoryStrip.tsx` | Create | Chapter 3 desktop pinned lookbook progression + mobile vertical stack. |
| `src/components/home/FlagshipShowcase.tsx` | Create | Chapter 4 4-SKU model-free editorial grid (no quick-add). |
| `src/components/home/LandingNewsletterForm.tsx` | Create | Chapter 5 compact inline demo newsletter form with accessible validation. |
| `src/app/page.tsx` | Rewrite | Compose Chapters 0–5 cleanly with `Organization` JSON-LD and canonical metadata. |

---

## 4. Accessibility, Performance & QA Plan

- **Semantic Headings:** Exactly one `<h1>` on `/` (`HeroHeadline` with `aria-label="Ağır gramajlı günlük formlar."`), sequential `<h2>` per chapter, `<h3>` inside cards/pillars.
- **Reduced Motion:** Wrap all GSAP `ScrollTrigger` pinning/scrubbing inside `gsap.matchMedia()` checking `(min-width: 1024px) and (prefers-reduced-motion: no-preference)`.
- **Touch & Keyboard:** All interactive controls >= `44×44px` (`min-h-11`), full keyboard support on `FabricLabSection` tabs, visible focus rings, `FocusLens` toggle works without hover.
- **Zero Model Regression:** Flagship Showcase references only verified model-free studio images.
- **Verification Gates:**
  1. `npm run typecheck` (0 errors)
  2. `npm run lint` (0 errors)
  3. `npm test` (update/add targeted tests for `Header` `/` overlay state & `FabricLabSection` tabs)
  4. `npm run build` (all static/SSG routes succeed)
  5. Live browser QA (`1440×900` desktop & `390×844` mobile) checking transparent→opaque header transition, manifesto pin, `FocusLens` tab switch & zoom toggle, lookbook scroll progression, 4 model-free flagship cards, newsletter form validation, 0 console errors, and 0 horizontal overflow.
