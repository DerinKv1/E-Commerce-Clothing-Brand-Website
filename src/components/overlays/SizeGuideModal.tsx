"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import { useOverlay } from "@/components/providers/OverlayProvider";
import { NativeDialog } from "@/components/ui/NativeDialog";
import { CATEGORIES, type CategorySlug } from "@/lib/catalog";

interface ApparelMeasurementRow {
  size: "XS" | "S" | "M" | "L" | "XL";
  chest: number;
  length: number;
  shoulder: number;
}

interface TrouserMeasurementRow {
  size: "XS" | "S" | "M" | "L" | "XL";
  waist: number;
  inseam: number;
  hem: number;
}

const TOP_TABLES: Record<
  Exclude<CategorySlug, "pantolon">,
  {
    fitSummary: string;
    rows: readonly ApparelMeasurementRow[];
  }
> = {
  tisort: {
    fitSummary:
      "280–300 GSM baskılı ağır süprem · Boxy, Relaxed ve Oversize kalıplarda düşen omuz ve tok yaka ribanası.",
    rows: [
      { size: "XS", chest: 54, length: 67, shoulder: 50 },
      { size: "S", chest: 57, length: 69, shoulder: 52 },
      { size: "M", chest: 60, length: 72, shoulder: 54 },
      { size: "L", chest: 63, length: 74, shoulder: 56 },
      { size: "XL", chest: 66, length: 77, shoulder: 58 },
    ],
  },
  "basic-tisort": {
    fitSummary:
      "280–300 GSM baskısız ağır süprem · Günlük katmanlamaya uygun tok yaka ve dengeli gövde boyu.",
    rows: [
      { size: "XS", chest: 54, length: 67, shoulder: 50 },
      { size: "S", chest: 57, length: 69, shoulder: 52 },
      { size: "M", chest: 60, length: 72, shoulder: 54 },
      { size: "L", chest: 63, length: 74, shoulder: 56 },
      { size: "XL", chest: 66, length: 77, shoulder: 58 },
    ],
  },
  hoodie: {
    fitSummary:
      "460–520 GSM üç iplik French Terry · Oversize ve Boxy formlarda geniş göğüs hacmi ve toplayan etek ribanası.",
    rows: [
      { size: "XS", chest: 59, length: 66, shoulder: 56 },
      { size: "S", chest: 62, length: 68, shoulder: 58 },
      { size: "M", chest: 65, length: 71, shoulder: 60 },
      { size: "L", chest: 68, length: 73, shoulder: 62 },
      { size: "XL", chest: 71, length: 76, shoulder: 64 },
    ],
  },
  sweatshirt: {
    fitSummary:
      "460–480 GSM üç iplik French Terry · Tok bisiklet yaka, dengeli gövde boyu ve rahat hareket alanı.",
    rows: [
      { size: "XS", chest: 58, length: 65, shoulder: 55 },
      { size: "S", chest: 61, length: 67, shoulder: 57 },
      { size: "M", chest: 64, length: 70, shoulder: 59 },
      { size: "L", chest: 67, length: 72, shoulder: 61 },
      { size: "XL", chest: 70, length: 75, shoulder: 63 },
    ],
  },
  "zip-hoodie": {
    fitSummary:
      "480–500 GSM ağır örme · Katmanlamaya uygun tam boy metal fermuarlı geniş siluet.",
    rows: [
      { size: "XS", chest: 59, length: 65, shoulder: 56 },
      { size: "S", chest: 62, length: 67, shoulder: 58 },
      { size: "M", chest: 65, length: 70, shoulder: 60 },
      { size: "L", chest: 68, length: 72, shoulder: 62 },
      { size: "XL", chest: 71, length: 74, shoulder: 64 },
    ],
  },
  ceket: {
    fitSummary:
      "340–420 GSM ağır dokuma twill ve mat teknik kabuk · Kalın hoodie üzerine rahat oturan geniş omuz ve kol evi.",
    rows: [
      { size: "XS", chest: 58, length: 67, shoulder: 52 },
      { size: "S", chest: 61, length: 69, shoulder: 54 },
      { size: "M", chest: 64, length: 72, shoulder: 56 },
      { size: "L", chest: 67, length: 74, shoulder: 58 },
      { size: "XL", chest: 70, length: 76, shoulder: 60 },
    ],
  },
};

const TROUSER_TABLE: {
  fitSummary: string;
  rows: readonly TrouserMeasurementRow[];
} = {
  fitSummary:
    "340–380 GSM dokuma kumaş pantolonlar (kot değildir) · Straight pileli ve Baggy gabardin kesimler.",
  rows: [
    { size: "XS", waist: 37, inseam: 74, hem: 22 },
    { size: "S", waist: 39, inseam: 76, hem: 23 },
    { size: "M", waist: 41, inseam: 78, hem: 24 },
    { size: "L", waist: 44, inseam: 80, hem: 25 },
    { size: "XL", waist: 47, inseam: 81, hem: 26 },
  ],
};

