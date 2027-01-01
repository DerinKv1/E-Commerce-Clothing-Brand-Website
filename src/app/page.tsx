import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroHeadline } from "@/components/home/HeroHeadline";
import {
  HeroParallaxMedia,
  ScrollReveal,
} from "@/components/motion/EditorialChoreography";
import { ProductCard } from "@/components/product/ProductCard";
import Magnet from "@/components/react-bits/Magnet";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import {
  FEATURED_PRODUCTS,
  HOME_CATEGORIES,
  PRODUCTS,
} from "@/lib/catalog";
import { LOOKBOOK_ENTRIES } from "@/lib/lookbook";
import { BRAND_CITY, BRAND_NAME, BRAND_TAGLINE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const FABRIC_SPECS = [
  {
    src: "/images/details/fabric-jersey-280gsm.png",
    alt: "280–300 GSM ağır penye süprem pamuklu örme kumaş makro dokusu",
    weight: "280–300 GSM",
    title: "Penye Süprem",
    description:
      "Sık örülmüş mat yüzey, tok yaka ribanası ve yıkama sonrası formunu koruyan dengeli gramaj. Tişört koleksiyonunun temel yapısı.",
    href: "/magaza?kategori=t-shirt",
    linkLabel: "Tişörtleri İncele",
  },
  {
    src: "/images/details/fabric-terry-480gsm.png",
    alt: "460–520 GSM üç iplik şardonsuz French Terry kumaş makro dokusu",
    weight: "460–520 GSM",
    title: "Üç İplik Şardonsuz French Terry",
    description:
      "İç yüzeyi ilmekli, dış yüzeyi kuru ve yapısal pamuk örme. Kendi ağırlığıyla dik duran kapüşon ve dört mevsim nefes alan katmanlar.",
    href: "/magaza?kategori=hoodie",
    linkLabel: "Hoodie ve Sweatshirtler",
  },
  {
    src: "/images/details/fabric-canvas-16oz.png",
    alt: "16 oz ağır dokuma ham pamuklu kanvas kumaş makro dokusu",
    weight: "16 oz Kanvas",
    title: "Ham Pamuklu Ağır Dokuma",
    description:
      "Günlük yük altında sarkmayan yoğun duck kanvas ve yıkamalı 10 oz twill yüzey. Stüdyo çanta ve 6 panelli şapka formunun taşıyıcısı.",
    href: "/magaza?kategori=aksesuar",
    linkLabel: "Aksesuarları İncele",
  },
] as const;

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND_NAME,
    url: SITE_URL,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Editorial LCP Hero */}
      <section className="relative flex min-h-[520px] w-full items-end overflow-hidden border-b border-hairline bg-photo-bg sm:min-h-[580px] lg:min-h-[min(78svh,760px)] lg:items-center">
        <HeroParallaxMedia className="absolute inset-0">
          <Image
            src="/images/hero/kora-hero-main.png"
            alt="KORA ağır gramajlı kemik oversize hoodie ve yıkamalı siyah tişört ile stüdyo görünümü"
            fill
            sizes="100vw"
            priority
            fetchPriority="high"
            className="object-cover object-[71%_15%] lg:object-[70%_20%]"
          />
        </HeroParallaxMedia>

        {/* Mobile bottom warm limestone fade for crisp AA/AAA legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-photo-bg via-photo-bg/88 to-transparent lg:hidden"
        />

        {/* Desktop left-wall warm limestone fade keeping models untouched */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-photo-bg/92 via-photo-bg/58 to-transparent lg:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 pt-20 sm:px-6 sm:pb-12 lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase">
              {BRAND_CITY} · Ağır Gramajlı Günlük Giyim
            </p>
            <HeroHeadline text={BRAND_TAGLINE} />
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              280–300 GSM süprem tişörtler, 460–520 GSM French Terry üstler ve
              16 oz kanvas aksesuarlar. Sade kesim, uzun ömürlü doku.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <Magnet
                padding={28}
                magnetStrength={5}
                maxOffset={6}
                scale={1.01}
                wrapperClassName="inline-block"
              >
                <Link
                  href="/magaza"
                  className="inline-flex min-h-12 items-center gap-2 rounded-[2px] bg-ink px-6 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth"
                >
                  <span>Mağazayı Keşfet</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Magnet>
              <Link
                href="/lookbook"
                className="inline-flex min-h-12 items-center rounded-[2px] border border-ink bg-canvas/90 px-6 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-elevated"
              >
                Lookbook
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Category Showcase */}
      <section
        aria-labelledby="home-categories-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="flex flex-col gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase">
              Koleksiyon Mimarisi
            </p>
            <h2
              id="home-categories-heading"
              className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl"
            >
              Kategoriler
            </h2>
          </div>

          <Link
            href="/magaza?kategori=aksesuar"
            className="inline-flex min-h-11 items-center gap-1.5 self-start border-b border-border-control pb-0.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:text-accent-earth sm:self-auto"
          >
            <span>Aksesuarları Gör</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {HOME_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/magaza?kategori=${category.slug}`}
              className="group flex flex-col border border-hairline bg-canvas transition-colors hover:border-border-control"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-photo-bg">
                <Image
                  src={category.coverImage}
                  alt={category.coverAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1023px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col gap-1.5 p-3.5 sm:p-4">
                <h3 className="font-display text-base font-medium text-ink transition-colors group-hover:text-accent-earth sm:text-lg">
                  {category.shortLabel}
                </h3>
                <p className="font-mono text-xs text-ink-secondary tabular-nums">
                  {category.gsmRange}
                </p>
                <p className="mt-auto pt-1 font-mono text-xs text-ink-muted tabular-nums">
                  {category.priceRange}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8-Product Featured Capsule */}
      <section
        aria-labelledby="home-featured-heading"
        className="mx-auto max-w-7xl border-t border-hairline px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="flex flex-col gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase">
              Seçili 8 Parça
            </p>
            <h2
              id="home-featured-heading"
              className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl"
            >
              Öne Çıkan Kapsül
            </h2>
          </div>

          <Link
            href="/magaza"
            className="inline-flex min-h-11 items-center gap-1.5 self-start border-b border-border-control pb-0.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:text-accent-earth sm:self-auto"
          >
            <span className="tabular-nums">Tüm Ürünler ({PRODUCTS.length})</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* GSM Craftsmanship Band */}
      <section
        aria-labelledby="home-craft-heading"
        className="border-y border-hairline bg-surface"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-4 border-b border-hairline pb-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase">
                Malzeme ve Yapı
              </p>
              <h2
                id="home-craft-heading"
                className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl"
              >
                Gramaj Odaklı Kumaş Mimarisi
              </h2>
            </div>
            <p className="max-w-[56ch] text-sm leading-relaxed text-ink-secondary lg:col-span-6 lg:justify-self-end">
              Her kalıp kendi kumaş ağırlığına göre kurgulanır. Aşağıdaki makro
              dokular, koleksiyonda kullanılan üç temel pamuk yüzeyin gerçek
              yapısını gösterir.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FABRIC_SPECS.map((spec) => (
              <SpotlightCard
                key={spec.weight}
                theme="light"
                spotlightColor="#7C5C47"
                intensity={0.14}
                borderGlow={0.42}
                spotlightSize={300}
                softness={0.8}
                className="flex flex-col rounded-[2px] p-0"
                style={
                  {
                    "--spotlight-card-surface": "var(--color-elevated)",
                    "--spotlight-card-border": "var(--color-hairline)",
                    "--spotlight-card-shadow": "none",
                  } as React.CSSProperties
                }
              >
                <article className="flex flex-1 flex-col">
                  <div className="relative aspect-[3/4] overflow-hidden bg-photo-bg">
                    <Image
                      src={spec.src}
                      alt={spec.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-xs font-medium text-accent-earth tabular-nums">
                      {spec.weight}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-medium text-ink">
                      {spec.title}
                    </h3>
                    <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-ink-secondary">
                      {spec.description}
                    </p>
                    <Link
                      href={spec.href}
                      className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-4 text-xs font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent-earth"
                    >
                      <span>{spec.linkLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Look Lookbook Strip */}
      <section
        aria-labelledby="home-lookbook-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="flex flex-col gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase">
              Katmanlama Çalışmaları
            </p>
            <h2
              id="home-lookbook-heading"
              className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl"
            >
              Lookbook
            </h2>
          </div>

          <Link
            href="/lookbook"
            className="inline-flex min-h-11 items-center gap-1.5 self-start border-b border-border-control pb-0.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:text-accent-earth sm:self-auto"
          >
            <span>Tüm Kombinleri Gör</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

          <ScrollReveal className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {LOOKBOOK_ENTRIES.map((look) => (
              <Link
                key={look.id}
                href={`/lookbook#${look.id}`}
                className="group flex flex-col border border-hairline bg-canvas transition-colors hover:border-border-control"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-photo-bg">
                  <Image
                    src={look.image}
                    alt={look.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="font-mono text-xs font-medium text-ink-secondary tabular-nums">
                    Look {look.number}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-medium text-ink transition-colors group-hover:text-accent-earth">
                    {look.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {look.subtitle}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-medium text-ink">
                    <span>Kombini İncele</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform motion-safe:group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </ScrollReveal>
      </section>

      {/* Final Editorial CTA Band */}
      <section
        aria-labelledby="home-final-cta-heading"
        className="border-t border-hairline bg-ink text-elevated"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <ScrollReveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-elevated/70 uppercase">
                {BRAND_NAME} · {BRAND_CITY}
              </p>
              <h2
                id="home-final-cta-heading"
                className="mt-3 font-display text-[clamp(2rem,1.4rem+2.5vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.025em] text-elevated"
              >
                Az parça, yüksek gramaj, zamansız form.
              </h2>
              <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-elevated/75 sm:text-base">
                Tüm parçalar sezonluk trendler yerine uzun ömürlü günlük
                kullanım için tasarlandı. Üç temel kumaş dokusu ve 14 parçalık
                sade kapsül ile gardırobunu kur.
              </p>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5 lg:items-end">
              <dl className="grid w-full grid-cols-3 gap-4 border-t border-elevated/15 pt-5 font-mono text-xs tabular-nums">
                <div>
                  <dt className="text-elevated/60 uppercase">Kapsül</dt>
                  <dd className="mt-1 text-base font-medium text-elevated">
                    {PRODUCTS.length} Parça
                  </dd>
                </div>
                <div>
                  <dt className="text-elevated/60 uppercase">Üst Giyim</dt>
                  <dd className="mt-1 text-base font-medium text-elevated">
                    460–520 GSM
                  </dd>
                </div>
                <div>
                  <dt className="text-elevated/60 uppercase">Tişört</dt>
                  <dd className="mt-1 text-base font-medium text-elevated">
                    280–300 GSM
                  </dd>
                </div>
              </dl>

              <div className="flex w-full flex-wrap gap-3 lg:justify-end">
                <Link
                  href="/magaza"
                  className="inline-flex min-h-12 items-center gap-2 rounded-[2px] bg-elevated px-6 text-sm font-medium text-ink transition-colors hover:bg-surface"
                >
                  <span>Mağazayı Keşfet</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/lookbook"
                  className="inline-flex min-h-12 items-center rounded-[2px] border border-elevated/35 px-6 text-sm font-medium text-elevated transition-colors hover:border-elevated hover:bg-elevated/10"
                >
                  Lookbook&apos;u İncele
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
