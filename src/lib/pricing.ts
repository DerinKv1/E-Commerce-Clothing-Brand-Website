import {
  getProductBySlug,
  getVariantStock,
  type Product,
  type SizeLabel,
} from "./catalog";
import { formatTRY, normalizeCouponCode } from "./format";

export const FREE_SHIPPING_THRESHOLD = 2500;
export const STANDARD_SHIPPING_FEE = 149;
export const EXPRESS_SHIPPING_FEE = 249;
export const KORA15_MIN_SUBTOTAL = 3000;

export type ShippingMethod = "standard" | "express";

export type CouponCode = "HOSGELDIN10" | "KORA15" | "KARGO0";

export type CouponStatus =
  | "empty"
  | "applied"
  | "invalid"
  | "threshold_not_met"
  | "express_incompatible";

export interface CartItem {
  slug: string;
  size: SizeLabel;
  quantity: number;
}

export interface ResolvedCartLine {
  item: CartItem;
  product: Product;
  unitPrice: number;
  lineTotal: number;
  stock: number;
}

export interface CouponEvaluation {
  normalizedCode: string;
  valid: boolean;
  code: CouponCode | null;
  discountAmount: number;
  waivesStandardShipping: boolean;
  status: CouponStatus;
  message: string | null;
}

export interface PricingBreakdown {
  lines: ResolvedCartLine[];
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  discountedSubtotal: number;
  shippingMethod: ShippingMethod;
  shippingCost: number;
  standardShippingCost: number;
  expressShippingCost: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
  freeShippingProgress: number;
  hasFreeStandardShipping: boolean;
  freeShippingMessage: string;
  coupon: CouponEvaluation | null;
  total: number;
}

const COUPON_CODES: readonly CouponCode[] = [
  "HOSGELDIN10",
  "KORA15",
  "KARGO0",
];

function isCouponCode(value: string): value is CouponCode {
  return (COUPON_CODES as readonly string[]).includes(value);
}

export function evaluateCoupon(
  rawCode: string,
  subtotal: number,
  shippingMethod: ShippingMethod = "standard"
): CouponEvaluation {
  const normalizedCode = normalizeCouponCode(rawCode);
  const safeSubtotal = Number.isFinite(subtotal)
    ? Math.max(0, Math.round(subtotal))
    : 0;

  if (!normalizedCode) {
    return {
      normalizedCode: "",
      valid: false,
      code: null,
      discountAmount: 0,
      waivesStandardShipping: false,
      status: "empty",
      message: "Lütfen bir kupon kodu girin.",
    };
  }

  if (!isCouponCode(normalizedCode)) {
    return {
      normalizedCode,
      valid: false,
      code: null,
      discountAmount: 0,
      waivesStandardShipping: false,
      status: "invalid",
      message: "Geçersiz kupon kodu. Lütfen kontrol edip tekrar deneyin.",
    };
  }

  if (safeSubtotal <= 0) {
    return {
      normalizedCode,
      valid: false,
      code: null,
      discountAmount: 0,
      waivesStandardShipping: false,
      status: "empty",
      message: "Kupon uygulamak için sepetinize ürün ekleyin.",
    };
  }

  if (normalizedCode === "HOSGELDIN10") {
    return {
      normalizedCode,
      valid: true,
      code: "HOSGELDIN10",
      discountAmount: Math.round(safeSubtotal * 0.1),
      waivesStandardShipping: false,
      status: "applied",
      message: "HOSGELDIN10 kuponu uygulandı.",
    };
  }

  if (normalizedCode === "KORA15") {
    if (safeSubtotal < KORA15_MIN_SUBTOTAL) {
      return {
        normalizedCode,
        valid: false,
        code: "KORA15",
        discountAmount: 0,
        waivesStandardShipping: false,
        status: "threshold_not_met",
        message: "KORA15 kodu en az ₺3.000 sepet tutarında geçerlidir.",
      };
    }

    return {
      normalizedCode,
      valid: true,
      code: "KORA15",
      discountAmount: Math.round(safeSubtotal * 0.15),
      waivesStandardShipping: false,
      status: "applied",
      message: "KORA15 kuponu uygulandı.",
    };
  }

  // KARGO0 waives standard shipping only — Express always remains ₺249.
  if (shippingMethod === "express") {
    return {
      normalizedCode,
      valid: false,
      code: "KARGO0",
      discountAmount: 0,
      waivesStandardShipping: true,
      status: "express_incompatible",
      message: "KARGO0 kodu yalnızca Standart kargoda geçerlidir.",
    };
  }

  return {
    normalizedCode,
    valid: true,
    code: "KARGO0",
    discountAmount: 0,
    waivesStandardShipping: true,
    status: "applied",
    message: "KARGO0 kuponu uygulandı.",
  };
}

export function calculatePricing(
  items: readonly CartItem[],
  shippingMethod: ShippingMethod = "standard",
  couponCode: string | null = null
): PricingBreakdown {
  const lines: ResolvedCartLine[] = [];
  let itemCount = 0;
  let subtotal = 0;

  for (const item of items) {
    const product = getProductBySlug(item.slug);
    if (!product) continue;
    if (!Number.isFinite(item.quantity)) continue;
    const qty = Math.floor(item.quantity);
    if (qty <= 0) continue;

    const unitPrice = Math.round(product.price);
    const lineTotal = unitPrice * qty;
    const stock = getVariantStock(product, item.size);

    lines.push({
      item: { slug: product.slug, size: item.size, quantity: qty },
      product,
      unitPrice,
      lineTotal,
      stock,
    });

    itemCount += qty;
    subtotal += lineTotal;
  }

  const trimmedCoupon = couponCode ? couponCode.trim() : "";
  const coupon = trimmedCoupon
    ? evaluateCoupon(trimmedCoupon, subtotal, shippingMethod)
    : null;

  const discountAmount = coupon ? coupon.discountAmount : 0;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);

  const waivesStandardShipping = Boolean(coupon?.waivesStandardShipping);
  const qualifiesForFreeStandardThreshold =
    discountedSubtotal >= FREE_SHIPPING_THRESHOLD;

  const standardShippingCost =
    subtotal === 0
      ? 0
      : qualifiesForFreeStandardThreshold || waivesStandardShipping
        ? 0
        : STANDARD_SHIPPING_FEE;

  const expressShippingCost = subtotal === 0 ? 0 : EXPRESS_SHIPPING_FEE;

  const shippingCost =
    shippingMethod === "express" ? expressShippingCost : standardShippingCost;

  const freeShippingRemaining = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - discountedSubtotal
  );

  const freeShippingProgress = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const hasFreeStandardShipping = subtotal > 0 && standardShippingCost === 0;
  const freeShippingMessage =
    hasFreeStandardShipping || freeShippingRemaining === 0
      ? "Ücretsiz standart kargo kazandınız."
      : `Ücretsiz standart kargoya ${formatTRY(freeShippingRemaining)} kaldı.`;

  return {
    lines,
    itemCount,
    subtotal,
    discountAmount,
    discountedSubtotal,
    shippingMethod,
    shippingCost,
    standardShippingCost,
    expressShippingCost,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    freeShippingRemaining,
    freeShippingProgress,
    hasFreeStandardShipping,
    freeShippingMessage,
    coupon,
    total: discountedSubtotal + shippingCost,
  };
}
