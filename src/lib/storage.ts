import { getProductBySlug, getVariantStock, type SizeLabel } from "./catalog";
import { normalizeCouponCode } from "./format";
import type { CartItem } from "./pricing";

export const STORAGE_KEYS = {
  CART: "kora_cart_v1",
  WISHLIST: "kora_wishlist_v1",
  COUPON: "kora_coupon_v1",
} as const;

export function readStorage<T>(
  key: string,
  fallback: T,
  validate?: (value: unknown) => T
): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return fallback;
    }
    const parsed: unknown = JSON.parse(raw);
    return validate ? validate(parsed) : (parsed as T);
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key: string): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function sanitizeCartItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const merged = new Map<string, CartItem>();

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const candidate = entry as Record<string, unknown>;
    if (typeof candidate.slug !== "string" || typeof candidate.size !== "string") {
      continue;
    }
    if (typeof candidate.quantity !== "number" || !Number.isFinite(candidate.quantity)) {
      continue;
    }

    const product = getProductBySlug(candidate.slug);
    if (!product) continue;

    const size = candidate.size as SizeLabel;
    if (!product.sizes.includes(size)) continue;

    const stock = getVariantStock(product, size);
    if (stock <= 0) continue;

    const qty = Math.floor(candidate.quantity);
    if (qty < 1) continue;

    const mapKey = `${product.slug}::${size}`;
    const existing = merged.get(mapKey);
    const nextQty = Math.min(stock, (existing?.quantity ?? 0) + qty);

    merged.set(mapKey, {
      slug: product.slug,
      size,
      quantity: nextQty,
    });
  }

  return Array.from(merged.values());
}

export function sanitizeWishlist(raw: unknown): string[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const seen = new Set<string>();
  const valid: string[] = [];

  for (const entry of raw) {
    if (typeof entry !== "string") continue;
    if (seen.has(entry)) continue;
    const product = getProductBySlug(entry);
    if (!product) continue;
    seen.add(product.slug);
    valid.push(product.slug);
  }

  return valid;
}

export function sanitizeCoupon(raw: unknown): string | null {
  if (typeof raw !== "string") {
    return null;
  }
  const normalized = normalizeCouponCode(raw);
  return normalized ? normalized : null;
}
