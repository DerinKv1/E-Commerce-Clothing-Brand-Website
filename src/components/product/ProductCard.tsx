"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import {
  COLOR_META,
  getTotalStock,
  getVariantStock,
  isLowStock,
  type Product,
  type SizeLabel,
} from "@/lib/catalog";
import { formatTRY } from "@/lib/format";

export interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem, toggleWishlist, isWishlisted, hydrated } = useStore();
  const { showToast } = useToast();

  const wishlisted = hydrated && isWishlisted(product.slug);
  const colorMeta = COLOR_META[product.color];
  const totalStock = getTotalStock(product);
  const hasAnyLowStock = product.sizes.some((size) =>
    isLowStock(getVariantStock(product, size))
  );

  const handleQuickAdd = (size: SizeLabel) => {
    const result = addItem(product.slug, size, 1);
    showToast(result.message, result.capped || result.added === 0 ? "warning" : "success");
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
    <article className="group relative flex flex-col border border-hairline bg-canvas transition-colors hover:border-border-control">
      <div className="relative aspect-[3/4] overflow-hidden bg-photo-bg">
        <Link
          href={`/urun/${product.slug}`}
          className="block h-full w-full"
          aria-label={`${product.name} — ${formatTRY(product.price)}`}
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
            {...(priority
              ? { priority: true, fetchPriority: "high" as const }
              : { loading: "lazy" as const })}
          />
        </Link>

        <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
          <span className="rounded-[2px] border border-hairline bg-canvas/95 px-2 py-0.5 font-mono text-[0.6875rem] font-medium tracking-wide text-ink tabular-nums">
            {product.gsmLabel}
          </span>
          {product.series === "graphic" ? (
            <span className="rounded-[2px] border border-ink bg-ink/90 px-2 py-0.5 font-mono text-[0.6875rem] font-medium tracking-wide text-elevated">
              Baskılı
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-pressed={wishlisted}
          aria-label={
            wishlisted
              ? `${product.name} favorilerden çıkar`
              : `${product.name} favorilere ekle`
          }
          className="absolute top-2 right-2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-[2px] border border-hairline bg-canvas/95 text-ink transition-colors hover:border-ink"
        >
          <Heart
            className={`h-4 w-4 ${wishlisted ? "fill-ink text-ink" : "text-ink"}`}
            aria-hidden="true"
          />
        </button>

        {/* Desktop Quick-Add Size Bar (sibling of <Link>, never nested) */}
        <div className="absolute inset-x-0 bottom-0 hidden border-t border-hairline bg-canvas/95 p-2 opacity-0 transition-all duration-200 motion-safe:translate-y-2 md:block group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
          <p className="mb-1.5 text-[0.6875rem] font-medium text-ink-secondary">
            Hızlı Ekle
          </p>
          <div className="flex gap-1" role="group" aria-label={`${product.name} hızlı beden ekle`}>
            {product.sizes.map((size) => {
              const stock = getVariantStock(product, size);
              const soldOut = stock === 0;
              return (
                <button
                  key={size}
                  type="button"
                  disabled={soldOut}
                  onClick={() => handleQuickAdd(size)}
                  aria-label={
                    soldOut
                      ? `${product.name} — ${size} — Tükendi`
                      : `${product.name} — ${size} bedenini sepete ekle`
                  }
                  className={`min-h-9 flex-1 rounded-[2px] border px-1.5 font-mono text-xs transition-colors ${
                    soldOut
                      ? "cursor-not-allowed border-hairline bg-surface/60 text-ink-muted/70 line-through"
                      : "border-border-control bg-elevated text-ink hover:border-ink hover:bg-ink hover:text-elevated"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
        <Link
          href={`/urun/${product.slug}`}
          className="font-display text-sm font-medium leading-snug text-ink transition-colors hover:text-accent-earth sm:text-[0.9375rem]"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-1.5 text-xs text-ink-secondary">
          <span
            aria-hidden="true"
            className={`inline-block h-3 w-3 shrink-0 rounded-[1px] ${
              colorMeta.needsBorder ? "border border-border-control" : ""
            }`}
            style={{ backgroundColor: colorMeta.hex }}
          />
          <span>
            {product.colorLabel} · {product.fit}
          </span>
        </div>

        <div className="mt-auto flex items-baseline justify-between gap-2 pt-1.5">
          <span className="font-mono text-sm font-medium text-ink tabular-nums">
            {formatTRY(product.price)}
          </span>
          {totalStock === 0 ? (
            <span className="text-[0.6875rem] font-medium text-error">
              Tükendi
            </span>
          ) : hasAnyLowStock ? (
            <span className="text-[0.6875rem] font-medium text-warning">
              Sınırlı stok
            </span>
          ) : null}
        </div>

        {/* Mobile Quick-Add Size Bar (always visible for touch devices) */}
        <div className="mt-2 border-t border-hairline pt-2.5 md:hidden">
          <p className="mb-1.5 text-[0.6875rem] font-medium text-ink-secondary">
            Hızlı Ekle
          </p>
          <div className="flex flex-wrap gap-1" role="group" aria-label={`${product.name} hızlı beden ekle`}>
            {product.sizes.map((size) => {
              const stock = getVariantStock(product, size);
              const soldOut = stock === 0;
              return (
                <button
                  key={size}
                  type="button"
                  disabled={soldOut}
                  onClick={() => handleQuickAdd(size)}
                  aria-label={
                    soldOut
                      ? `${product.name} — ${size} — Tükendi`
                      : `${product.name} — ${size} bedenini sepete ekle`
                  }
                  className={`min-h-9 min-w-9 flex-1 rounded-[2px] border px-1.5 font-mono text-[0.6875rem] transition-colors ${
                    soldOut
                      ? "cursor-not-allowed border-hairline bg-surface/60 text-ink-muted/70 line-through"
                      : "border-border-control bg-elevated text-ink active:bg-ink active:text-elevated"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
