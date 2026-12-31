import { beforeEach, describe, expect, it } from "vitest";
import { formatTRY, normalizeCouponCode } from "@/lib/format";
import {
  EXPRESS_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  calculatePricing,
  evaluateCoupon,
} from "@/lib/pricing";
import {
  STORAGE_KEYS,
  readStorage,
  removeStorage,
  sanitizeCartItems,
  sanitizeCoupon,
  sanitizeWishlist,
  writeStorage,
} from "@/lib/storage";

describe("formatTRY", () => {
  it("formats integer TRY amounts using tr-TR grouping", () => {
    expect(formatTRY(0)).toBe("₺0");
    expect(formatTRY(790)).toBe("₺790");
    expect(formatTRY(1190)).toBe("₺1.190");
    expect(formatTRY(2500)).toBe("₺2.500");
    expect(formatTRY(3290)).toBe("₺3.290");
    expect(formatTRY(12450)).toBe("₺12.450");
  });

  it("rounds decimals and guards non-finite values and -0", () => {
    expect(formatTRY(1190.4)).toBe("₺1.190");
    expect(formatTRY(1190.6)).toBe("₺1.191");
    expect(formatTRY(-0)).toBe("₺0");
    expect(formatTRY(Number.NaN)).toBe("₺0");
    expect(formatTRY(Number.POSITIVE_INFINITY)).toBe("₺0");
    expect(formatTRY(Number.NEGATIVE_INFINITY)).toBe("₺0");
  });
});

describe("normalizeCouponCode", () => {
  it("normalizes Turkish dotted and cedilla variants to ASCII uppercase", () => {
    expect(normalizeCouponCode(" hosgeldin10 ")).toBe("HOSGELDIN10");
    expect(normalizeCouponCode("HOSGELDİN10")).toBe("HOSGELDIN10");
    expect(normalizeCouponCode("hoşgeldin10")).toBe("HOSGELDIN10");
    expect(normalizeCouponCode("kora15")).toBe("KORA15");
    expect(normalizeCouponCode("kargo0")).toBe("KARGO0");
    expect(normalizeCouponCode("  ışık  ")).toBe("ISIK");
  });
});

describe("evaluateCoupon", () => {
  it("rejects empty and whitespace-only coupon inputs", () => {
    const res = evaluateCoupon("   ", 2000, "standard");
    expect(res.valid).toBe(false);
    expect(res.status).toBe("empty");
    expect(res.code).toBeNull();
    expect(res.discountAmount).toBe(0);
    expect(res.message).toBe("Lütfen bir kupon kodu girin.");
  });

  it("rejects unknown coupon codes even on an empty cart", () => {
    const res = evaluateCoupon("INDIRIM50", 0, "standard");
    expect(res.valid).toBe(false);
    expect(res.status).toBe("invalid");
    expect(res.code).toBeNull();
    expect(res.message).toBe(
      "Geçersiz kupon kodu. Lütfen kontrol edip tekrar deneyin."
    );
  });

  it("requires a non-empty cart for valid coupon codes", () => {
    const res = evaluateCoupon("hosgeldin10", 0, "standard");
    expect(res.valid).toBe(false);
    expect(res.status).toBe("empty");
    expect(res.code).toBeNull();
    expect(res.message).toBe("Kupon uygulamak için sepetinize ürün ekleyin.");
  });

  it("applies HOSGELDIN10 for lowercase, Turkish-dotted, and cedilla variants", () => {
    for (const variant of ["hosgeldin10", "hoşgeldin10", "HOSGELDİN10", " HOSGELDIN10 "]) {
      const res = evaluateCoupon(variant, 2690, "standard");
      expect(res.valid).toBe(true);
      expect(res.status).toBe("applied");
      expect(res.code).toBe("HOSGELDIN10");
      expect(res.discountAmount).toBe(269);
      expect(res.waivesStandardShipping).toBe(false);
      expect(res.message).toBe("HOSGELDIN10 kuponu uygulandı.");
    }
  });

  it("enforces the ₺3.000 minimum subtotal for KORA15", () => {
    const below = evaluateCoupon("KORA15", 2990, "standard");
    expect(below.valid).toBe(false);
    expect(below.status).toBe("threshold_not_met");
    expect(below.code).toBe("KORA15");
    expect(below.discountAmount).toBe(0);
    expect(below.message).toBe(
      "KORA15 kodu en az ₺3.000 sepet tutarında geçerlidir."
    );

    const exact = evaluateCoupon("kora15", 3000, "standard");
    expect(exact.valid).toBe(true);
    expect(exact.status).toBe("applied");
    expect(exact.discountAmount).toBe(450);

    const above = evaluateCoupon("KORA15", 3290, "standard");
    expect(above.valid).toBe(true);
    expect(above.discountAmount).toBe(494);
  });

  it("applies KARGO0 on standard shipping and reports incompatibility on express", () => {
    const standard = evaluateCoupon("kargo0", 1190, "standard");
    expect(standard.valid).toBe(true);
    expect(standard.status).toBe("applied");
    expect(standard.code).toBe("KARGO0");
    expect(standard.waivesStandardShipping).toBe(true);
    expect(standard.discountAmount).toBe(0);

    const express = evaluateCoupon("KARGO0", 1190, "express");
    expect(express.valid).toBe(false);
    expect(express.status).toBe("express_incompatible");
    expect(express.code).toBe("KARGO0");
    expect(express.waivesStandardShipping).toBe(true);
    expect(express.message).toBe(
      "KARGO0 kodu yalnızca Standart kargoda geçerlidir."
    );
  });
});

