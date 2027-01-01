# KORA v2 Catalog (25 SKUs) & KAFT-Inspired Landing Spec

**Date:** 2027-01-01
**Status:** Draft — awaiting user approval
**Inspiration:** `https://www.kaft.com/` & `https://www.kaft.com/tisort` (story-driven naming, editorial color palette, graphic/basic tee separation, jackets & fabric trousers, rhythmic collection spotlights — adapted calmly to KORA's warm limestone aesthetic without promo clutter)

---

## 1. Core Changes

1. **Remove `aksesuar` category** completely (removes `heavy-16oz-canvas-studio-tote` and `washed-twill-6-panel-cap` from the catalog and navigation).
2. **Expand from 12 remaining apparel basics to 25 SKUs** across **7 clean categories**:
   - `basic-tisort` — Basic Tişört (4 SKUs, existing clean solids)
   - `tisort` — Baskılı Tişört (6 SKUs, new Latin/multilingual micro-typography & geometric motifs)
   - `hoodie` — Hoodie (6 SKUs: 4 existing solids + 2 new graphic/back-print)
   - `sweatshirt` — Sweatshirt (3 SKUs: 2 existing solids + 1 new graphic crewneck)
   - `zip-hoodie` — Zip Hoodie (2 SKUs, existing solids)
   - `ceket` — Ceket (2 SKUs: Boxy twill work jacket + hooded technical windbreaker)
   - `pantolon` — Pantolon (2 SKUs, **NO denim**: straight pleated fabric trouser + baggy wide-leg gabardine trouser)
3. **Add 4 new matte/washed color tokens** (`ColorToken` grows from 6 to 10):
   - `lacivert` — **Gece Lacivert** (`#1F2A3C`)
   - `bordo` — **Mürdüm Bordo** (`#5C2C35`)
   - `adacayi` — **Adaçayı** (`#6F7F72`)
   - `tas-mavi` — **Puslu Mavi** (`#6E8291`)
4. **Add `series` classification (`"basic" | "graphic"`)** and a new **`Seri`** filter (`Tümü` / `Düz (Basic)` / `Baskılı`) in `/magaza` alongside Category, Color, Fit, and Size.
5. **Preserve 100% model-free `/magaza` product photography:** Every single one of the 25 SKUs shows only the garment on a clean studio background.
6. **Update Landing Page (`/`):** Keep Hero, Manifesto, GSM Fabric Lab (`FocusLens`), Lookbook Strip, and Dark Final CTA + Newsletter. Add a **KAFT-inspired rhythmic Collection Spotlights band** (*Baskılı Tişört*, *Ceket*, *Pantolon*, *Sırt Baskılı Hoodie*) and update **İmza Parçalar** to showcase a curated mix of classic basics and new colored/printed pieces.

---

## 2. Exact 25-SKU Roster

| # | Category | Series | SKU Name | Color | Print / Detail |
| --- | --- | --- | --- | --- | --- |
| 1 | `basic-tisort` | `basic` | Kemik 280 Boxy Tişört | `kemik` | Existing clean basic |
| 2 | `basic-tisort` | `basic` | Zeytin 280 Boxy Tişört | `haki` | Existing clean basic |
| 3 | `basic-tisort` | `basic` | Toprak 290 Relaxed Tişört | `toprak` | Existing clean basic |
| 4 | `basic-tisort` | `basic` | Antrasit 300 Yıkamalı Tişört | `antrasit` | Existing clean basic |
| 5 | `tisort` | `graphic` | **SILENTIUM** 290 Tişört | `lacivert` | Small centered Latin serif: *SILENTIUM · MMXXVII* |
| 6 | `tisort` | `graphic` | **FATUM** 290 Tişört | `bordo` | Small centered serif + hairline rule: *FATUM — FORMA* |
| 7 | `tisort` | `graphic` | **FORMA** 280 Tişört | `kemik` | Minimal architectural geometry + *FORMA / 01* |
| 8 | `tisort` | `graphic` | **TEMPO** 290 Tişört | `adacayi` | Italian minimal print: *TEMPO LENTO · 290* |
| 9 | `tisort` | `graphic` | **KŌBŌ** 300 Tişört | `tas-mavi` | Japanese workshop mark: *工房 · KŌBŌ / İST* |
| 10 | `tisort` | `graphic` | **AETHER** 280 Tişört | `siyah` | Centered back-inspired geometric crest + *AETHER* |
| 11 | `hoodie` | `basic` | Kemik 480 Ağır Hoodie | `kemik` | Existing clean basic |
| 12 | `hoodie` | `basic` | Sıcak Taş 460 Oversize Hoodie | `tas` | Existing clean basic |
| 13 | `hoodie` | `basic` | Haki 480 Boxy Hoodie | `haki` | Existing clean basic |
| 14 | `hoodie` | `basic` | Yıkamalı Siyah 520 Hoodie | `siyah` | Existing clean basic |
| 15 | `hoodie` | `graphic` | **NOCTIS** 500 Sırt Baskılı Hoodie | `lacivert` | Small chest mark + editorial back graphic preview |
| 16 | `hoodie` | `graphic` | **UMBRA** 480 Hoodie | `bordo` | Centered small Latin serif: *UMBRA · IN FORMA* |
| 17 | `sweatshirt` | `basic` | Kemik 460 Crewneck Sweatshirt | `kemik` | Existing clean basic |
| 18 | `sweatshirt` | `basic` | Antrasit 480 Crewneck Sweatshirt | `antrasit` | Existing clean basic |
| 19 | `sweatshirt` | `graphic` | **SOLIS** 480 Crewneck Sweatshirt | `adacayi` | Small centered sun/arc line motif + *SOLIS · 480* |
| 20 | `zip-hoodie` | `basic` | Sıcak Taş 480 Zip Hoodie | `tas` | Existing clean basic |
| 21 | `zip-hoodie` | `basic` | Yıkamalı Siyah 500 Zip Hoodie | `siyah` | Existing clean basic |
| 22 | `ceket` | `basic` | **VECTIS** Twill İş Ceketi | `lacivert` | Boxy work jacket silhouette, tonal matte buttons |
| 23 | `ceket` | `basic` | **NIMBUS** Teknik Rüzgârlık | `adacayi` | Hooded lightweight matte windbreaker |
| 24 | `pantolon` | `basic` | **RECTUS** Straight Pileli Pantolon | `antrasit` | Straight-leg woven fabric trouser (not denim) |
| 25 | `pantolon` | `basic` | **AMPLUM** Baggy Gabardin Pantolon | `tas` | Wide baggy woven gabardine trouser (not denim) |

---

## 3. Navigation & Filter Updates
- **Header Nav (`Header.tsx`):** `Mağaza`, `Baskılı`, `Basic`, `Hoodie`, `Ceket`, `Pantolon`, `Lookbook` (removes `Aksesuar` / tightens to fit cleanly on desktop).
- **`/magaza` Filters (`src/lib/filters.ts`, `CatalogClient.tsx`):**
  - Category chips cover all 7 categories (zero `aksesuar`).
  - New **`Seri`** filter (`Tümü` / `Düz (Basic)` / `Baskılı`).
  - Color swatches cover all 10 matte tones.
- **Lookbook (`src/lib/lookbook.ts`):** Update references that included the removed tote bag/cap so every `productSlugs` reference points to an active SKU in the 25-SKU catalog.

---

## 4. Verification Gates
1. `npm run typecheck` (0 errors)
2. `npm run lint` (0 errors)
3. `npm test` (update existing filter/catalog tests for 25 SKUs, `series` filter, 10 colors, zero `aksesuar`)
4. `npm run build` (all SSG `/urun/[slug]` routes = 25)
5. Live browser QA confirming `/`, `/magaza` (`Seri` filter + new colors + 25 model-free cards), and sample new PDPs (*SILENTIUM*, *NOCTIS*, *VECTIS*, *RECTUS*).
