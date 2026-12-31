"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, Ruler, ShoppingBag } from "lucide-react";
import { useOverlay } from "@/components/providers/OverlayProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import {
  getFirstAvailableSize,
  getProductBySlug,
  getVariantStock,
  isLowStock,
  type Product,
  type SizeLabel,
} from "@/lib/catalog";
import { formatTRY } from "@/lib/format";
import { LOOKBOOK_ENTRIES, type LookbookEntry } from "@/lib/lookbook";

function getDefaultSize(product: Product): SizeLabel {
  if (product.sizes.includes("M") && getVariantStock(product, "M") > 0) {
    return "M";
  }
  return getFirstAvailableSize(product) ?? product.sizes[0];
}

function resolveLookProducts(entry: LookbookEntry): Product[] {
  const products: Product[] = [];
  for (const slug of entry.productSlugs) {
    const product = getProductBySlug(slug);
    if (product) {
      products.push(product);
    }
  }
  return products;
}

function selectionKey(lookId: string, slug: string): string {
  return `${lookId}:${slug}`;
}

export function LookbookClient() {
  const { addItem, addLookItems, getItemQuantity, hydrated } = useStore();
  const { openCart, openSizeGuide } = useOverlay();
  const { showToast } = useToast();

  // Keyed per look + slug so shared pieces across looks keep independent size choices.
  const [selectedSizes, setSelectedSizes] = useState<Record<string, SizeLabel>>(
    () => {
      const initial: Record<string, SizeLabel> = {};
      for (const entry of LOOKBOOK_ENTRIES) {
        for (const product of resolveLookProducts(entry)) {
          initial[selectionKey(entry.id, product.slug)] = getDefaultSize(product);
        }
      }
      return initial;
    }
  );

  const getSelectedSize = (lookId: string, product: Product): SizeLabel =>
    selectedSizes[selectionKey(lookId, product.slug)] ?? getDefaultSize(product);

  const handleSelectSize = (
    lookId: string,
    productSlug: string,
    size: SizeLabel
  ) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [selectionKey(lookId, productSlug)]: size,
    }));
  };

  const handleAddSingle = (lookId: string, product: Product) => {
    const size = getSelectedSize(lookId, product);
    const result = addItem(product.slug, size, 1);
    showToast(
      result.message,
      result.added === 0 ? "warning" : result.capped ? "warning" : "success"
    );
  };

  const handleAddLook = (entry: LookbookEntry, products: Product[]) => {
    const payload = products.map((product) => ({
      slug: product.slug,
      size: getSelectedSize(entry.id, product),
    }));
    const result = addLookItems(payload);
    showToast(
      result.message,
      result.addedCount === 0
        ? "warning"
        : result.skippedNames.length > 0
          ? "warning"
          : "success"
    );
    if (result.addedCount > 0) {
      openCart();
    }
  };

  return (
    <div className="bg-canvas text-ink">
      {/* Editorial Hero Intro */}
      <section className="border-b border-hairline">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase">
                KORA · 03 Kombin
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,1.5rem+3vw,4rem)] leading-[1.05] font-medium tracking-[-0.025em] text-ink">
                Lookbook
              </h1>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-ink-secondary">
                Aynı gün ışığında, ağır gramajlı pamuk yüzeylerin ton ve hacim
                ilişkisini gösteren üç sade katmanlama kurgusu. Her parça için
                bedeninizi ayrı seçebilir veya tüm kombini tek dokunuşla sepete
                ekleyebilirsiniz.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => openSizeGuide()}
                className="inline-flex min-h-11 items-center gap-2 self-start border-b border-border-control pb-1 text-sm font-medium text-ink transition-colors hover:border-ink hover:text-accent-earth sm:self-auto"
              >
                <Ruler className="h-4 w-4" aria-hidden="true" />
                Beden Rehberi
              </button>
              <nav
                aria-label="Lookbook kombinleri"
                className="flex flex-wrap items-center gap-2"
              >
                {LOOKBOOK_ENTRIES.map((entry) => (
                  <a
                    key={entry.id}
                    href={`#${entry.id}`}
                    className="inline-flex min-h-11 items-center rounded-[2px] border border-hairline bg-elevated px-3.5 font-mono text-xs font-medium tabular-nums text-ink transition-colors hover:border-ink"
                  >
                    {entry.number}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Look Sections */}
      <div>
        {LOOKBOOK_ENTRIES.map((entry, index) => {
          const products = resolveLookProducts(entry);
          const lookTotal = products.reduce(
            (sum, product) => sum + product.price,
            0
          );
          const reverseOnDesktop = index % 2 === 1;
          const isFirstLook = index === 0;

          return (
            <section
              key={entry.id}
              id={entry.id}
              aria-labelledby={`${entry.id}-heading`}
              className="border-b border-hairline"
            >
              <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                  {/* Editorial 3:4 Portrait */}
                  <div
                    className={`lg:col-span-6 ${
                      reverseOnDesktop ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <figure>
                      <div className="relative aspect-[3/4] w-full overflow-hidden border border-hairline bg-photo-bg">
                        {isFirstLook ? (
                          <Image
                            src={entry.image}
                            alt={entry.alt}
                            fill
                            priority
                            fetchPriority="high"
                            sizes="(min-width: 1024px) 48vw, 100vw"
                            className="object-cover"
                          />
                        ) : (
                          <Image
                            src={entry.image}
                            alt={entry.alt}
                            fill
                            loading="lazy"
                            sizes="(min-width: 1024px) 48vw, 100vw"
                            className="object-cover"
                          />
                        )}
                      </div>
                      <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-ink-secondary">
                        <span className="font-mono tabular-nums tracking-[0.08em] uppercase">
                          Look {entry.number}
                        </span>
                        <span>{entry.subtitle}</span>
                      </figcaption>
                    </figure>
                  </div>

                  {/* Shoppable Pieces Column */}
                  <div
                    className={`lg:col-span-6 ${
                      reverseOnDesktop ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-hairline pb-5">
                      <div>
                        <p className="font-mono text-xs font-medium tracking-[0.12em] tabular-nums text-ink-secondary uppercase">
                          {entry.number} / 0{LOOKBOOK_ENTRIES.length}
                        </p>
                        <h2
                          id={`${entry.id}-heading`}
                          className="mt-2 font-display text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] leading-[1.1] font-medium tracking-[-0.02em] text-ink"
                        >
                          {entry.title}
                        </h2>
                      </div>
                      <p className="font-mono text-sm tabular-nums text-ink-secondary">
                        {products.length} parça · {formatTRY(lookTotal)}
                      </p>
                    </div>

                    <p className="mt-5 max-w-[54ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {entry.description}
                    </p>

                    <div className="mt-7 flex items-center justify-between gap-4">
                      <h3 className="font-mono text-xs font-medium tracking-[0.08em] text-ink-secondary uppercase">
                        Kombindeki Parçalar
                      </h3>
                      <button
                        type="button"
                        onClick={() => openSizeGuide(products[0]?.category)}
                        className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-ink-secondary underline underline-offset-4 transition-colors hover:text-ink"
                      >
                        <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                        Ölçü tablosu
                      </button>
                    </div>

                    <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
                      {products.map((product) => {
                        const chosenSize = getSelectedSize(entry.id, product);
                        const chosenStock = getVariantStock(product, chosenSize);
                        const inCartQty = hydrated
                          ? getItemQuantity(product.slug, chosenSize)
                          : 0;
                        const soldOutSelected = chosenStock <= 0;
                        const hasAnySoldOut = product.sizes.some(
                          (size) => getVariantStock(product, size) <= 0
                        );

                        return (
                          <li key={`${entry.id}-${product.slug}`} className="py-5">
                            <div className="flex items-start gap-4">
                              <Link
                                href={`/urun/${product.slug}`}
                                className="relative aspect-[3/4] w-[4.5rem] shrink-0 overflow-hidden border border-hairline bg-photo-bg"
                              >
                                <Image
                                  src={product.image}
                                  alt={product.imageAlt}
                                  fill
                                  loading="lazy"
                                  sizes="72px"
                                  className="object-cover"
                                />
                              </Link>

                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                                  <div className="min-w-0">
                                    <Link
                                      href={`/urun/${product.slug}`}
                                      className="text-sm font-medium text-ink underline-offset-4 transition-colors hover:text-accent-earth hover:underline sm:text-base"
                                    >
                                      {product.name}
                                    </Link>
                                    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs text-ink-secondary">
                                      <span>{product.gsmLabel}</span>
                                      <span aria-hidden="true">·</span>
                                      <span>{product.colorLabel}</span>
                                      <span aria-hidden="true">·</span>
                                      <span>{product.fit}</span>
                                    </p>
                                  </div>
                                  <p className="font-mono text-sm font-medium tabular-nums text-ink">
                                    {formatTRY(product.price)}
                                  </p>
                                </div>

                                {/* Per-item size selector + individual Add button */}
                                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                                  <div>
                                    <div
                                      role="group"
                                      aria-label={`${product.name} beden seçimi`}
                                      className="flex flex-wrap gap-1.5"
                                    >
                                      {product.sizes.map((size) => {
                                        const stock = getVariantStock(product, size);
                                        const soldOut = stock <= 0;
                                        const isSelected = chosenSize === size;

                                        return (
                                          <button
                                            key={size}
                                            type="button"
                                            disabled={soldOut}
                                            aria-pressed={isSelected}
                                            aria-label={
                                              soldOut
                                                ? `${product.name} ${size} — Tükendi`
                                                : `${product.name} ${size}`
                                            }
                                            title={soldOut ? "Tükendi" : undefined}
                                            onClick={() =>
                                              handleSelectSize(
                                                entry.id,
                                                product.slug,
                                                size
                                              )
                                            }
                                            className={`inline-flex min-h-10 items-center justify-center rounded-[2px] border px-2.5 font-mono text-xs font-medium transition-colors ${
                                              size === "Tek Beden"
                                                ? "min-w-22"
                                                : "min-w-10"
                                            } ${
                                              soldOut
                                                ? "cursor-not-allowed border-hairline bg-surface text-ink-muted line-through opacity-75"
                                                : isSelected
                                                  ? "border-ink bg-ink text-elevated"
                                                  : "border-border-control bg-elevated text-ink hover:border-ink hover:bg-surface"
                                            }`}
                                          >
                                            {size}
                                            {soldOut ? (
                                              <span className="visually-hidden">
                                                {" "}
                                                Tükendi
                                              </span>
                                            ) : null}
                                          </button>
                                        );
                                      })}
                                    </div>

                                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
                                      {isLowStock(chosenStock) ? (
                                        <span className="font-mono tabular-nums text-warning">
                                          Son {chosenStock} adet
                                        </span>
                                      ) : null}
                                      {hasAnySoldOut ? (
                                        <span className="text-ink-muted">
                                          Üstü çizili bedenler: Tükendi
                                        </span>
                                      ) : null}
                                      {inCartQty > 0 ? (
                                        <span className="font-mono tabular-nums text-success">
                                          Sepette: {inCartQty}
                                        </span>
                                      ) : null}
                                    </div>
                                  </div>

                                  <button
                                    type="button"
                                    disabled={soldOutSelected}
                                    onClick={() =>
                                      handleAddSingle(entry.id, product)
                                    }
                                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 self-start rounded-[2px] border border-border-control bg-elevated px-4 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-elevated disabled:cursor-not-allowed disabled:border-hairline disabled:bg-surface disabled:text-ink-muted sm:self-end"
                                  >
                                    {soldOutSelected ? (
                                      "Tükendi"
                                    ) : (
                                      <>
                                        <Plus
                                          className="h-3.5 w-3.5"
                                          aria-hidden="true"
                                        />
                                        Ekle
                                      </>
                                    )}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>

                    {/* One-click full look action */}
                    <div className="mt-6 space-y-3">
                      <button
                        type="button"
                        onClick={() => handleAddLook(entry, products)}
                        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-ink px-6 py-3 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth"
                      >
                        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                        <span>Tüm Kombini Sepete Ekle</span>
                        <span className="font-mono text-xs tabular-nums text-elevated/90">
                          · {formatTRY(lookTotal)}
                        </span>
                      </button>
                      <p className="text-xs leading-relaxed text-ink-muted">
                        Stok sınırındaki parçalar eklenmez ve kalan ürünler
                        bildirimle raporlanır.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom Catalog Link */}
      <section className="bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase">
              Koleksiyon
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-medium tracking-tight text-ink">
              Tüm 14 parçayı filtreleyerek keşfedin
            </h2>
          </div>
          <Link
            href="/magaza"
            className="inline-flex min-h-12 items-center gap-2 rounded-[2px] border border-ink bg-elevated px-6 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-elevated"
          >
            Mağazaya Git
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
