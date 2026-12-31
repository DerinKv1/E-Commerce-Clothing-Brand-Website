import { describe, expect, it } from "vitest";
import {
  CATEGORIES,
  COLOR_META,
  FEATURED_PRODUCTS,
  HOME_CATEGORIES,
  PRODUCTS,
  getFirstAvailableSize,
  getProductBySlug,
  getRelatedProducts,
  getSiblingProducts,
  getTotalStock,
  getVariantStock,
  isLowStock,
} from "@/lib/catalog";
import {
  filterAndSortProducts,
  hasActiveFilters,
  parseCatalogFilters,
  serializeCatalogFilters,
} from "@/lib/filters";
import { foldTurkish } from "@/lib/format";
import {
  LOOKBOOK_ENTRIES,
  getLookbookForProduct,
  getProductGallery,
} from "@/lib/lookbook";

describe("catalog invariants", () => {
  it("contains the exact 14-SKU distribution across 5 categories and 8 featured items", () => {
    expect(PRODUCTS).toHaveLength(14);
    expect(CATEGORIES).toHaveLength(5);
    expect(HOME_CATEGORIES.map((c) => c.slug)).toEqual([
      "t-shirt",
      "hoodie",
      "sweatshirt",
      "zip-hoodie",
    ]);

    const counts = PRODUCTS.reduce<Record<string, number>>((acc, product) => {
      acc[product.category] = (acc[product.category] ?? 0) + 1;
      return acc;
    }, {});
    expect(counts).toEqual({
      "t-shirt": 4,
      hoodie: 4,
      sweatshirt: 2,
      "zip-hoodie": 2,
      aksesuar: 2,
    });

    expect(FEATURED_PRODUCTS).toHaveLength(8);
    expect(new Set(FEATURED_PRODUCTS.map((p) => p.category)).size).toBe(5);
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(14);
    expect(new Set(PRODUCTS.map((p) => p.sku)).size).toBe(14);
  });

  it("includes the exact 5 out-of-stock variants and honest cap macro caption", () => {
    const outOfStock: string[] = [];
    for (const product of PRODUCTS) {
      for (const size of product.sizes) {
        if (getVariantStock(product, size) === 0) {
          outOfStock.push(`${product.slug}:${size}`);
        }
      }
      expect(getTotalStock(product)).toBeGreaterThan(0);
    }

    expect(outOfStock.sort()).toEqual(
      [
        "zeytin-280-boxy-tee:XL",
        "toprak-290-relaxed-tee:XS",
        "haki-480-boxy-hoodie:L",
        "antrasit-480-crewneck:XL",
        "siyah-520-heavy-hoodie:XS",
      ].sort()
    );

    const cap = getProductBySlug("washed-twill-6-panel-cap");
    expect(cap?.detailCaption).toBe(
      "Ağır dokuma pamuklu yüzey dokusu (temsili makro doku)"
    );
  });

  it("marks light swatches with needsBorder and handles stock/sibling helpers", () => {
    expect(COLOR_META.kemik.needsBorder).toBe(true);
    expect(COLOR_META.tas.needsBorder).toBe(true);
    expect(COLOR_META.siyah.needsBorder).toBe(false);

    expect(isLowStock(0)).toBe(false);
    expect(isLowStock(1)).toBe(true);
    expect(isLowStock(2)).toBe(true);
    expect(isLowStock(3)).toBe(false);

    const toprakTee = getProductBySlug("toprak-290-relaxed-tee")!;
    expect(getFirstAvailableSize(toprakTee)).toBe("S");
    expect(getSiblingProducts(toprakTee)).toHaveLength(3);
    expect(
      getSiblingProducts(toprakTee).some((s) => s.slug === toprakTee.slug)
    ).toBe(false);
  });

  it("returns 4 unique non-self related products for every SKU", () => {
    for (const product of PRODUCTS) {
      const related = getRelatedProducts(product, 4);
      expect(related).toHaveLength(4);
      const slugs = related.map((p) => p.slug);
      expect(new Set(slugs).size).toBe(4);
      expect(slugs).not.toContain(product.slug);

      // Verify same-category items precede cross-category items.
      let seenCrossCategory = false;
      for (const candidate of related) {
        if (candidate.category !== product.category) {
          seenCrossCategory = true;
        } else {
          expect(seenCrossCategory).toBe(false);
        }
      }
    }
  });
});

