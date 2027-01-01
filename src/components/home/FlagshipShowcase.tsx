import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/catalog";
import { formatTRY } from "@/lib/format";

const FLAGSHIP_SLUGS = [
  "kemik-480-oversize-hoodie",
  "siyah-520-heavy-hoodie",
  "antrasit-300-yikamali-tee",
  "siyah-500-zip-hoodie",
] as const;

export function FlagshipShowcase() {
  const flagshipProducts = FLAGSHIP_SLUGS.map((slug) =>
    PRODUCTS.find((product) => product.slug === slug)
  ).filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <section
      id="imza-parcalar"
      aria-labelledby="flagship-heading"
      className="border-b border-hairline bg-canvas"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-ink-secondary uppercase">
              04 / İmza Parçalar
            </p>
            <h2
              id="flagship-heading"
              className="mt-2 font-display text-[clamp(1.875rem,1.4rem+1.8vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.025em] text-ink"
            >
              Stüdyodan dört temel form.
            </h2>
          </div>

          <Link
            href="/magaza"
            className="inline-flex min-h-11 items-center gap-1.5 self-start border-b border-border-control pb-0.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:text-accent-earth sm:self-auto"
          >
            <span className="tabular-nums">
              Tüm Koleksiyon ({PRODUCTS.length})
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {flagshipProducts.map((product) => (
            <Link
              key={product.slug}
              href={`/urun/${product.slug}`}
              className="group flex flex-col border border-hairline bg-canvas transition-colors hover:border-border-control"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-photo-bg">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1023px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-1.5 p-4">
                <p className="font-mono text-xs text-ink-muted tabular-nums">
                  {product.gsmLabel}
                </p>
                <h3 className="font-display text-base font-medium text-ink transition-colors group-hover:text-accent-earth">
                  {product.name}
                </h3>
                <p className="mt-auto pt-2 font-mono text-sm font-medium text-ink tabular-nums">
                  {formatTRY(product.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
