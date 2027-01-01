"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { useOverlay } from "@/components/providers/OverlayProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { BRAND_NAME } from "@/lib/site";

interface NavItem {
  label: string;
  href: string;
  category?: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Mağaza", href: "/magaza" },
  { label: "Baskılı", href: "/magaza?kategori=tisort", category: "tisort" },
  {
    label: "Basic",
    href: "/magaza?kategori=basic-tisort",
    category: "basic-tisort",
  },
  { label: "Hoodie", href: "/magaza?kategori=hoodie", category: "hoodie" },
  { label: "Ceket", href: "/magaza?kategori=ceket", category: "ceket" },
  { label: "Pantolon", href: "/magaza?kategori=pantolon", category: "pantolon" },
  { label: "Lookbook", href: "/lookbook" },
];

function isNavItemActive(
  item: NavItem,
  pathname: string,
  activeCategory: string | null
): boolean {
  if (item.href === "/lookbook") {
    return pathname === "/lookbook";
  }
  if (item.category) {
    return pathname === "/magaza" && activeCategory === item.category;
  }
  return pathname === "/magaza" && !activeCategory;
}

function DesktopNavLinks({
  pathname,
  activeCategory,
}: {
  pathname: string;
  activeCategory: string | null;
}) {
  return (
    <ul className="flex items-center gap-1 lg:gap-2">
      {NAV_ITEMS.map((item) => {
        const active = isNavItemActive(item, pathname, activeCategory);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`inline-flex min-h-11 items-center whitespace-nowrap px-2.5 text-sm transition-colors ${
                active
                  ? "border-b border-ink font-medium text-ink"
                  : "border-b border-transparent text-ink-secondary hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActiveDesktopNav({ pathname }: { pathname: string }) {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("kategori");
  return (
    <DesktopNavLinks pathname={pathname} activeCategory={activeCategory} />
  );
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const { openCart, openMobileMenu, openSearch } = useOverlay();
  const { cartCount, wishlistCount, hydrated } = useStore();

  useEffect(() => {
    if (!isHome) {
      setScrolled(false);
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const displayedCartCount = hydrated ? cartCount : 0;
  const displayedWishlistCount = hydrated ? wishlistCount : 0;

  const headerClassName = isHome
    ? `fixed inset-x-0 top-0 z-30 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-hairline bg-canvas/95 backdrop-blur-sm"
          : "border-transparent bg-transparent"
      }`
    : "sticky top-0 z-30 border-b border-hairline bg-canvas/95 backdrop-blur-sm";

  return (
    <header className={headerClassName} data-header-mode={isHome && !scrolled ? "transparent" : "solid"}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-1">
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Menüyü aç"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[2px] text-ink transition-colors hover:bg-surface lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="inline-flex min-h-11 shrink-0 items-center px-1 font-display text-lg font-semibold tracking-[0.18em] text-ink"
          >
            {BRAND_NAME}
          </Link>
        </div>

        <nav aria-label="Ana menü" className="hidden lg:block">
          <Suspense
            fallback={
              <DesktopNavLinks pathname={pathname} activeCategory={null} />
            }
          >
            <ActiveDesktopNav pathname={pathname} />
          </Suspense>
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Ürün ara"
            aria-keyshortcuts="Control+k Meta+k"
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[2px] px-2 text-ink transition-colors hover:bg-surface sm:px-3"
          >
            <Search className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
            <span className="hidden text-sm text-ink-secondary sm:inline">
              Ara
            </span>
            <kbd className="hidden rounded-[2px] border border-hairline bg-surface px-1.5 py-0.5 font-mono text-xs leading-none text-ink-secondary md:inline-block">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/favoriler"
            aria-current={pathname === "/favoriler" ? "page" : undefined}
            aria-label={
              displayedWishlistCount > 0
                ? `Favoriler (${displayedWishlistCount})`
                : "Favoriler"
            }
            className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-[2px] text-ink transition-colors hover:bg-surface"
          >
            <Heart className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
            {displayedWishlistCount > 0 ? (
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-1 inline-flex min-h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-[2px] bg-ink px-1 font-mono text-xs leading-none font-medium text-elevated tabular-nums"
              >
                {displayedWishlistCount}
              </span>
            ) : null}
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={
              displayedCartCount > 0
                ? `Sepet (${displayedCartCount})`
                : "Sepet"
            }
            className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-[2px] text-ink transition-colors hover:bg-surface"
          >
            <ShoppingBag
              className="h-[1.125rem] w-[1.125rem]"
              aria-hidden="true"
            />
            {displayedCartCount > 0 ? (
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-1 inline-flex min-h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-[2px] bg-ink px-1 font-mono text-xs leading-none font-medium text-elevated tabular-nums"
              >
                {displayedCartCount}
              </span>
            ) : null}
          </button>
        </div>
      </div>
    </header>
  );
}