export function SizeGuideModal() {
  const { activeOverlay, sizeGuideCategory, closeOverlay } = useOverlay();
  const [selectedCategory, setSelectedCategory] =
    useState<CategorySlug>("tisort");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const isOpen = activeOverlay === "size-guide";

  useEffect(() => {
    if (isOpen) {
      setSelectedCategory(sizeGuideCategory ?? "tisort");
    }
  }, [isOpen, sizeGuideCategory]);

  const visibleCategories = CATEGORIES.filter(
    (category) => category.slug !== "pantolon"
  );

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % visibleCategories.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + visibleCategories.length) % visibleCategories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = visibleCategories.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextCategory = visibleCategories[nextIndex];
      setSelectedCategory(nextCategory.slug);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const activeCategoryMeta = visibleCategories.find(
    (category) => category.slug === selectedCategory
  );

  return (
    <NativeDialog
      open={isOpen}
      onClose={closeOverlay}
      variant="modal-center"
      labelledBy="size-guide-title"
      className="bg-elevated"
    >
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
        <h2
          id="size-guide-title"
          className="font-display text-lg font-semibold tracking-tight text-ink"
        >
          Beden Rehberi
        </h2>
        <button
          type="button"
          autoFocus
          onClick={closeOverlay}
          aria-label="Kapat"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[2px] text-ink transition-colors hover:bg-surface"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Kategori beden tabloları"
        className="flex overflow-x-auto border-b border-hairline bg-canvas px-5"
      >
        {visibleCategories.map((category, index) => {
          const isActive = category.slug === selectedCategory;
          return (
            <button
              key={category.slug}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`size-tab-${category.slug}`}
              aria-selected={isActive}
              aria-controls="size-guide-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setSelectedCategory(category.slug)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`min-h-11 shrink-0 border-b-2 px-3.5 text-sm font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? "border-ink text-ink"
                  : "border-transparent text-ink-secondary hover:text-ink"
              }`}
            >
              {category.shortLabel}
            </button>
          );
        })}
      </div>

      <div
        id="size-guide-panel"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`size-tab-${selectedCategory}`}
        className="max-h-[65svh] flex-1 overflow-y-auto px-5 py-5"
      >
        <p className="text-sm text-ink-secondary">
          {selectedCategory === "pantolon"
            ? TROUSER_TABLE.fitSummary
            : TOP_TABLES[selectedCategory].fitSummary}
        </p>

        <div className="mt-4 overflow-x-auto border border-hairline">
          {selectedCategory === "pantolon" ? (
            <table className="w-full min-w-[22rem] border-collapse text-left text-sm">
              <thead className="border-b border-hairline bg-surface">
                <tr>
                  <th
                    scope="col"
                    className="px-4 py-2.5 font-medium text-ink"
                  >
                    Beden
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2.5 font-medium text-ink"
                  >
                    Bel (cm)
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2.5 font-medium text-ink"
                  >
                    İç Boy (cm)
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2.5 font-medium text-ink"
                  >
                    Paça (cm)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline bg-elevated">
                {TROUSER_TABLE.rows.map((row) => (
                  <tr key={row.size}>
                    <th
                      scope="row"
                      className="px-4 py-3 font-mono font-medium text-ink"
                    >
                      {row.size}
                    </th>
                    <td className="px-4 py-3 font-mono text-ink-secondary tabular-nums">
                      {row.waist}
                    </td>
                    <td className="px-4 py-3 font-mono text-ink-secondary tabular-nums">
                      {row.inseam}
                    </td>
                    <td className="px-4 py-3 font-mono text-ink-secondary tabular-nums">
                      {row.hem}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full min-w-[22rem] border-collapse text-left text-sm">
              <thead className="border-b border-hairline bg-surface">
                <tr>
                  <th
                    scope="col"
                    className="px-4 py-2.5 font-medium text-ink"
                  >
                    Beden
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2.5 font-medium text-ink"
                  >
                    Göğüs (cm)
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2.5 font-medium text-ink"
                  >
                    Boy (cm)
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2.5 font-medium text-ink"
                  >
                    Omuz (cm)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline bg-elevated">
                {TOP_TABLES[selectedCategory].rows.map((row) => (
                  <tr key={row.size}>
                    <th
                      scope="row"
                      className="px-4 py-3 font-mono font-medium text-ink"
                    >
                      {row.size}
                    </th>
                    <td className="px-4 py-3 font-mono text-ink-secondary tabular-nums">
                      {row.chest}
                    </td>
                    <td className="px-4 py-3 font-mono text-ink-secondary tabular-nums">
                      {row.length}
                    </td>
                    <td className="px-4 py-3 font-mono text-ink-secondary tabular-nums">
                      {row.shoulder}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="mt-4 space-y-1.5 border-t border-hairline pt-3.5 text-xs text-ink-secondary">
          <p>
            Ölçüler düz zemin üzerinde ±1 cm toleransla verilmiştir.
          </p>
          <p className="text-ink-muted">
            {activeCategoryMeta?.shortLabel} kalıpları günlük rahat hacimlidir;
            daha yakın bir duruş için bir beden küçük tercih edebilirsiniz.
          </p>
        </div>
      </div>
    </NativeDialog>
  );
}
