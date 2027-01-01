"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CategorySlug } from "@/lib/catalog";

export type OverlayType =
  | "cart"
  | "search"
  | "size-guide"
  | "mobile-menu"
  | "catalog-filter"
  | null;

export interface OverlayContextValue {
  activeOverlay: OverlayType;
  sizeGuideCategory: CategorySlug | null;
  isAnyOverlayOpen: boolean;
  openCart: () => void;
  openSearch: () => void;
  openSizeGuide: (category?: CategorySlug | null) => void;
  openMobileMenu: () => void;
  openCatalogFilter: () => void;
  closeOverlay: () => void;
}

const OverlayContext = createContext<OverlayContextValue | null>(null);

export function OverlayProvider({ children }: { children: React.ReactNode }) {
  const [activeOverlay, setActiveOverlay] = useState<OverlayType>(null);
  const [sizeGuideCategory, setSizeGuideCategory] =
    useState<CategorySlug | null>(null);

  const openCart = useCallback(() => {
    setActiveOverlay("cart");
  }, []);

  const openSearch = useCallback(() => {
    setActiveOverlay("search");
  }, []);

  const openSizeGuide = useCallback((category?: CategorySlug | null) => {
    setSizeGuideCategory(category ?? null);
    setActiveOverlay("size-guide");
  }, []);

  const openMobileMenu = useCallback(() => {
    setActiveOverlay("mobile-menu");
  }, []);

  const openCatalogFilter = useCallback(() => {
    setActiveOverlay("catalog-filter");
  }, []);

  const closeOverlay = useCallback(() => {
    setActiveOverlay(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setActiveOverlay((prev) => (prev === "search" ? null : "search"));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const value = useMemo<OverlayContextValue>(
    () => ({
      activeOverlay,
      sizeGuideCategory,
      isAnyOverlayOpen: activeOverlay !== null,
      openCart,
      openSearch,
      openSizeGuide,
      openMobileMenu,
      openCatalogFilter,
      closeOverlay,
    }),
    [
      activeOverlay,
      closeOverlay,
      openCart,
      openCatalogFilter,
      openMobileMenu,
      openSearch,
      openSizeGuide,
      sizeGuideCategory,
    ]
  );

  return (
    <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>
  );
}

export function useOverlay(): OverlayContextValue {
  const ctx = useContext(OverlayContext);
  if (!ctx) {
    throw new Error("useOverlay must be used within an OverlayProvider");
  }
  return ctx;
}
