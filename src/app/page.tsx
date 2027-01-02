import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { CollectionSpotlights } from "@/components/home/CollectionSpotlights";
import { FabricLabSection } from "@/components/home/FabricLabSection";
import { FlagshipShowcase } from "@/components/home/FlagshipShowcase";
import { HeroAnimatedBackdrop } from "@/components/home/HeroAnimatedBackdrop";
import { HeroHeadline } from "@/components/home/HeroHeadline";
import { LookbookStoryStrip } from "@/components/home/LookbookStoryStrip";
import { ManifestoSection } from "@/components/home/ManifestoSection";
import { ScrollReveal } from "@/components/motion/EditorialChoreography";
import Magnet from "@/components/react-bits/Magnet";
import { PRODUCTS } from "@/lib/catalog";
import { BRAND_CITY, BRAND_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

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

      {/* Chapter 0 — Full-Bleed Animated Hero Backdrop (ready for model motion layer) */}
      <section className="relative flex min-h-[88svh] w-full items-center overflow-hidden border-b border-hairline bg-photo-bg lg:min-h-[min(100svh,880px)]">
        <HeroAnimatedBackdrop />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-ink-secondary uppercase">
              {BRAND_CITY} · Ağır Gramajlı Günlük Giyim
            </p>
            <HeroHeadline text="Üzerinizde Ağırlığını Hissedin" />
            <p className="mt-5 max-w-[46ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              Abartıdan uzak, günle birlikte yaşayan parçalar. Omuzda tok duran
              pamuk, zamana direnen kalıplar ve her detayı düşünülmüş yalın bir
              gardırop.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 sm:mt-9">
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
                href="/magaza?kategori=tisort"
                className="inline-flex min-h-12 items-center rounded-[2px] border border-ink bg-canvas/85 px-6 text-sm font-medium text-ink backdrop-blur-sm transition-colors hover:bg-ink hover:text-elevated"
              >
                Baskılı Tişörtler
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle bottom scroll cue */}
        <a
          href="#manifesto"
          aria-label="Manifestoya kaydır"
          className="absolute bottom-5 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 rounded-[2px] px-3 py-2 font-mono text-[11px] tracking-[0.14em] text-ink-secondary uppercase transition-colors hover:text-ink motion-reduce:hidden"
        >
          <span>Aşağı Kaydır</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
        </a>
      </section>

      {/* Chapter 01 — Manifesto (Pinned Split on Desktop) */}
      <ManifestoSection />

      {/* Chapter 02 — KAFT-Inspired Collection Spotlights */}
      <CollectionSpotlights />

      {/* Chapter 03 — Interactive GSM Fabric Lab (FocusLens Centerpiece) */}
      <FabricLabSection />

      {/* Chapter 04 — Atmospheric Lookbook Strip (Pinned Progression on Desktop) */}
      <LookbookStoryStrip />

      {/* Chapter 05 — 4 Model-Free Flagship Pieces */}
      <FlagshipShowcase />

      {/* Chapter 06 — Editorial Final CTA Band */}
      <section
        aria-labelledby="landing-final-cta-heading"
        className="bg-ink text-elevated"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <ScrollReveal y={18}>
            <div className="flex items-center justify-between border-b border-elevated/15 pb-5">
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-elevated/70 uppercase">
                Kapsül 02 · {BRAND_CITY}
              </p>
              <p className="font-mono text-xs text-elevated/65 tabular-nums">
                {PRODUCTS.length} Temel Parça
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
              <div className="lg:col-span-7">
                <h2
                  id="landing-final-cta-heading"
                  className="font-display text-[clamp(2.75rem,1.8rem+4vw,5.25rem)] leading-[0.98] font-normal tracking-[-0.02em] text-elevated"
                >
                  Az parça.
                  <br />
                  Ağır doku.
                  <br />
                  Kalıcı form.
                </h2>
                <p className="mt-7 max-w-[46ch] text-base leading-relaxed text-elevated/75 sm:text-lg">
                  Her siluet kendi gramajında dokundu. Abartısız, zamansız ve
                  her gün giyilecek kadar sağlam.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <Link
                    href="/magaza"
                    className="inline-flex min-h-13 items-center gap-2.5 rounded-[2px] bg-elevated px-7 text-sm font-medium text-ink transition-colors hover:bg-surface"
                  >
                    <span>Mağazayı Keşfet</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/lookbook"
                    className="inline-flex min-h-11 items-center gap-1.5 border-b border-elevated/40 pb-1 text-sm font-medium text-elevated transition-colors hover:border-elevated"
                  >
                    <span>Lookbook&apos;u Gör</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
                  <div className="relative aspect-[4/5] w-full overflow-hidden border border-elevated/15 bg-elevated/5">
                    <Image
                      src="/images/lookbook/look-01-beton-gunes.jpg"
                      alt="KORA Beton & Güneş ağır gramajlı koleksiyon karesi"
                      fill
                      loading="lazy"
                      sizes="(max-width: 1023px) 100vw, 420px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] tracking-[0.1em] text-elevated/60 uppercase">
                    <span>Sayı 01 · Beton &amp; Güneş</span>
                    <span>290 GSM</span>
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-4 border-t border-elevated/15 pt-6 font-mono text-xs tracking-[0.08em] text-elevated/65 uppercase sm:grid-cols-3">
              <p>İstanbul Stüdyo Üretimi</p>
              <p className="sm:text-center">460–520 GSM French Terry</p>
              <p className="sm:text-right">280–300 GSM Penye Süprem</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
