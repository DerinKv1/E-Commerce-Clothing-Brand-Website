"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { getProductBySlug, type Product } from "@/lib/catalog";

function WishlistSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Favoriler yükleniyor"
      className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6"
    >
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col border border-hairline bg-surface"
        >
          <div className="aspect-[3/4] bg-photo-bg motion-safe:animate-pulse" />
          <div className="space-y-2 p-3 sm:p-4">
            <div className="h-4 w-3/4 rounded-[2px] bg-elevated motion-safe:animate-pulse" />
            <div className="h-3 w-1/2 rounded-[2px] bg-elevated motion-safe:animate-pulse" />
            <div className="h-4 w-1/3 rounded-[2px] bg-elevated motion-safe:animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function WishlistClient() {
  const { wishlist, hydrated, toggleWishlist } = useStore();
  const { showToast } = useToast();

  const savedProducts = wishlist
    .map(getProductBySlug)
    .filter((product): product is Product => Boolean(product));

  const handleClearAll = () => {
    if (savedProducts.length === 0) return;
    for (const product of savedProducts) {
      toggleWishlist(product.slug);
    }
    showToast("Favori listeniz temizlendi.", "info");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="border-b border-hairline pb-6">
        <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase">
          Kayıtlı Parçalar
        </p>

        <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-[clamp(2rem,1.4rem+2.2vw,3.25rem)] leading-[1.06] font-medium tracking-[-0.025em] text-ink">
              Favoriler
            </h1>
            <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-ink-secondary">
              Daha sonra incelemek veya doğrudan sepete eklemek üzere
              kaydettiğiniz KORA parçaları.
            </p>
          </div>

          {hydrated ? (
            <div className="flex flex-wrap items-center gap-4">
              <span
                aria-live="polite"
                aria-atomic="true"
                className="font-mono text-xs font-medium text-ink-secondary tabular-nums"
              >
                {savedProducts.length} kayıtlı ürün
              </span>

              {savedProducts.length > 0 ? (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="inline-flex min-h-11 items-center rounded-[2px] border border-border-control bg-elevated px-4 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-elevated"
                >
                  Tümünü Temizle
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      {!hydrated ? (
        <WishlistSkeleton />
      ) : savedProducts.length === 0 ? (
        <div className="mt-8 border border-hairline bg-surface px-6 py-16 text-center">
          <p className="font-mono text-xs font-medium tracking-[0.1em] text-ink-secondary uppercase tabular-nums">
            0 Kayıtlı Parça
          </p>
          <h2 className="mt-2 font-display text-xl font-medium text-ink sm:text-2xl">
            Favori listeniz henüz boş.
          </h2>
          <p className="mx-auto mt-2 max-w-[48ch] text-sm leading-relaxed text-ink-secondary">
            Mağaza veya lookbook sayfalarında beğendiğiniz parçaların üzerindeki
            kalp simgesine dokunarak bu listeyi oluşturabilirsiniz.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/magaza"
              className="inline-flex min-h-12 items-center justify-center rounded-[2px] bg-ink px-6 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth"
            >
              Mağazayı Keşfet
            </Link>
            <Link
              href="/lookbook"
              className="inline-flex min-h-12 items-center justify-center rounded-[2px] border border-ink bg-canvas px-6 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-elevated"
            >
              Lookbook
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
