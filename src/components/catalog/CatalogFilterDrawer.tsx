"use client";

import { X } from "lucide-react";
import { FilterControls } from "@/components/catalog/FilterControls";
import { useOverlay } from "@/components/providers/OverlayProvider";
import { NativeDialog } from "@/components/ui/NativeDialog";
import type { CatalogFilterState } from "@/lib/filters";

export interface CatalogFilterDrawerProps {
  filters: CatalogFilterState;
  resultCount: number;
  hasFilters: boolean;
  onChange: (patch: Partial<CatalogFilterState>) => void;
  onReset: () => void;
}

export function CatalogFilterDrawer({
  filters,
  resultCount,
  hasFilters,
  onChange,
  onReset,
}: CatalogFilterDrawerProps) {
  const { activeOverlay, closeOverlay } = useOverlay();
  const isOpen = activeOverlay === "catalog-filter";

  return (
    <NativeDialog
      open={isOpen}
      onClose={closeOverlay}
      variant="drawer-end"
      labelledBy="catalog-filter-title"
      className="bg-elevated"
    >
      <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
        <div>
          <h2
            id="catalog-filter-title"
            className="font-display text-lg font-medium text-ink"
          >
            Filtrele
          </h2>
          <p className="mt-0.5 font-mono text-xs text-ink-secondary tabular-nums">
            {resultCount} ürün eşleşiyor
          </p>
        </div>

        <button
          type="button"
          onClick={closeOverlay}
          aria-label="Kapat"
          autoFocus
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[2px] border border-hairline bg-canvas text-ink transition-colors hover:border-ink"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        <FilterControls
          filters={filters}
          idPrefix="drawer"
          onChange={onChange}
        />
      </div>

      <div className="flex gap-2.5 border-t border-hairline bg-canvas px-5 py-4">
        <button
          type="button"
          onClick={onReset}
          disabled={!hasFilters}
          className="inline-flex min-h-12 items-center justify-center rounded-[2px] border border-border-control bg-elevated px-4 text-sm font-medium text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-50"
        >
          Temizle
        </button>

        <button
          type="button"
          onClick={closeOverlay}
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-[2px] bg-ink px-5 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth tabular-nums"
        >
          Ürünleri Göster ({resultCount})
        </button>
      </div>
    </NativeDialog>
  );
}
