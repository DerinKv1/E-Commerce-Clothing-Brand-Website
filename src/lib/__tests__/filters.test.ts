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
  it("contains the exact 63-SKU distribution across 7 categories, 11 colors, and 8 featured items", () => {
    expect(PRODUCTS).toHaveLength(63);
    expect(CATEGORIES).toHaveLength(7);
    expect(Object.keys(COLOR_META)).toHaveLength(11);
    expect(HOME_CATEGORIES.map((c) => c.slug)).toEqual([
      "tisort",
      "basic-tisort",
      "hoodie",
      "sweatshirt",
    ]);

    const counts = PRODUCTS.reduce<Record<string, number>>((acc, product) => {
      acc[product.category] = (acc[product.category] ?? 0) + 1;
      return acc;
    }, {});
    expect(counts).toEqual({
      tisort: 21,
      "basic-tisort": 10,
      hoodie: 23,
      sweatshirt: 3,
      "zip-hoodie": 2,
      ceket: 2,
      pantolon: 2,
    });

    const seriesCounts = PRODUCTS.reduce<Record<string, number>>((acc, product) => {
      acc[product.series] = (acc[product.series] ?? 0) + 1;
      return acc;
    }, {});
    expect(seriesCounts).toEqual({
      basic: 20,
      graphic: 43,
    });

    expect(FEATURED_PRODUCTS).toHaveLength(8);
    expect(new Set(FEATURED_PRODUCTS.map((p) => p.category)).size).toBe(7);
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(63);
    expect(new Set(PRODUCTS.map((p) => p.sku)).size).toBe(63);
    expect(CATEGORIES.map((c) => c.slug)).not.toContain("aksesuar");
  });

  it("includes the exact 5 out-of-stock variants and positive stock across all v2 items", () => {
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
  });

  it("marks light swatches with needsBorder and handles stock/sibling helpers", () => {
    expect(COLOR_META.beyaz.needsBorder).toBe(true);
    expect(COLOR_META.kemik.needsBorder).toBe(true);
    expect(COLOR_META.tas.needsBorder).toBe(true);
    expect(COLOR_META.siyah.needsBorder).toBe(false);
    expect(COLOR_META.lacivert.hex).toBe("#1F2A3C");
    expect(COLOR_META.bordo.hex).toBe("#5C2C35");
    expect(COLOR_META.adacayi.hex).toBe("#6F7F72");
    expect(COLOR_META["tas-mavi"].hex).toBe("#6E8291");

    expect(isLowStock(0)).toBe(false);
    expect(isLowStock(1)).toBe(true);
    expect(isLowStock(2)).toBe(true);
    expect(isLowStock(3)).toBe(false);

    const toprakTee = getProductBySlug("toprak-290-relaxed-tee")!;
    expect(getFirstAvailableSize(toprakTee)).toBe("S");
    expect(getSiblingProducts(toprakTee).length).toBeGreaterThanOrEqual(3);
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
  it("maps 3 looks exclusively to existing v2 catalog slugs", () => {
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
      getLookbookForProduct("amplum-baggy-gabardin-pantolon").map((l) => l.id)
    ).toEqual(["look-01"]);
    expect(
      getLookbookForProduct("rectus-straight-pileli-pantolon").map((l) => l.id)
    ).toEqual(["look-02"]);
    expect(
      getLookbookForProduct("vectis-twill-is-ceketi").map((l) => l.id)
    ).toEqual(["look-03"]);
  });

  it("builds acyclic product gallery arrays with front, back print, detail, and lookbook slides", () => {
    const oneLook = getProductGallery(getProductBySlug("kemik-280-boxy-tee")!);
    expect(oneLook.map((slide) => slide.kind)).toEqual([
      "product",
      "detail",
      "lookbook",
    ]);

    const noctis = getProductGallery(
      getProductBySlug("noctis-500-sirt-baskili-hoodie")!
    );
    expect(noctis.map((slide) => slide.kind)).toEqual([
      "product",
      "product",
      "detail",
    ]);
    expect(noctis[1].caption).toBe("Sırt Baskı Detayı");

    const noLook = getProductGallery(getProductBySlug("zeytin-280-boxy-tee")!);
    expect(noLook.map((slide) => slide.kind)).toEqual(["product", "detail"]);
  });
});