describe("calculatePricing", () => {
  it("returns zeroed totals for an empty cart", () => {
    const breakdown = calculatePricing([], "standard", null);
    expect(breakdown.lines).toHaveLength(0);
    expect(breakdown.itemCount).toBe(0);
    expect(breakdown.subtotal).toBe(0);
    expect(breakdown.discountAmount).toBe(0);
    expect(breakdown.shippingCost).toBe(0);
    expect(breakdown.standardShippingCost).toBe(0);
    expect(breakdown.expressShippingCost).toBe(0);
    expect(breakdown.total).toBe(0);
    expect(breakdown.freeShippingRemaining).toBe(FREE_SHIPPING_THRESHOLD);
    expect(breakdown.freeShippingProgress).toBe(0);
    expect(breakdown.hasFreeStandardShipping).toBe(false);
    expect(breakdown.freeShippingMessage).toBe(
      "Ücretsiz standart kargoya ₺2.500 kaldı."
    );
  });

  it("evaluates free standard shipping strictly on post-discount subtotal", () => {
    // ₺2.690 hoodie - 10% (₺269) = ₺2.421 (< ₺2.500), so standard shipping ₺149 applies.
    const breakdown = calculatePricing(
      [{ slug: "tas-460-oversize-hoodie", size: "M", quantity: 1 }],
      "standard",
      "hosgeldin10"
    );

    expect(breakdown.subtotal).toBe(2690);
    expect(breakdown.discountAmount).toBe(269);
    expect(breakdown.discountedSubtotal).toBe(2421);
    expect(breakdown.shippingCost).toBe(STANDARD_SHIPPING_FEE);
    expect(breakdown.hasFreeStandardShipping).toBe(false);
    expect(breakdown.freeShippingRemaining).toBe(79);
    expect(breakdown.freeShippingProgress).toBe(97);
    expect(breakdown.freeShippingMessage).toBe(
      "Ücretsiz standart kargoya ₺79 kaldı."
    );
    expect(breakdown.total).toBe(2421 + STANDARD_SHIPPING_FEE);
  });

  it("grants free standard shipping at or above ₺2.500 net subtotal", () => {
    const breakdown = calculatePricing(
      [{ slug: "kemik-480-oversize-hoodie", size: "L", quantity: 1 }],
      "standard",
      null
    );

    expect(breakdown.subtotal).toBe(2890);
    expect(breakdown.shippingCost).toBe(0);
    expect(breakdown.hasFreeStandardShipping).toBe(true);
    expect(breakdown.freeShippingRemaining).toBe(0);
    expect(breakdown.freeShippingProgress).toBe(100);
    expect(breakdown.freeShippingMessage).toBe(
      "Ücretsiz standart kargo kazandınız."
    );
    expect(breakdown.total).toBe(2890);
  });

  it("dynamically suspends KORA15 when cart drops below ₺3.000", () => {
    const qualifying = calculatePricing(
      [{ slug: "siyah-520-heavy-hoodie", size: "M", quantity: 1 }],
      "standard",
      "KORA15"
    );
    expect(qualifying.coupon?.valid).toBe(true);
    expect(qualifying.discountAmount).toBe(494);
    expect(qualifying.discountedSubtotal).toBe(2796);
    expect(qualifying.shippingCost).toBe(0);
    expect(qualifying.total).toBe(2796);

    const dropped = calculatePricing(
      [{ slug: "kemik-460-crewneck", size: "M", quantity: 1 }],
      "standard",
      "KORA15"
    );
    expect(dropped.subtotal).toBe(2390);
    expect(dropped.coupon?.status).toBe("threshold_not_met");
    expect(dropped.coupon?.valid).toBe(false);
    expect(dropped.discountAmount).toBe(0);
    expect(dropped.shippingCost).toBe(STANDARD_SHIPPING_FEE);
    expect(dropped.total).toBe(2390 + STANDARD_SHIPPING_FEE);
  });

  it("waives standard shipping with KARGO0 but always charges ₺249 for express", () => {
    const standard = calculatePricing(
      [{ slug: "kemik-280-boxy-tee", size: "M", quantity: 1 }],
      "standard",
      "KARGO0"
    );
    expect(standard.shippingCost).toBe(0);
    expect(standard.hasFreeStandardShipping).toBe(true);
    expect(standard.total).toBe(1190);

    const expressWithCoupon = calculatePricing(
      [{ slug: "kemik-280-boxy-tee", size: "M", quantity: 1 }],
      "express",
      "KARGO0"
    );
    expect(expressWithCoupon.standardShippingCost).toBe(0);
    expect(expressWithCoupon.expressShippingCost).toBe(EXPRESS_SHIPPING_FEE);
    expect(expressWithCoupon.shippingCost).toBe(EXPRESS_SHIPPING_FEE);
    expect(expressWithCoupon.coupon?.status).toBe("express_incompatible");
    expect(expressWithCoupon.total).toBe(1190 + EXPRESS_SHIPPING_FEE);

    const expressHighSubtotal = calculatePricing(
      [{ slug: "siyah-520-heavy-hoodie", size: "M", quantity: 1 }],
      "express",
      null
    );
    expect(expressHighSubtotal.shippingCost).toBe(EXPRESS_SHIPPING_FEE);
    expect(expressHighSubtotal.total).toBe(3290 + EXPRESS_SHIPPING_FEE);
  });

  it("skips unknown slugs and non-positive or non-finite quantities safely", () => {
    const breakdown = calculatePricing(
      [
        { slug: "non-existent-sku", size: "M", quantity: 2 },
        { slug: "kemik-280-boxy-tee", size: "M", quantity: 0 },
        { slug: "kemik-280-boxy-tee", size: "M", quantity: -3 },
        { slug: "kemik-280-boxy-tee", size: "M", quantity: Number.NaN },
        { slug: "washed-twill-6-panel-cap", size: "Tek Beden", quantity: 1.9 },
      ],
      "standard",
      "   "
    );

    expect(breakdown.lines).toHaveLength(1);
    expect(breakdown.itemCount).toBe(1);
    expect(breakdown.subtotal).toBe(790);
    expect(breakdown.coupon).toBeNull();
    expect(breakdown.total).toBe(790 + STANDARD_SHIPPING_FEE);
  });
});