describe("lookbook and product gallery", () => {
  it("maps 3 looks exclusively to existing catalog slugs", () => {
    expect(LOOKBOOK_ENTRIES).toHaveLength(3);
    for (const look of LOOKBOOK_ENTRIES) {
      expect(look.productSlugs.length).toBeGreaterThanOrEqual(2);
      for (const slug of look.productSlugs) {
        expect(getProductBySlug(slug)).toBeDefined();
      }
    }

    expect(getLookbookForProduct("kemik-280-boxy-tee").map((l) => l.id)).toEqual([
      "look-01",
    ]);
    expect(
      getLookbookForProduct("heavy-16oz-canvas-studio-tote").map((l) => l.id)
    ).toEqual(["look-01", "look-03"]);
  });

  it("builds acyclic product gallery arrays with primary, detail, and lookbook slides", () => {
    const oneLook = getProductGallery(getProductBySlug("kemik-280-boxy-tee")!);
    expect(oneLook.map((slide) => slide.kind)).toEqual([
      "product",
      "detail",
      "lookbook",
    ]);

    const twoLooks = getProductGallery(
      getProductBySlug("heavy-16oz-canvas-studio-tote")!
    );
    expect(twoLooks.map((slide) => slide.kind)).toEqual([
      "product",
      "detail",
      "lookbook",
      "lookbook",
    ]);

    const noLook = getProductGallery(getProductBySlug("zeytin-280-boxy-tee")!);
    expect(noLook.map((slide) => slide.kind)).toEqual(["product", "detail"]);
  });
});

describe("Turkish folding and filter URL sync", () => {
  it("folds Turkish characters consistently for search", () => {
    expect(foldTurkish("Yıkamalı")).toBe("yikamali");
    expect(foldTurkish("Şapka")).toBe("sapka");
    expect(foldTurkish("Çanta")).toBe("canta");
    expect(foldTurkish("TİŞÖRT")).toBe("tisort");
    expect(foldTurkish("Sıcak Taş")).toBe("sicak tas");
  });

  it("round-trips valid filters and omits default sort and empty fields", () => {
    const raw = {
      kategori: "hoodie",
      beden: "M",
      renk: "kemik",
      fit: "Oversize",
      siralama: "gsm-azalan",
      q: "  yikamali ",
    };
    const parsed = parseCatalogFilters(raw);
    expect(parsed).toEqual({
      kategori: "hoodie",
      beden: "M",
      renk: "kemik",
      fit: "Oversize",
      siralama: "gsm-azalan",
      q: "yikamali",
    });
    expect(hasActiveFilters(parsed)).toBe(true);

    const qs = serializeCatalogFilters(parsed);
    expect(qs).toBe(
      "beden=M&fit=Oversize&kategori=hoodie&q=yikamali&renk=kemik&siralama=gsm-azalan"
    );
    expect(parseCatalogFilters(new URLSearchParams(qs))).toEqual(parsed);

    const defaults = parseCatalogFilters({});
    expect(defaults.siralama).toBe("one-cikan");
    expect(hasActiveFilters(defaults)).toBe(false);
    expect(serializeCatalogFilters(defaults)).toBe("");

    const spaceSize = parseCatalogFilters(
      new URLSearchParams("beden=Tek+Beden&siralama=one-cikan")
    );
    expect(spaceSize.beden).toBe("Tek Beden");
    expect(serializeCatalogFilters(spaceSize)).toBe("beden=Tek+Beden");
  });

  it("ignores unknown enum values and handles array params safely", () => {
    const parsed = parseCatalogFilters({
      kategori: ["bilinmeyen", "hoodie"],
      beden: "XXL",
      renk: "mor",
      fit: "Slim",
      siralama: "rastgele",
      q: ["  tas  ", "ikinci"],
    });
    expect(parsed).toEqual({
      kategori: undefined,
      beden: undefined,
      renk: undefined,
      fit: undefined,
      siralama: "one-cikan",
      q: "tas",
    });
  });
});