describe("Turkish folding and filter URL sync", () => {
  it("folds Turkish characters consistently for search", () => {
    expect(foldTurkish("Yıkamalı")).toBe("yikamali");
    expect(foldTurkish("Baskılı")).toBe("baskili");
    expect(foldTurkish("Adaçayı")).toBe("adacayi");
    expect(foldTurkish("TİŞÖRT")).toBe("tisort");
    expect(foldTurkish("Sıcak Taş")).toBe("sicak tas");
  });

  it("round-trips valid filters including seri and omits default sort and empty fields", () => {
    const raw = {
      kategori: "hoodie",
      beden: "M",
      renk: "lacivert",
      seri: "graphic",
      fit: "Oversize",
      siralama: "gsm-azalan",
      q: "  noctis ",
    };
    const parsed = parseCatalogFilters(raw);
    expect(parsed).toEqual({
      kategori: "hoodie",
      beden: "M",
      renk: "lacivert",
      seri: "graphic",
      fit: "Oversize",
      siralama: "gsm-azalan",
      q: "noctis",
    });
    expect(hasActiveFilters(parsed)).toBe(true);

    const qs = serializeCatalogFilters(parsed);
    expect(qs).toBe(
      "beden=M&fit=Oversize&kategori=hoodie&q=noctis&renk=lacivert&seri=graphic&siralama=gsm-azalan"
    );
    expect(parseCatalogFilters(new URLSearchParams(qs))).toEqual(parsed);

    const defaults = parseCatalogFilters({});
    expect(defaults.siralama).toBe("one-cikan");
    expect(hasActiveFilters(defaults)).toBe(false);
    expect(serializeCatalogFilters(defaults)).toBe("");
  });

  it("ignores unknown enum values including legacy aksesuar/Tek Beden and handles array params safely", () => {
    const parsed = parseCatalogFilters({
      kategori: ["aksesuar", "hoodie"],
      beden: "Tek Beden",
      renk: "mor",
      seri: "limited",
      fit: "Slim",
      siralama: "rastgele",
      q: ["  tas  ", "ikinci"],
    });
    expect(parsed).toEqual({
      kategori: undefined,
      beden: undefined,
      renk: undefined,
      seri: undefined,
      fit: undefined,
      siralama: "one-cikan",
      q: "tas",
    });
  });
});

describe("filterAndSortProducts", () => {
  it("excludes out-of-stock sizes when filtering by beden and filters by seri", () => {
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

    expect(
      filterAndSortProducts(PRODUCTS, parseCatalogFilters({ seri: "graphic" }))
    ).toHaveLength(43);
    expect(
      filterAndSortProducts(PRODUCTS, parseCatalogFilters({ seri: "basic" }))
    ).toHaveLength(20);
    expect(
      filterAndSortProducts(PRODUCTS, parseCatalogFilters({ kategori: "ceket" }))
    ).toHaveLength(2);
    expect(
      filterAndSortProducts(
        PRODUCTS,
        parseCatalogFilters({ kategori: "pantolon" })
      )
    ).toHaveLength(2);
  });

  it("matches Turkish-folded queries across name, series, print title, SKU, fabric, and GSM", () => {
    const yikamali = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "yikamali" })
    );
    expect(yikamali.map((p) => p.slug)).toContain("antrasit-300-yikamali-tee");
    expect(yikamali.map((p) => p.slug)).toContain("siyah-520-heavy-hoodie");

    const silentium = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "silentium" })
    );
    expect(silentium.map((p) => p.slug)).toEqual(["silentium-290-tisort"]);

    const ceket = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "ceket" })
    );
    expect(ceket.map((p) => p.slug)).toContain("vectis-twill-is-ceketi");
    expect(ceket.map((p) => p.slug)).toContain("nimbus-teknik-ruzgarlik");

    const pantolon = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "pantolon" })
    );
    expect(pantolon.map((p) => p.slug)).toContain(
      "rectus-straight-pileli-pantolon"
    );
    expect(pantolon.map((p) => p.slug)).toContain(
      "amplum-baggy-gabardin-pantolon"
    );

    const baskili = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "baskili" })
    );
    expect(baskili).toHaveLength(43);

    const bySku = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "KORA-ZH-500-SYH" })
    );
    expect(bySku.map((p) => p.slug)).toEqual(["siyah-500-zip-hoodie"]);

    const multiToken = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "kemik hoodie" })
    );
    expect(multiToken.map((p) => p.slug)).toContain("kemik-480-oversize-hoodie");
    expect(multiToken.map((p) => p.slug)).toContain("luna-480-kemik-hoodie");
    expect(multiToken.map((p) => p.slug)).toContain("kobo-480-kemik-hoodie");
    expect(multiToken.map((p) => p.slug)).toContain("forma-480-kemik-hoodie");

    const bordoHoodie = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ q: "bordo hoodie" })
    );
    expect(bordoHoodie.map((p) => p.slug)).toEqual(["umbra-480-hoodie"]);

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
    expect(priceAsc[0].price).toBe(1190);
    expect(priceAsc[priceAsc.length - 1].price).toBe(4690);

    const priceDesc = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ siralama: "fiyat-azalan" })
    );
    expect(priceDesc[0].price).toBe(4690);
    expect(priceDesc[priceDesc.length - 1].price).toBe(1190);

    const gsmDesc = filterAndSortProducts(
      PRODUCTS,
      parseCatalogFilters({ siralama: "gsm-azalan" })
    );
    expect(gsmDesc[0].slug).toBe("siyah-520-heavy-hoodie");
    expect(gsmDesc[0].gsmValue).toBe(520);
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
