"use client";

import {
  ALL_FITS,
  ALL_SIZES,
  CATEGORIES,
  COLOR_META,
  PRODUCTS,
  type CategorySlug,
  type ColorToken,
  type ProductSeries,
} from "@/lib/catalog";
import type { CatalogFilterState } from "@/lib/filters";

const CATEGORY_COUNTS: Record<CategorySlug, number> = PRODUCTS.reduce(
  (counts, product) => {
    counts[product.category] = (counts[product.category] ?? 0) + 1;
    return counts;
  },
  {} as Record<CategorySlug, number>
);

const SERIES_COUNTS: Record<ProductSeries, number> = PRODUCTS.reduce(
  (counts, product) => {
    counts[product.series] = (counts[product.series] ?? 0) + 1;
    return counts;
  },
  { basic: 0, graphic: 0 } as Record<ProductSeries, number>
);

const SERIES_OPTIONS: ReadonlyArray<{ value: ProductSeries; label: string }> = [
  { value: "basic", label: "Düz (Basic)" },
  { value: "graphic", label: "Baskılı" },
];

const COLOR_TOKENS = Object.keys(COLOR_META) as ColorToken[];

export interface FilterControlsProps {
  filters: CatalogFilterState;
  idPrefix: string;
  onChange: (patch: Partial<CatalogFilterState>) => void;
}

export function getActiveFilterCount(filters: CatalogFilterState): number {
  let count = 0;
  if (filters.kategori) count += 1;
  if (filters.seri) count += 1;
  if (filters.beden) count += 1;
  if (filters.renk) count += 1;
  if (filters.fit) count += 1;
  if (filters.q.trim()) count += 1;
  return count;
}

export function FilterControls({
  filters,
  idPrefix,
  onChange,
}: FilterControlsProps) {
  return (
    <div className="space-y-6">
      {/* Category */}
      <fieldset aria-labelledby={`${idPrefix}-category-legend`}>
        <legend
          id={`${idPrefix}-category-legend`}
          className="mb-3 font-mono text-xs font-medium tracking-[0.1em] text-ink-secondary uppercase"
        >
          Kategori
        </legend>
        <div className="flex flex-col border-t border-hairline">
          <button
            type="button"
            aria-pressed={!filters.kategori}
            onClick={() => onChange({ kategori: undefined })}
            className={`flex min-h-11 items-center justify-between border-b border-hairline px-2 text-left text-sm transition-colors ${
              !filters.kategori
                ? "bg-surface font-medium text-ink"
                : "text-ink-secondary hover:bg-surface/60 hover:text-ink"
            }`}
          >
            <span>Tümü</span>
            <span className="font-mono text-xs tabular-nums text-ink-secondary">
              {PRODUCTS.length}
            </span>
          </button>

          {CATEGORIES.map((category) => {
            const active = filters.kategori === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onChange({
                    kategori: active ? undefined : category.slug,
                  })
                }
                className={`flex min-h-11 items-center justify-between border-b border-hairline px-2 text-left text-sm transition-colors ${
                  active
                    ? "bg-surface font-medium text-ink"
                    : "text-ink-secondary hover:bg-surface/60 hover:text-ink"
                }`}
              >
                <span>{category.shortLabel}</span>
                <span className="font-mono text-xs tabular-nums text-ink-secondary">
                  {CATEGORY_COUNTS[category.slug] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Series (Basic / Graphic) */}
      <fieldset aria-labelledby={`${idPrefix}-series-legend`}>
        <legend
          id={`${idPrefix}-series-legend`}
          className="mb-3 font-mono text-xs font-medium tracking-[0.1em] text-ink-secondary uppercase"
        >
          Seri
        </legend>
        <div className="flex flex-col border-t border-hairline">
          <button
            type="button"
            aria-pressed={!filters.seri}
            onClick={() => onChange({ seri: undefined })}
            className={`flex min-h-11 items-center justify-between border-b border-hairline px-2 text-left text-sm transition-colors ${
              !filters.seri
                ? "bg-surface font-medium text-ink"
                : "text-ink-secondary hover:bg-surface/60 hover:text-ink"
            }`}
          >
            <span>Tümü</span>
            <span className="font-mono text-xs tabular-nums text-ink-secondary">
              {PRODUCTS.length}
            </span>
          </button>

          {SERIES_OPTIONS.map((option) => {
            const active = filters.seri === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onChange({
                    seri: active ? undefined : option.value,
                  })
                }
                className={`flex min-h-11 items-center justify-between border-b border-hairline px-2 text-left text-sm transition-colors ${
                  active
                    ? "bg-surface font-medium text-ink"
                    : "text-ink-secondary hover:bg-surface/60 hover:text-ink"
                }`}
              >
                <span>{option.label}</span>
                <span className="font-mono text-xs tabular-nums text-ink-secondary">
                  {SERIES_COUNTS[option.value]}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Size */}
      <fieldset aria-labelledby={`${idPrefix}-size-legend`}>
        <legend
          id={`${idPrefix}-size-legend`}
          className="mb-3 font-mono text-xs font-medium tracking-[0.1em] text-ink-secondary uppercase"
        >
          Beden
        </legend>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((size) => {
            const active = filters.beden === size;
            return (
              <button
                key={size}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onChange({
                    beden: active ? undefined : size,
                  })
                }
                className={`min-h-11 min-w-12 rounded-[2px] border px-3 font-mono text-xs transition-colors ${
                  active
                    ? "border-ink bg-ink text-elevated"
                    : "border-border-control bg-elevated text-ink hover:border-ink"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Color */}
      <fieldset aria-labelledby={`${idPrefix}-color-legend`}>
        <legend
          id={`${idPrefix}-color-legend`}
          className="mb-3 font-mono text-xs font-medium tracking-[0.1em] text-ink-secondary uppercase"
        >
          Renk
        </legend>
        <div className="grid grid-cols-2 gap-2">
          {COLOR_TOKENS.map((token) => {
            const meta = COLOR_META[token];
            const active = filters.renk === token;
            return (
              <button
                key={token}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onChange({
                    renk: active ? undefined : token,
                  })
                }
                className={`inline-flex min-h-11 items-center gap-2 rounded-[2px] border px-2.5 text-left text-xs transition-colors ${
                  active
                    ? "border-ink bg-surface font-medium text-ink ring-1 ring-ink"
                    : "border-hairline bg-elevated text-ink-secondary hover:border-border-control hover:text-ink"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-3.5 w-3.5 shrink-0 rounded-[1px] ${
                    meta.needsBorder ? "border border-border-control" : ""
                  }`}
                  style={{ backgroundColor: meta.hex }}
                />
                <span className="truncate">{meta.label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Fit */}
      <fieldset aria-labelledby={`${idPrefix}-fit-legend`}>
        <legend
          id={`${idPrefix}-fit-legend`}
          className="mb-3 font-mono text-xs font-medium tracking-[0.1em] text-ink-secondary uppercase"
        >
          Kalıp
        </legend>
        <div className="flex flex-wrap gap-2">
          {ALL_FITS.map((fit) => {
            const active = filters.fit === fit;
            return (
              <button
                key={fit}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onChange({
                    fit: active ? undefined : fit,
                  })
                }
                className={`min-h-11 rounded-[2px] border px-3 text-xs font-medium transition-colors ${
                  active
                    ? "border-ink bg-ink text-elevated"
                    : "border-border-control bg-elevated text-ink hover:border-ink"
                }`}
              >
                {fit}
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