describe("filterAndSortProducts", () => {
  it("excludes out-of-stock sizes when filtering by beden", () => {
    const xlSlugs = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ beden: "XL" })
    ).map((p) => p.slug);
    expect(xlSlugs).not.toContain("zeytin-280-boxy-tee");
    expect(xlSlugs).not.toContain("antrasit-480-crewneck");
    expect(xlSlugs).toContain("kemik-280-boxy-tee");

    const xsSlugs = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ beden: "XS" })
    ).map((p) => p.slug);
    expect(xsSlugs).not.toContain("toprak-290-relaxed-tee");
    expect(xsSlugs).not.toContain("siyah-520-heavy-hoodie");

    const lSlugs = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ beden: "L" })
    ).map((p) => p.slug);
    expect(lSlugs).not.toContain("haki-480-boxy-hoodie");

    const oneSizeSlugs = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ beden: "Tek Beden" })
    ).map((p) => p.slug);
    expect(oneSizeSlugs.sort()).toEqual([
      "heavy-16oz-canvas-studio-tote",
      "washed-twill-6-panel-cap",
    ]);
  });

  it("matches Turkish-folded queries across name, description, SKU, fabric, and GSM", () => {
    const yikamali = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "yikamali" })
    );
    expect(yikamali.map((p) => p.slug)).toContain("antrasit-300-yikamali-tee");
    expect(yikamali.map((p) => p.slug)).toContain("siyah-520-heavy-hoodie");

    const sapka = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "sapka" })
    );
    expect(sapka.map((p) => p.slug)).toEqual(["washed-twill-6-panel-cap"]);

    const canta = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "canta" })
    );
    expect(canta.map((p) => p.slug)).toEqual(["heavy-16oz-canvas-studio-tote"]);

    const tisort = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "TISORT" })
    );
    expect(tisort).toHaveLength(4);

    const bySku = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "KORA-ZH-500-SYH" })
    );
    expect(bySku.map((p) => p.slug)).toEqual(["siyah-500-zip-hoodie"]);

    const multiToken = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "kemik hoodie" })
    );
    expect(multiToken.map((p) => p.slug)).toEqual(["kemik-480-oversize-hoodie"]);

    expect(
      filterAndSortProducts(PRODUCTS, parseCatalogFilters({ q: "yokboyleurun" }))
    ).toEqual([]);
  });

  it("supports all 5 sort modes without mutating the source array", () => {
    const originalFirst = PRODUCTS[0].slug;

    const featured = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ siralama: "one-cikan" })
    );
    expect(featured.slice(0, 8).every((p) => p.featured)).toBe(true);
    expect(featured.slice(8).every((p) => !p.featured)).toBe(true);

    const priceAsc = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ siralama: "fiyat-artan" })
    );
    expect(priceAsc[0].price).toBe(790);
    expect(priceAsc[priceAsc.length - 1].price).toBe(3290);

    const priceDesc = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ siralama: "fiyat-azalan" })
    );
    expect(priceDesc[0].price).toBe(3290);
    expect(priceDesc[priceDesc.length - 1].price).toBe(790);

    const gsmDesc = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ siralama: "gsm-azalan" })
    );
    expect(gsmDesc[0].slug).toBe("heavy-16oz-canvas-studio-tote");
    expect(gsmDesc[1].slug).toBe("siyah-520-heavy-hoodie");
    expect(gsmDesc[gsmDesc.length - 1].gsmValue).toBe(280);

    const newest = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ siralama: "yeni" })
    );
    for (let i = 1; i < newest.length; i += 1) {
      expect(newest[i - 1].releaseOrder).toBeGreaterThanOrEqual(
        newest[i].releaseOrder
      );
    }

    expect(PRODUCTS[0].slug).toBe(originalFirst);
  });
});
