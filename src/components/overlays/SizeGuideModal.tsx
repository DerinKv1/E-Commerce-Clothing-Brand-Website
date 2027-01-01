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

interface AccessoryMeasurementRow {
  name: string;
  size: string;
  dimensions: string;
  note: string;
}

const APPAREL_TABLES: Record<
  Exclude<CategorySlug, "aksesuar">,
  {
    fitSummary: string;
    rows: readonly ApparelMeasurementRow[];
  }
> = {
  "t-shirt": {
    fitSummary:
      "280–300 GSM ağır jarse · Boxy, Relaxed ve Oversize kalıplarda düşen omuz ve tok yaka ribanası.",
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
};

const ACCESSORY_ROWS: readonly AccessoryMeasurementRow[] = [
  {
    name: "Washed Twill 6-Panel Cap",
    size: "Tek Beden",
    dimensions: "55–61 cm",
    note: "Metal arka toka ile ayarlanabilir",
  },
  {
    name: "Heavy 16oz Canvas Studio Tote",
    size: "Tek Beden",
    dimensions: "42 × 38 × 12 cm",
    note: "Körüklü taban ve güçlendirilmiş omuz askısı",
  },
];

export function SizeGuideModal() {
  const { activeOverlay, sizeGuideCategory, closeOverlay } = useOverlay();
  const [selectedCategory, setSelectedCategory] =
    useState<CategorySlug>("t-shirt");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const isOpen = activeOverlay === "size-guide";

  useEffect(() => {
    if (isOpen) {
      setSelectedCategory(sizeGuideCategory ?? "t-shirt");
    }
  }, [isOpen, sizeGuideCategory]);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % CATEGORIES.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + CATEGORIES.length) % CATEGORIES.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = CATEGORIES.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextCategory = CATEGORIES[nextIndex];
      setSelectedCategory(nextCategory.slug);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const activeCategoryMeta = CATEGORIES.find(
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
        {CATEGORIES.map((category, index) => {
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
          {selectedCategory === "aksesuar"
            ? "Aksesuar parçaları tek beden olarak üretilir ve günlük kullanıma uygun ölçülere sahiptir."
            : APPAREL_TABLES[selectedCategory].fitSummary}
        </p>

        <div className="mt-4 overflow-x-auto border border-hairline">
          {selectedCategory === "aksesuar" ? (
            <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
              <thead className="border-b border-hairline bg-surface">
                <tr>
                  <th
                    scope="col"
                    className="px-3.5 py-2.5 font-medium text-ink"
                  >
                    Ürün
                  </th>
                  <th
                    scope="col"
                    className="px-3.5 py-2.5 font-medium text-ink"
                  >
                    Beden
                  </th>
                  <th
                    scope="col"
                    className="px-3.5 py-2.5 font-medium text-ink"
                  >
                    Ölçü
                  </th>
                  <th
                    scope="col"
                    className="px-3.5 py-2.5 font-medium text-ink"
                  >
                    Not
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline bg-elevated">
                {ACCESSORY_ROWS.map((row) => (
                  <tr key={row.name}>
                    <th
                      scope="row"
                      className="px-3.5 py-3 font-medium text-ink"
                    >
                      {row.name}
                    </th>
                    <td className="px-3.5 py-3 text-ink-secondary whitespace-nowrap">
                      {row.size}
                    </td>
                    <td className="px-3.5 py-3 font-mono text-ink tabular-nums whitespace-nowrap">
                      {row.dimensions}
                    </td>
                    <td className="px-3.5 py-3 text-ink-secondary">
                      {row.note}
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
                {APPAREL_TABLES[selectedCategory].rows.map((row) => (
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
          {selectedCategory !== "aksesuar" ? (
            <p className="text-ink-muted">
              {activeCategoryMeta?.shortLabel} kalıpları günlük rahat hacimlidir;
              daha yakın bir duruş için bir beden küçük tercih edebilirsiniz.
            </p>
          ) : null}
        </div>
      </div>
    </NativeDialog>
  );
}
