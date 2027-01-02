"use client";

import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { useOverlay } from "@/components/providers/OverlayProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { NativeDialog } from "@/components/ui/NativeDialog";
import { CATEGORIES } from "@/lib/catalog";
import { BRAND_CITY, BRAND_NAME } from "@/lib/site";

export function MobileMenuDrawer() {
  const { activeOverlay, closeOverlay, openSearch } = useOverlay();
  const { wishlistCount, hydrated } = useStore();
  const isOpen = activeOverlay === "mobile-menu";

  return (
    <NativeDialog
      open={isOpen}
      onClose={closeOverlay}
      variant="drawer-start"
      labelledBy="mobile-menu-title"
      className="bg-elevated"
    >
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
        <h2
          id="mobile-menu-title"
          className="font-display text-[1.75rem] leading-none font-normal tracking-[0.14em] text-ink"
        >
          {BRAND_NAME}
        </h2>
        <button
          type="button"
          autoFocus
          onClick={closeOverlay}
          aria-label="Menüyü kapat"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[2px] text-ink transition-colors hover:bg-surface"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col overflow-y-auto px-5 py-5">
        <button
          type="button"
          onClick={openSearch}
          className="flex min-h-12 w-full items-center gap-3 rounded-[2px] border border-border-control bg-canvas px-4 text-left text-sm text-ink-secondary transition-colors hover:border-ink hover:text-ink"
        >
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="flex-1">Ürün veya GSM ara</span>
        </button>

        <nav aria-label="Mobil menü" className="mt-6 flex-1">
          <ul className="divide-y divide-hairline border-y border-hairline">
            <li>
              <Link
                href="/magaza"
                onClick={closeOverlay}
                className="flex min-h-12 items-center justify-between py-2 text-base font-medium text-ink transition-colors hover:text-accent-earth"
              >
                <span>Tüm Ürünler</span>
                <ArrowRight
                  className="h-4 w-4 text-ink-secondary"
                  aria-hidden="true"
                />
              </Link>
            </li>

            {CATEGORIES.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/magaza?kategori=${category.slug}`}
                  onClick={closeOverlay}
                  className="flex min-h-12 items-center justify-between gap-3 py-2 text-base text-ink transition-colors hover:text-accent-earth"
                >
                  <span>{category.shortLabel}</span>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {category.gsmRange}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <ul className="mt-6 space-y-1">
            <li>
              <Link
                href="/lookbook"
                onClick={closeOverlay}
                className="flex min-h-11 items-center justify-between text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
              >
                <span>Lookbook</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
            <li>
              <Link
                href="/favoriler"
                onClick={closeOverlay}
                className="flex min-h-11 items-center justify-between text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
              >
                <span>
                  Favoriler
                  {hydrated && wishlistCount > 0 ? (
                    <span className="ml-2 font-mono text-xs text-ink tabular-nums">
                      ({wishlistCount})
                    </span>
                  ) : null}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
            <li>
              <Link
                href="/odeme"
                onClick={closeOverlay}
                className="flex min-h-11 items-center justify-between text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
              >
                <span>Demo Ödeme</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </nav>

        <p className="mt-8 border-t border-hairline pt-4 text-xs text-ink-muted">
          {BRAND_CITY} · Tüm sipariş ve ödeme akışları demo amaçlıdır.
        </p>
      </div>
    </NativeDialog>
  );
}
