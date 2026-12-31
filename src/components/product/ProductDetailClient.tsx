"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Heart, Ruler } from "lucide-react";
import { useOverlay } from "@/components/providers/OverlayProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { ProductAccordions } from "@/components/product/ProductAccordions";
import { ProductGallery } from "@/components/product/ProductGallery";
import {
  COLOR_META,
  PRODUCTS,
  getCategoryBySlug,
  getFirstAvailableSize,
  getVariantStock,
  isLowStock,
  type Product,
  type ProductGalleryImage,
  type SizeLabel,
} from "@/lib/catalog";
import { formatTRY } from "@/lib/format";

export interface ProductDetailClientProps {
  product: Product;
  gallery: readonly ProductGalleryImage[];
  siblings: readonly Product[];
}

export function ProductDetailClient({
  product,
  gallery,
  siblings,
}: ProductDetailClientProps) {
  const { openCart, openSizeGuide } = useOverlay();
  const { addItem, getItemQuantity, toggleWishlist, isWishlisted, hydrated } =
    useStore();
  const { showToast } = useToast();

  const [selectedSize, setSelectedSize] = useState<SizeLabel>(
    () => getFirstAvailableSize(product) ?? product.sizes[0]
  );

  const categoryMeta = getCategoryBySlug(product.category);
  const wishlisted = hydrated && isWishlisted(product.slug);

  const orderedColorways = useMemo(() => {
    const family = [product, ...siblings];
    const orderMap = new Map(PRODUCTS.map((item, idx) => [item.slug, idx]));
    return family.sort(
      (a, b) => (orderMap.get(a.slug) ?? 0) - (orderMap.get(b.slug) ?? 0)
    );
  }, [product, siblings]);

  const selectedStock = getVariantStock(product, selectedSize);
  const existingInCart = hydrated ? getItemQuantity(product.slug, selectedSize) : 0;
  const reachedCap = selectedStock > 0 && existingInCart >= selectedStock;
  const canAddToCart = selectedStock > 0 && !reachedCap;

  const handleAddToCart = () => {
    const result = addItem(product.slug, selectedSize, 1);
    showToast(
      result.message,
      result.capped || result.added === 0 ? "warning" : "success"
    );
    if (result.added > 0) {
      openCart();
    }
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(product.slug);
    showToast(
      added
        ? `${product.name} favorilere eklendi.`
        : `${product.name} favorilerden çıkarıldı.`,
      added ? "success" : "info"
    );
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <ProductGallery gallery={gallery} productName={product.name} />
      </div>

      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-24">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            {categoryMeta ? (
              <Link
                href={`/magaza?kategori=${categoryMeta.slug}`}
                className="text-ink-secondary transition-colors hover:text-ink"
              >
                {categoryMeta.label}
              </Link>
            ) : null}
            <span aria-hidden="true">·</span>
            <span className="font-mono">{product.sku}</span>
          </div>

          <h1 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xl font-medium text-ink tabular-nums">
              {formatTRY(product.price)}
            </span>
            <span className="rounded-[2px] border border-hairline bg-surface px-2 py-0.5 font-mono text-xs text-ink tabular-nums">
              {product.gsmLabel}
            </span>
            <span className="text-xs text-ink-secondary">{product.fit}</span>
          </div>

          <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-ink-secondary">
            {product.description}
          </p>

          {orderedColorways.length > 1 ? (
            <div className="mt-6 border-t border-hairline pt-5">
              <p className="text-xs font-medium text-ink">
                Renk:{" "}
                <span className="font-normal text-ink-secondary">
                  {product.colorLabel}
                </span>
              </p>
              <div
                className="mt-2.5 flex flex-wrap gap-2.5"
                role="group"
                aria-label="Renk seçenekleri"
              >
                {orderedColorways.map((entry) => {
                  const isCurrent = entry.slug === product.slug;
                  const meta = COLOR_META[entry.color];
                  return (
                    <Link
                      key={entry.slug}
                      href={`/urun/${entry.slug}`}
                      aria-current={isCurrent ? "page" : undefined}
                      aria-label={`${entry.colorLabel} — ${entry.name}`}
                      className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-[2px] border p-1.5 transition-colors ${
                        isCurrent
                          ? "border-ink ring-1 ring-ink"
                          : "border-hairline hover:border-border-control"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-6 w-6 rounded-[1px] ${
                          meta.needsBorder ? "border border-border-control" : ""
                        }`}
                        style={{ backgroundColor: meta.hex }}
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : null}

          <div className="mt-6 border-t border-hairline pt-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-ink">Beden</span>
              <button
                type="button"
                onClick={() => openSizeGuide(product.category)}
                className="inline-flex min-h-11 items-center gap-1.5 text-xs font-medium text-ink-secondary underline underline-offset-4 transition-colors hover:text-ink"
              >
                <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Beden Rehberi</span>
              </button>
            </div>

            <div
              className="mt-2 flex flex-wrap gap-2"
              role="group"
              aria-label="Beden seçimi"
            >
              {product.sizes.map((size) => {
                const stock = getVariantStock(product, size);
                const soldOut = stock === 0;
                const lowStock = isLowStock(stock);
                const isSelected = size === selectedSize;

                return (
                  <button
                    key={size}
                    type="button"
                    disabled={soldOut}
                    aria-pressed={isSelected}
                    aria-label={
                      soldOut
                        ? `${size} — Tükendi`
                        : lowStock
                          ? `${size} — Son ${stock} adet`
                          : size
                    }
                    onClick={() => setSelectedSize(size)}
                    className={`min-h-12 min-w-14 rounded-[2px] border px-4 font-mono text-sm transition-colors ${
                      soldOut
                        ? "cursor-not-allowed border-hairline bg-surface/60 text-ink-muted line-through"
                        : isSelected
                          ? "border-ink bg-ink text-elevated"
                          : "border-border-control bg-elevated text-ink hover:border-ink"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            <p
              className={`mt-2.5 text-xs font-medium ${
                selectedStock === 0
                  ? "text-error"
                  : isLowStock(selectedStock) || reachedCap
                    ? "text-warning"
                    : "text-success"
              }`}
            >
              {selectedStock === 0
                ? "Bu beden şu anda tükendi."
                : reachedCap
                  ? `Sepetinizde bu beden için maksimum stok (${selectedStock} adet) bulunuyor.`
                  : isLowStock(selectedStock)
                    ? `Son ${selectedStock} adet stokta${existingInCart > 0 ? ` (sepette ${existingInCart})` : ""}`
                    : `Stokta mevcut (${selectedStock} adet)${existingInCart > 0 ? ` · sepette ${existingInCart}` : ""}`}
            </p>
          </div>

          <div className="mt-6 flex gap-2.5">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!canAddToCart}
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-[2px] bg-ink px-6 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth disabled:cursor-not-allowed disabled:bg-ink-muted"
            >
              {selectedStock === 0
                ? "Tükendi"
                : reachedCap
                  ? "Maks. Stok Sepette"
                  : "Sepete Ekle"}
            </button>

            <button
              type="button"
              onClick={handleToggleWishlist}
              aria-pressed={wishlisted}
              aria-label={
                wishlisted ? "Favorilerden çıkar" : "Favorilere ekle"
              }
              className="inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-[2px] border border-border-control bg-elevated text-ink transition-colors hover:border-ink"
            >
              <Heart
                className={`h-5 w-5 ${wishlisted ? "fill-ink text-ink" : "text-ink"}`}
                aria-hidden="true"
              />
            </button>
          </div>

          <p className="mt-3 text-xs text-ink-muted">
            ₺2.500 üzeri ücretsiz standart kargo · Demo mağaza siparişi
          </p>

          <ProductAccordions
            product={product}
            sizeGuideAction={
              <button
                type="button"
                onClick={() => openSizeGuide(product.category)}
                className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent-earth"
              >
                <Ruler className="h-4 w-4" aria-hidden="true" />
                <span>Beden Rehberini Aç</span>
              </button>
            }
          />
        </div>
      </div>
    </div>
  );
}
