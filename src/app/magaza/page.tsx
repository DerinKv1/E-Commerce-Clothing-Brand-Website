import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CatalogClient } from "@/components/catalog/CatalogClient";
import { PRODUCTS } from "@/lib/catalog";
import { buildOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mağaza",
  description:
    "KORA ağır gramajlı koleksiyonu: 280–300 GSM baskılı ve basic tişörtler, 460–520 GSM hoodie ve sweatshirtler, twill ceketler ve dokuma kumaş pantolonlar.",
  alternates: {
    canonical: "/magaza",
  },
  openGraph: buildOpenGraph({
    title: "Mağaza — KORA",
    description:
      "Kategori, seri, beden, renk ve kalıba göre filtreleyin; 25 parçalık KORA ağır gramajlı günlük giyim koleksiyonunu inceleyin.",
  }),
};

function CatalogFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="border-b border-hairline pb-6">
        <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase">
          KORA Koleksiyon
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-[clamp(2rem,1.4rem+2.2vw,3.25rem)] leading-[1.06] font-medium tracking-[-0.025em] text-ink">
              Mağaza
            </h1>
            <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-ink-secondary">
              280–300 GSM baskılı ve basic tişörtler, 460–520 GSM hoodie ve
              sweatshirtler, twill ceketler ve dokuma kumaş pantolonlar.
            </p>
          </div>
          <p className="font-mono text-xs text-ink-secondary tabular-nums">
            {PRODUCTS.length} parça
          </p>
        </div>
      </div>

      <ul
        aria-label="Katalog ürünleri"
        className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
      >
        {PRODUCTS.map((product) => (
          <li key={product.slug} className="border border-hairline bg-surface p-4">
            <Link
              href={`/urun/${product.slug}`}
              className="font-display text-sm font-medium text-ink underline-offset-4 hover:underline"
            >
              {product.name}
            </Link>
            <p className="mt-1 font-mono text-xs text-ink-secondary tabular-nums">
              {product.gsmLabel}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MagazaPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <CatalogClient />
    </Suspense>
  );
}
