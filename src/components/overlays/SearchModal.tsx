"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { useOverlay } from "@/components/providers/OverlayProvider";
import { NativeDialog } from "@/components/ui/NativeDialog";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { filterAndSortProducts } from "@/lib/filters";
import { formatTRY } from "@/lib/format";

const MAX_INSTANT_RESULTS = 6;
const QUICK_SUGGESTIONS = ["SILENTIUM", "480", "ceket", "hoodie", "lacivert", "baskılı"] as const;

export function SearchModal() {
  const router = useRouter();
  const { activeOverlay, closeOverlay } = useOverlay();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const isOpen = activeOverlay === "search";

  useEffect(() => {
    if (!isOpen) return;
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isOpen]);

  const trimmedQuery = query.trim();

  const matchingProducts = useMemo(() => {
    if (!trimmedQuery) return [];
    return filterAndSortProducts(PRODUCTS, {
      q: trimmedQuery,
      siralama: "one-cikan",
    });
  }, [trimmedQuery]);

  const instantResults = matchingProducts.slice(0, MAX_INSTANT_RESULTS);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const target = trimmedQuery
      ? `/magaza?q=${encodeURIComponent(trimmedQuery)}`
      : "/magaza";
    closeOverlay();
    router.push(target);
  };

  return (
    <NativeDialog
      open={isOpen}
      onClose={closeOverlay}
      variant="modal-center"
      labelledBy="search-modal-title"
      className="bg-elevated"
    >
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
        <h2
          id="search-modal-title"
          className="font-display text-lg font-semibold tracking-tight text-ink"
        >
          Ürün Ara
        </h2>
        <div className="flex items-center gap-2">
          <span className="hidden font-mono text-[0.6875rem] text-ink-muted sm:inline">
            ESC ile kapat
          </span>
          <button
            type="button"
            onClick={closeOverlay}
            aria-label="Kapat"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[2px] text-ink transition-colors hover:bg-surface"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <search aria-label="Ürün arama" className="border-b border-hairline px-5 py-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <label htmlFor="kora-search-input" className="visually-hidden">
            Ürün, renk, kalıp veya GSM ara
          </label>
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-secondary"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="kora-search-input"
              type="search"
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ürün, renk, kalıp veya GSM ara (ör. 480, ceket, hoodie)"
              autoComplete="off"
              enterKeyHint="search"
              className="w-full py-2 pr-3 pl-10 text-ink placeholder:text-ink-muted"
            />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-[2px] bg-ink px-5 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth"
          >
            Ara
          </button>
        </form>
      </search>

      <div className="max-h-[60svh] flex-1 overflow-y-auto px-5 py-4">
        {!trimmedQuery ? (
          <div>
            <p className="text-xs font-medium text-ink-secondary">
              Hızlı kategoriler
            </p>
            <ul className="mt-2.5 divide-y divide-hairline border-y border-hairline">
              {CATEGORIES.filter((category) => category.slug !== "pantolon").map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/magaza?kategori=${category.slug}`}
                    onClick={closeOverlay}
                    className="flex min-h-12 items-center justify-between gap-3 py-2 text-sm text-ink transition-colors hover:text-accent-earth"
                  >
                    <span className="font-medium">{category.shortLabel}</span>
                    <span className="flex items-center gap-2 font-mono text-xs text-ink-muted tabular-nums">
                      {category.gsmRange}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4">
              <p className="text-xs text-ink-muted">Popüler aramalar</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {QUICK_SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="min-h-9 rounded-[2px] border border-border-control bg-canvas px-3 text-xs text-ink transition-colors hover:border-ink hover:bg-surface"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : instantResults.length > 0 ? (
          <div>
            <p className="text-xs text-ink-secondary">
              <span className="font-mono tabular-nums">
                {matchingProducts.length}
              </span>{" "}
              eşleşme bulundu
            </p>
            <ul className="mt-2.5 divide-y divide-hairline border-y border-hairline">
              {instantResults.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/urun/${product.slug}`}
                    onClick={closeOverlay}
                    className="flex items-center gap-3.5 py-2.5 transition-colors hover:bg-canvas"
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      width={56}
                      height={75}
                      loading="lazy"
                      className="h-[75px] w-14 shrink-0 border border-hairline bg-photo-bg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-medium text-ink">
                        {product.name}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-secondary">
                        {product.gsmLabel} · {product.colorLabel} · {product.fit}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-sm font-medium text-ink tabular-nums">
                      {formatTRY(product.price)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href={`/magaza?q=${encodeURIComponent(trimmedQuery)}`}
              onClick={closeOverlay}
              className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[2px] border border-border-control bg-canvas px-4 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface"
            >
              <span>
                {matchingProducts.length > MAX_INSTANT_RESULTS
                  ? `Tüm ${matchingProducts.length} sonucu mağazada gör`
                  : "Sonuçları mağazada aç"}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="py-8 text-center">
            <p className="font-display text-sm font-medium text-ink">
              &ldquo;{trimmedQuery}&rdquo; için eşleşen ürün bulunamadı.
            </p>
            <p className="mt-1.5 text-xs text-ink-secondary">
              Farklı bir anahtar kelime deneyin veya tüm koleksiyonu inceleyin.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {QUICK_SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="min-h-9 rounded-[2px] border border-border-control bg-canvas px-3 text-xs text-ink transition-colors hover:border-ink hover:bg-surface"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-hairline bg-canvas px-5 py-2.5 text-xs text-ink-muted">
        <span>Enter ile ara · ESC ile kapat</span>
        <Link
          href="/magaza"
          onClick={closeOverlay}
          className="font-medium text-ink-secondary underline underline-offset-2 transition-colors hover:text-ink"
        >
          Tüm ürünler
        </Link>
      </div>
    </NativeDialog>
  );
}