describe("storage helpers and sanitizers", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("safely reads, writes, removes, and recovers from corrupt JSON", () => {
    expect(writeStorage(STORAGE_KEYS.COUPON, "HOSGELDIN10")).toBe(true);
    expect(readStorage(STORAGE_KEYS.COUPON, null, sanitizeCoupon)).toBe(
      "HOSGELDIN10"
    );

    window.localStorage.setItem(STORAGE_KEYS.CART, "{not-valid-json");
    expect(readStorage(STORAGE_KEYS.CART, [], sanitizeCartItems)).toEqual([]);

    expect(removeStorage(STORAGE_KEYS.COUPON)).toBe(true);
    expect(readStorage(STORAGE_KEYS.COUPON, null, sanitizeCoupon)).toBeNull();
  });

  it("clamps, merges, and filters invalid entries in sanitizeCartItems", () => {
    const raw = [
      // Valid and merged, clamped to stock 2 on siyah-520-heavy-hoodie S.
      { slug: "siyah-520-heavy-hoodie", size: "S", quantity: 1 },
      { slug: "siyah-520-heavy-hoodie", size: "S", quantity: 5 },
      // Out of stock variant (stock 0) -> dropped.
      { slug: "siyah-520-heavy-hoodie", size: "XS", quantity: 1 },
      // Invalid size for apparel -> dropped.
      { slug: "kemik-280-boxy-tee", size: "Tek Beden", quantity: 1 },
      // Unknown product -> dropped.
      { slug: "fake-slug", size: "M", quantity: 1 },
      // Invalid quantity -> dropped.
      { slug: "kemik-280-boxy-tee", size: "M", quantity: 0 },
      { slug: "kemik-280-boxy-tee", size: "L", quantity: Number.NaN },
      // Accessory valid with decimal quantity floored.
      { slug: "washed-twill-6-panel-cap", size: "Tek Beden", quantity: 2.7 },
      // Malformed entries.
      null,
      "bad",
    ];

    expect(sanitizeCartItems(raw)).toEqual([
      { slug: "siyah-520-heavy-hoodie", size: "S", quantity: 2 },
      { slug: "washed-twill-6-panel-cap", size: "Tek Beden", quantity: 2 },
    ]);
    expect(sanitizeCartItems("not-an-array")).toEqual([]);
  });

  it("deduplicates and validates wishlist slugs and normalizes stored coupons", () => {
    expect(
      sanitizeWishlist([
        "kemik-280-boxy-tee",
        "unknown-slug",
        "kemik-280-boxy-tee",
        123,
        "washed-twill-6-panel-cap",
      ])
    ).toEqual(["kemik-280-boxy-tee", "washed-twill-6-panel-cap"]);
    expect(sanitizeWishlist(null)).toEqual([]);

    expect(sanitizeCoupon(" hosgeldin10 ")).toBe("HOSGELDIN10");
    expect(sanitizeCoupon("   ")).toBeNull();
    expect(sanitizeCoupon(42)).toBeNull();
  });
});
