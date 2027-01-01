import {
  ALL_FITS,
  ALL_SIZES,
  CATEGORIES,
  COLOR_META,
  getCategoryBySlug,
  getVariantStock,
  type CategorySlug,
  type ColorToken,
  type FitType,
  type Product,
  type ProductSeries,
  type SizeLabel,
} from "./catalog";
import { foldTurkish } from "./format";

export type SortOption =
  | "one-cikan"
  | "fiyat-artan"
  | "fiyat-azalan"
  | "gsm-azalan"
  | "yeni";

export interface SortOptionMeta {
  value: SortOption;
  label: string;
}

export interface CatalogFilterState {
  kategori?: CategorySlug;
  seri?: ProductSeries;
  beden?: SizeLabel;
  renk?: ColorToken;
  fit?: FitType;
  siralama: SortOption;
  q: string;
}

export const DEFAULT_SORT: SortOption = "one-cikan";

export const SORT_OPTIONS: readonly SortOptionMeta[] = [
  { value: "one-cikan", label: "Öne Çıkanlar" },
  { value: "fiyat-artan", label: "Fiyat: Düşükten Yükseğe" },
  { value: "fiyat-azalan", label: "Fiyat: Yüksekten Düşüğe" },
  { value: "gsm-azalan", label: "Gramaj: En Ağır" },
  { value: "yeni", label: "En Yeniler" },
];

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.slug));
const VALID_SERIES = new Set<string>(["basic", "graphic"]);
const VALID_SIZES = new Set<string>(ALL_SIZES);
const VALID_COLORS = new Set<string>(Object.keys(COLOR_META));
const VALID_FITS = new Set<string>(ALL_FITS);
const VALID_SORTS = new Set<string>(SORT_OPTIONS.map((o) => o.value));

type RawSearchParams =
  | URLSearchParams
  | Record<string, string | string[] | undefined>;

function readParam(input: RawSearchParams, key: string): string | undefined {
  if (input instanceof URLSearchParams) {
    const value = input.get(key);
    return value === null ? undefined : value;
  }

  const raw = input[key];
  if (Array.isArray(raw)) {
    return raw[0];
  }
  return raw;
}

export function parseCatalogFilters(input: RawSearchParams): CatalogFilterState {
  const rawCategory = readParam(input, "kategori")?.trim();
  const rawSeries = readParam(input, "seri")?.trim();
  const rawSize = readParam(input, "beden")?.trim();
  const rawColor = readParam(input, "renk")?.trim();
  const rawFit = readParam(input, "fit")?.trim();
  const rawSort = readParam(input, "siralama")?.trim();
  const rawQuery = readParam(input, "q") ?? "";

  return {
    kategori:
      rawCategory && VALID_CATEGORIES.has(rawCategory)
        ? (rawCategory as CategorySlug)
        : undefined,
    seri:
      rawSeries && VALID_SERIES.has(rawSeries)
        ? (rawSeries as ProductSeries)
        : undefined,
    beden:
      rawSize && VALID_SIZES.has(rawSize) ? (rawSize as SizeLabel) : undefined,
    renk:
      rawColor && VALID_COLORS.has(rawColor)
        ? (rawColor as ColorToken)
        : undefined,
    fit: rawFit && VALID_FITS.has(rawFit) ? (rawFit as FitType) : undefined,
    siralama:
      rawSort && VALID_SORTS.has(rawSort)
        ? (rawSort as SortOption)
        : DEFAULT_SORT,
    q: rawQuery.trim(),
  };
}

export function serializeCatalogFilters(filters: CatalogFilterState): string {
  const params = new URLSearchParams();

  const entries: Array<[string, string | undefined]> = [
    ["beden", filters.beden],
    ["fit", filters.fit],
    ["kategori", filters.kategori],
    ["q", filters.q.trim() || undefined],
    ["renk", filters.renk],
    ["seri", filters.seri],
    [
      "siralama",
      filters.siralama && filters.siralama !== DEFAULT_SORT
        ? filters.siralama
        : undefined,
    ],
  ];

  for (const [key, value] of entries) {
    if (value) {
      params.set(key, value);
    }
  }

  return params.toString();
}

function buildSearchHaystack(product: Product): string {
  const category = getCategoryBySlug(product.category);
  const seriesTerms =
    product.series === "graphic" ? "baskili grafik desen" : "duz basic sade";
  return foldTurkish(
    [
      product.name,
      product.description,
      product.sku,
      product.category,
      category?.label ?? "",
      category?.shortLabel ?? "",
      product.color,
      product.colorLabel,
      product.fit,
      product.fabricLabel,
      product.gsmLabel,
      seriesTerms,
      product.printTitle ?? "",
    ].join(" ")
  );
}

export function filterAndSortProducts(
  products: readonly Product[],
  filters: CatalogFilterState
): Product[] {
  const foldedQuery = foldTurkish(filters.q);
  const queryTokens = foldedQuery ? foldedQuery.split(/\s+/).filter(Boolean) : [];

  const filtered = products.filter((product) => {
    if (filters.kategori && product.category !== filters.kategori) {
      return false;
    }

    if (filters.seri && product.series !== filters.seri) {
      return false;
    }

    if (filters.beden && getVariantStock(product, filters.beden) <= 0) {
      return false;
    }

    if (filters.renk && product.color !== filters.renk) {
      return false;
    }

    if (filters.fit && product.fit !== filters.fit) {
      return false;
    }

    if (queryTokens.length > 0) {
      const haystack = buildSearchHaystack(product);
      if (!queryTokens.every((token) => haystack.includes(token))) {
        return false;
      }
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.siralama) {
      case "fiyat-artan":
        return a.price - b.price || a.featuredOrder - b.featuredOrder;
      case "fiyat-azalan":
        return b.price - a.price || a.featuredOrder - b.featuredOrder;
      case "gsm-azalan":
        return b.gsmValue - a.gsmValue || a.featuredOrder - b.featuredOrder;
      case "yeni":
        return b.releaseOrder - a.releaseOrder || a.featuredOrder - b.featuredOrder;
      case "one-cikan":
      default:
        if (a.featured !== b.featured) {
          return a.featured ? -1 : 1;
        }
        return a.featuredOrder - b.featuredOrder || b.releaseOrder - a.releaseOrder;
    }
  });
}

export function hasActiveFilters(filters: CatalogFilterState): boolean {
  return Boolean(
    filters.kategori ||
      filters.seri ||
      filters.beden ||
      filters.renk ||
      filters.fit ||
      filters.q.trim()
  );
}
