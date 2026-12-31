import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import {
  PRODUCTS,
  getCategoryBySlug,
  getProductBySlug,
  getRelatedProducts,
  getSiblingProducts,
  getTotalStock,
} from "@/lib/catalog";
import { getProductGallery } from "@/lib/lookbook";
import { BRAND_NAME, SITE_URL, buildOpenGraph } from "@/lib/site";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Ürün Bulunamadı",
      description: "Aradığınız ürün KORA koleksiyonunda bulunamadı.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: product.name,
    description: product.description,
    alternates: {
      canonical: `/urun/${product.slug}`,
    },
    openGraph: buildOpenGraph({
      title: `${product.name} — ${BRAND_NAME}`,
      description: product.description,
      images: [
        {
          url: product.image,
          alt: product.imageAlt,
        },
      ],
    }),
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const gallery = getProductGallery(product);
  const siblings = getSiblingProducts(product);
  const related = getRelatedProducts(product, 4);
  const categoryMeta = getCategoryBySlug(product.category);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    image: gallery.map((item) => `${SITE_URL}${item.src}`),
    description: product.description,
    brand: {
      "@type": "Brand",
      name: BRAND_NAME,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "TRY",
      price: product.price,
      availability:
        getTotalStock(product) > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: `${SITE_URL}/urun/${product.slug}`,
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <nav aria-label="Sayfa yolu" className="mb-6 sm:mb-8">
        <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-ink-secondary">
          <li>
            <Link href="/" className="transition-colors hover:text-ink">
              Ana Sayfa
            </Link>
          </li>
          <li aria-hidden="true" className="text-ink-muted">
            /
          </li>
          <li>
            <Link href="/magaza" className="transition-colors hover:text-ink">
              Mağaza
            </Link>
          </li>
          {categoryMeta ? (
            <>
              <li aria-hidden="true" className="text-ink-muted">
                /
              </li>
              <li>
                <Link
                  href={`/magaza?kategori=${categoryMeta.slug}`}
                  className="transition-colors hover:text-ink"
                >
                  {categoryMeta.shortLabel}
                </Link>
              </li>
            </>
          ) : null}
          <li aria-hidden="true" className="text-ink-muted">
            /
          </li>
          <li aria-current="page" className="font-medium text-ink">
            {product.name}
          </li>
        </ol>
      </nav>

      <ProductDetailClient
        product={product}
        gallery={gallery}
        siblings={siblings}
      />

      {related.length > 0 ? (
        <section
          aria-labelledby="related-products-heading"
          className="mt-16 border-t border-hairline pt-12 sm:mt-20 sm:pt-14"
        >
          <div className="flex flex-col gap-2 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase">
                Koleksiyon Eşleşmeleri
              </p>
              <h2
                id="related-products-heading"
                className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl"
              >
                Tamamlayıcı Parçalar
              </h2>
            </div>

            <Link
              href="/magaza"
              className="inline-flex min-h-11 items-center self-start border-b border-border-control pb-0.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:text-accent-earth sm:self-auto"
            >
              Tüm Koleksiyonu Gör
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
