"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CatalogFilterDrawer } from "@/components/catalog/CatalogFilterDrawer";
import {
  FilterControls,
  getActiveFilterCount,
} from "@/components/catalog/FilterControls";
import { ProductCard } from "@/components/product/ProductCard";
import { useOverlay } from "@/components/providers/OverlayProvider";
import {
  COLOR_META,
  PRODUCTS,
  getCategoryBySlug,
} from "@/lib/catalog";
import {
  DEFAULT_SORT,
  SORT_OPTIONS,
  filterAndSortProducts,
  hasActiveFilters,
  parseCatalogFilters,
  serializeCatalogFilters,
  type CatalogFilterState,
  type SortOption,
} from "@/lib/filters";

interface ActiveChip {
  key: string;
  label: string;
  removeLabel: string;
  patch: Partial<CatalogFilterState>;
}

const SEARCH_DEBOUNCE_MS = 220;

export function CatalogClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { openCatalogFilter } = useOverlay();

  const filters = useMemo(
    () => parseCatalogFilters(searchParams),
    [searchParams]
  );

  // Keep draft search input synced to URL changes without triggering effects.
  const [searchDraft, setSearchDraft] = useState(filters.q);
  const [syncedUrlQ, setSyncedUrlQ] = useState(filters.q);
  if (filters.q !== syncedUrlQ) {
    setSyncedUrlQ(filters.q);
    setSearchDraft(filters.q);
  }

  const debounceRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (debounceRef.current !== null) {
        window.clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, filters),
    [filters]
  );

  const activeCategoryMeta = filters.kategori
    ? getCategoryBySlug(filters.kategori)
    : undefined;

  const activeFilterCount = getActiveFilterCount(filters);
  const filtersActive = hasActiveFilters(filters);

  const pushFiltersToUrl = (next: CatalogFilterState) => {
    const query = serializeCatalogFilters(next);
    router.replace(query ? `/magaza?${query}` : "/magaza", { scroll: false });
  };

  const clearPendingSearchDebounce = () => {
    if (debounceRef.current !== null) {
      window.clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
  };

  const handlePatchFilters = (patch: Partial<CatalogFilterState>) => {
    if ("q" in patch) {
      clearPendingSearchDebounce();
      const nextQ = patch.q ?? "";
      setSearchDraft(nextQ);
      setSyncedUrlQ(nextQ);
    }
    pushFiltersToUrl({ ...filters, ...patch });
  };

  const handleResetFilters = () => {
    clearPendingSearchDebounce();
    setSearchDraft("");
    setSyncedUrlQ("");
    pushFiltersToUrl({
      siralama: filters.siralama,
      q: "",
    });
  };

  const handleResetAll = () => {
    clearPendingSearchDebounce();
    setSearchDraft("");
    setSyncedUrlQ("");
    pushFiltersToUrl({
      siralama: DEFAULT_SORT,
      q: "",
    });
  };

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchDraft(value);
    clearPendingSearchDebounce();
    debounceRef.current = window.setTimeout(() => {
      debounceRef.current = null;
      pushFiltersToUrl({ ...filters, q: value });
    }, SEARCH_DEBOUNCE_MS);
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    clearPendingSearchDebounce();
    pushFiltersToUrl({ ...filters, q: searchDraft });
  };

  const handleSortChange = (event: ChangeEvent<HTMLSelectElement>) => {
    pushFiltersToUrl({
      ...filters,
      siralama: event.target.value as SortOption,
    });
  };

  const activeChips: ActiveChip[] = useMemo(() => {
    const chips: ActiveChip[] = [];

    if (filters.kategori) {
      const cat = getCategoryBySlug(filters.kategori);
      const label = cat?.shortLabel ?? filters.kategori;
      chips.push({
        key: "kategori",
        label: `Kategori: ${label}`,
        removeLabel: `${label} kategori filtresini kaldır`,
        patch: { kategori: undefined },
      });
    }

    if (filters.seri) {
      const seriesLabel = filters.seri === "graphic" ? "Baskılı" : "Düz (Basic)";
      chips.push({
        key: "seri",
        label: `Seri: ${seriesLabel}`,
        removeLabel: `${seriesLabel} seri filtresini kaldır`,
        patch: { seri: undefined },
      });
    }

    if (filters.beden) {
      chips.push({
        key: "beden",
        label: `Beden: ${filters.beden}`,
        removeLabel: `${filters.beden} beden filtresini kaldır`,
        patch: { beden: undefined },
      });
    }

    if (filters.renk) {
      const colorLabel = COLOR_META[filters.renk].label;
      chips.push({
        key: "renk",
        label: `Renk: ${colorLabel}`,
        removeLabel: `${colorLabel} renk filtresini kaldır`,
        patch: { renk: undefined },
      });
    }

    if (filters.fit) {
      chips.push({
        key: "fit",
        label: `Kalıp: ${filters.fit}`,
        removeLabel: `${filters.fit} kalıp filtresini kaldır`,
        patch: { fit: undefined },
      });
    }

    if (filters.q.trim()) {
      const term = filters.q.trim();
      chips.push({
        key: "q",
        label: `Arama: “${term}”`,
        removeLabel: `${term} arama filtresini kaldır`,
        patch: { q: "" },
      });
    }

    return chips;
  }, [filters]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      {/* Header */}
      <div className="border-b border-hairline pb-6">
        <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase">
          KORA Koleksiyonu
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-[clamp(2rem,1.4rem+2.2vw,3.25rem)] leading-[1.06] font-medium tracking-[-0.025em] text-ink">
              {activeCategoryMeta ? activeCategoryMeta.label : "Mağaza"}
            </h1>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-secondary">
              {activeCategoryMeta
                ? activeCategoryMeta.description
                : "280–300 GSM baskılı ve basic tişörtler, 460–520 GSM hoodie ve sweatshirtler, twill ceketler ve kumaş pantolonlar."}
            </p>
          </div>

          <p
            aria-live="polite"
            aria-atomic="true"
            className="shrink-0 font-mono text-xs font-medium text-ink-secondary tabular-nums"
          >
            {filteredProducts.length} ürün listeleniyor
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Desktop Sticky Sidebar */}
        <aside
          aria-label="Ürün filtreleri"
          className="hidden lg:col-span-3 lg:block"
        >
          <div className="sticky top-24">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-sm font-medium text-ink">
                Filtreler
              </h2>
              {filtersActive ? (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-xs font-medium text-ink-secondary underline underline-offset-4 transition-colors hover:text-ink"
                >
                  Tümünü Temizle
                </button>
              ) : null}
            </div>

            <FilterControls
              filters={filters}
              idPrefix="desktop"
              onChange={handlePatchFilters}
            />
          </div>
        </aside>

        {/* Main Toolbar + Results */}
        <div className="lg:col-span-9">
          {/* Search, Mobile Filter Trigger & Sort */}
          <div className="flex flex-col gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
            <search
              aria-label="Katalogda ara"
              className="w-full sm:max-w-sm"
            >
              <form onSubmit={handleSearchSubmit} className="relative">
                <label htmlFor="catalog-search-input" className="visually-hidden">
                  Ürün, gramaj veya renk ara
                </label>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-secondary"
                />
                <input
                  id="catalog-search-input"
                  type="search"
                  value={searchDraft}
                  onChange={handleSearchChange}
                  placeholder="Ürün, GSM veya renk ara…"
                  autoComplete="off"
                  enterKeyHint="search"
                  className="w-full rounded-[2px] border border-border-control bg-elevated pr-11 pl-10 text-sm text-ink placeholder:text-ink-muted"
                />
                {searchDraft ? (
                  <button
                    type="button"
                    onClick={() => handlePatchFilters({ q: "" })}
                    aria-label="Aramayı temizle"
                    className="absolute top-1/2 right-1 inline-flex min-h-10 min-w-10 -translate-y-1/2 items-center justify-center rounded-[2px] text-ink-secondary transition-colors hover:text-ink"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </form>
            </search>

            <div className="flex items-end gap-2.5 sm:shrink-0">
              <button
                type="button"
                onClick={openCatalogFilter}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[2px] border border-border-control bg-elevated px-4 text-sm font-medium text-ink transition-colors hover:border-ink sm:flex-none lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Filtrele</span>
                {activeFilterCount > 0 ? (
                  <span className="inline-flex min-w-5 items-center justify-center rounded-[2px] bg-ink px-1.5 py-0.5 font-mono text-[0.6875rem] leading-none text-elevated tabular-nums">
                    {activeFilterCount}
                  </span>
                ) : null}
              </button>

              <div className="flex flex-1 flex-col gap-1 sm:flex-none">
                <label htmlFor="catalog-sort" className="visually-hidden">
                  Sıralama
                </label>
                <select
                  id="catalog-sort"
                  value={filters.siralama}
                  onChange={handleSortChange}
                  className="w-full rounded-[2px] border border-border-control bg-elevated px-3 pr-8 text-sm text-ink sm:w-52"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Active Filter Chips */}
          {activeChips.length > 0 ? (
            <div
              className="mt-4 flex flex-wrap items-center gap-2"
              aria-label="Etkin filtreler"
            >
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => handlePatchFilters(chip.patch)}
                  aria-label={chip.removeLabel}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-[2px] border border-border-control bg-surface px-2.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-elevated"
                >
                  <span>{chip.label}</span>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ))}

              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex min-h-9 items-center px-2 text-xs font-medium text-ink-secondary underline underline-offset-4 transition-colors hover:text-ink"
              >
                Tümünü Temizle
              </button>
            </div>
          ) : null}

          {/* Product Grid or Empty State */}
          {filteredProducts.length > 0 ? (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 xl:grid-cols-3">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  priority={index === 0}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-hairline bg-surface px-6 py-14 text-center">
              <p className="font-mono text-xs font-medium text-ink-secondary uppercase">
                0 Sonuç
              </p>
              <h2 className="mt-2 font-display text-xl font-medium text-ink">
                Seçtiğiniz filtrelere uyan ürün bulunamadı.
              </h2>
              <p className="mx-auto mt-2 max-w-[46ch] text-sm leading-relaxed text-ink-secondary">
                Arama terimini değiştirebilir veya aktif filtreleri sıfırlayarak
                tüm {PRODUCTS.length} parçalık koleksiyonu görüntüleyebilirsiniz.
              </p>
              <button
                type="button"
                onClick={handleResetAll}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-[2px] bg-ink px-6 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth"
              >
                Filtreleri Sıfırla
              </button>
            </div>
          )}
        </div>
      </div>

      <CatalogFilterDrawer
        filters={filters}
        resultCount={filteredProducts.length}
        hasFilters={filtersActive}
        onChange={handlePatchFilters}
        onReset={handleResetFilters}
      />
    </div>
  );
}
