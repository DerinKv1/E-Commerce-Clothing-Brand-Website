"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  getProductBySlug,
  getVariantStock,
  type SizeLabel,
} from "@/lib/catalog";
import {
  calculatePricing,
  evaluateCoupon,
  type CartItem,
  type CouponEvaluation,
  type PricingBreakdown,
  type ShippingMethod,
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

export interface AddItemResult {
  added: number;
  capped: boolean;
  stock: number;
  message: string;
}

export interface AddLookItemsResult {
  addedCount: number;
  skippedNames: string[];
  message: string;
}

export interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  couponCode: string | null;
  hydrated: boolean;
  cartCount: number;
  wishlistCount: number;
  addItem: (slug: string, size: SizeLabel, qty?: number) => AddItemResult;
  addLookItems: (
    entries: ReadonlyArray<{ slug: string; size: SizeLabel }>
  ) => AddLookItemsResult;
  updateQuantity: (slug: string, size: SizeLabel, qty: number) => void;
  removeItem: (slug: string, size: SizeLabel) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => boolean;
  isWishlisted: (slug: string) => boolean;
  getItemQuantity: (slug: string, size: SizeLabel) => number;
  applyCoupon: (
    rawCode: string,
    shippingMethod?: ShippingMethod
  ) => CouponEvaluation;
  removeCoupon: () => void;
  getPricing: (shippingMethod?: ShippingMethod) => PricingBreakdown;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Refs keep synchronous return values accurate across back-to-back calls.
  const cartRef = useRef<CartItem[]>([]);
  const wishlistRef = useRef<string[]>([]);
  const couponRef = useRef<string | null>(null);

  const commitCart = useCallback((next: CartItem[]) => {
    cartRef.current = next;
    setCart(next);
    writeStorage(STORAGE_KEYS.CART, next);
  }, []);

  const commitWishlist = useCallback((next: string[]) => {
    wishlistRef.current = next;
    setWishlist(next);
    writeStorage(STORAGE_KEYS.WISHLIST, next);
  }, []);

  const commitCoupon = useCallback((next: string | null) => {
    couponRef.current = next;
    setCouponCode(next);
    if (next) {
      writeStorage(STORAGE_KEYS.COUPON, next);
    } else {
      removeStorage(STORAGE_KEYS.COUPON);
    }
  }, []);

  useEffect(() => {
    const initialCart = readStorage<CartItem[]>(
      STORAGE_KEYS.CART,
      [],
      sanitizeCartItems
    );
    const initialWishlist = readStorage<string[]>(
      STORAGE_KEYS.WISHLIST,
      [],
      sanitizeWishlist
    );
    const initialCoupon = readStorage<string | null>(
      STORAGE_KEYS.COUPON,
      null,
      sanitizeCoupon
    );

    cartRef.current = initialCart;
    wishlistRef.current = initialWishlist;
    couponRef.current = initialCoupon;

    setCart(initialCart);
    setWishlist(initialWishlist);
    setCouponCode(initialCoupon);
    setHydrated(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEYS.CART || event.key === null) {
        const syncedCart = readStorage<CartItem[]>(
          STORAGE_KEYS.CART,
          [],
          sanitizeCartItems
        );
        cartRef.current = syncedCart;
        setCart(syncedCart);
      }
      if (event.key === STORAGE_KEYS.WISHLIST || event.key === null) {
        const syncedWishlist = readStorage<string[]>(
          STORAGE_KEYS.WISHLIST,
          [],
          sanitizeWishlist
        );
        wishlistRef.current = syncedWishlist;
        setWishlist(syncedWishlist);
      }
      if (event.key === STORAGE_KEYS.COUPON || event.key === null) {
        const syncedCoupon = readStorage<string | null>(
          STORAGE_KEYS.COUPON,
          null,
          sanitizeCoupon
        );
        couponRef.current = syncedCoupon;
        setCouponCode(syncedCoupon);
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const addItem = useCallback(
    (slug: string, size: SizeLabel, qty = 1): AddItemResult => {
      const product = getProductBySlug(slug);
      if (!product) {
        return {
          added: 0,
          capped: false,
          stock: 0,
          message: "Ürün bulunamadı.",
        };
      }

      if (!product.sizes.includes(size)) {
        return {
          added: 0,
          capped: false,
          stock: 0,
          message: `${product.name} için geçersiz beden seçildi.`,
        };
      }

      const stock = getVariantStock(product, size);
      if (stock <= 0) {
        return {
          added: 0,
          capped: false,
          stock: 0,
          message: `${product.name} (${size}) şu anda tükendi.`,
        };
      }

      if (!Number.isFinite(qty) || Math.floor(qty) <= 0) {
        return {
          added: 0,
          capped: false,
          stock,
          message: "Geçersiz adet.",
        };
      }

      const requested = Math.floor(qty);
      const current = cartRef.current;
      const existingIndex = current.findIndex(
        (item) => item.slug === product.slug && item.size === size
      );
      const existingQty =
        existingIndex >= 0 ? current[existingIndex].quantity : 0;
      const remaining = Math.max(0, stock - existingQty);

      if (remaining === 0) {
        return {
          added: 0,
          capped: true,
          stock,
          message: `${product.name} (${size}) için stok sınırına ulaşıldı (maks. ${stock}).`,
        };
      }

      const added = Math.min(requested, remaining);
      const capped = added < requested;
      const nextQty = existingQty + added;

      const nextCart =
        existingIndex >= 0
          ? current.map((item, idx) =>
              idx === existingIndex ? { ...item, quantity: nextQty } : item
            )
          : [...current, { slug: product.slug, size, quantity: added }];

      commitCart(nextCart);

      if (capped) {
        return {
          added,
          capped: true,
          stock,
          message: `${product.name} (${size}) stok sınırı nedeniyle ${added} adet eklendi (maks. ${stock}).`,
        };
      }

      return {
        added,
        capped: false,
        stock,
        message:
          added > 1
            ? `${product.name} (${size}) × ${added} sepete eklendi.`
            : `${product.name} (${size}) sepete eklendi.`,
      };
    },
    [commitCart]
  );

  const addLookItems = useCallback(
    (
      entries: ReadonlyArray<{ slug: string; size: SizeLabel }>
    ): AddLookItemsResult => {
      if (entries.length === 0) {
        return {
          addedCount: 0,
          skippedNames: [],
          message: "Eklenecek parça seçilmedi.",
        };
      }

      let workingCart = [...cartRef.current];
      let addedCount = 0;
      const skippedNames: string[] = [];

      for (const entry of entries) {
        const product = getProductBySlug(entry.slug);
        if (!product || !product.sizes.includes(entry.size)) {
          skippedNames.push(entry.slug);
          continue;
        }

        const stock = getVariantStock(product, entry.size);
        const existingIndex = workingCart.findIndex(
          (item) => item.slug === product.slug && item.size === entry.size
        );
        const existingQty =
          existingIndex >= 0 ? workingCart[existingIndex].quantity : 0;

        if (stock <= 0 || existingQty >= stock) {
          skippedNames.push(`${product.name} (${entry.size})`);
          continue;
        }

        if (existingIndex >= 0) {
          workingCart = workingCart.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          workingCart.push({
            slug: product.slug,
            size: entry.size,
            quantity: 1,
          });
        }
        addedCount += 1;
      }

      if (addedCount > 0) {
        commitCart(workingCart);
      }

      if (addedCount > 0 && skippedNames.length === 0) {
        return {
          addedCount,
          skippedNames,
          message: `${addedCount} parça sepete eklendi.`,
        };
      }

      if (addedCount > 0) {
        return {
          addedCount,
          skippedNames,
          message: `${addedCount} parça sepete eklendi. Stok sınırı nedeniyle atlanan: ${skippedNames.join(", ")}.`,
        };
      }

      return {
        addedCount: 0,
        skippedNames,
        message: `Stok sınırı nedeniyle yeni parça eklenemedi: ${skippedNames.join(", ")}.`,
      };
    },
    [commitCart]
  );

  const updateQuantity = useCallback(
    (slug: string, size: SizeLabel, qty: number) => {
      const current = cartRef.current;
      const product = getProductBySlug(slug);
      const stock = product ? getVariantStock(product, size) : 0;

      if (!Number.isFinite(qty) || Math.floor(qty) <= 0 || stock <= 0) {
        const filtered = current.filter(
          (item) => !(item.slug === slug && item.size === size)
        );
        commitCart(filtered);
        return;
      }

      const clamped = Math.min(stock, Math.floor(qty));
      const exists = current.some(
        (item) => item.slug === slug && item.size === size
      );

      if (!exists) {
        commitCart([...current, { slug, size, quantity: clamped }]);
        return;
      }

      commitCart(
        current.map((item) =>
          item.slug === slug && item.size === size
            ? { ...item, quantity: clamped }
            : item
        )
      );
    },
    [commitCart]
  );

  const removeItem = useCallback(
    (slug: string, size: SizeLabel) => {
      const next = cartRef.current.filter(
        (item) => !(item.slug === slug && item.size === size)
      );
      commitCart(next);
    },
    [commitCart]
  );

  const clearCart = useCallback(() => {
    commitCart([]);
    commitCoupon(null);
  }, [commitCart, commitCoupon]);

  const toggleWishlist = useCallback(
    (slug: string): boolean => {
      if (!getProductBySlug(slug)) {
        return false;
      }
      const current = wishlistRef.current;
      const exists = current.includes(slug);
      if (exists) {
        commitWishlist(current.filter((entry) => entry !== slug));
        return false;
      }
      commitWishlist([...current, slug]);
      return true;
    },
    [commitWishlist]
  );

  const isWishlisted = useCallback(
    (slug: string): boolean => wishlist.includes(slug),
    [wishlist]
  );

  const getItemQuantity = useCallback(
    (slug: string, size: SizeLabel): number => {
      const found = cart.find(
        (item) => item.slug === slug && item.size === size
      );
      return found ? found.quantity : 0;
    },
    [cart]
  );

  const applyCoupon = useCallback(
    (
      rawCode: string,
      shippingMethod: ShippingMethod = "standard"
    ): CouponEvaluation => {
      const subtotal = calculatePricing(
        cartRef.current,
        shippingMethod,
        null
      ).subtotal;
      const evaluation = evaluateCoupon(rawCode, subtotal, shippingMethod);

      if (evaluation.code && (evaluation.valid || evaluation.waivesStandardShipping)) {
        commitCoupon(evaluation.code);
      }

      return evaluation;
    },
    [commitCoupon]
  );

  const removeCoupon = useCallback(() => {
    commitCoupon(null);
  }, [commitCoupon]);

  const getPricing = useCallback(
    (shippingMethod: ShippingMethod = "standard"): PricingBreakdown =>
      calculatePricing(cart, shippingMethod, couponCode),
    [cart, couponCode]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      couponCode,
      hydrated,
      cartCount,
      wishlistCount,
      addItem,
      addLookItems,
      updateQuantity,
      removeItem,
      clearCart,
      toggleWishlist,
      isWishlisted,
      getItemQuantity,
      applyCoupon,
      removeCoupon,
      getPricing,
    }),
    [
      addItem,
      addLookItems,
      applyCoupon,
      cart,
      cartCount,
      clearCart,
      couponCode,
      getItemQuantity,
      getPricing,
      hydrated,
      isWishlisted,
      removeCoupon,
      removeItem,
      toggleWishlist,
      updateQuantity,
      wishlist,
      wishlistCount,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
