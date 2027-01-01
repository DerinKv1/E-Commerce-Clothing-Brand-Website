import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { CollectionSpotlights } from "@/components/home/CollectionSpotlights";
import { FabricLabSection } from "@/components/home/FabricLabSection";
import { FlagshipShowcase } from "@/components/home/FlagshipShowcase";
import { HeroHeadline } from "@/components/home/HeroHeadline";
import { LandingNewsletterForm } from "@/components/home/LandingNewsletterForm";
import { LookbookStoryStrip } from "@/components/home/LookbookStoryStrip";
import { ManifestoSection } from "@/components/home/ManifestoSection";
import {
  HeroParallaxMedia,
  ScrollReveal,
} from "@/components/motion/EditorialChoreography";
import Magnet from "@/components/react-bits/Magnet";
import { PRODUCTS } from "@/lib/catalog";
import { BRAND_CITY, BRAND_NAME, BRAND_TAGLINE, SITE_URL } from "@/lib/site";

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

      {/* Chapter 0 — Full-Bleed Atmospheric Landing Hero */}
      <section className="relative flex min-h-[85svh] w-full items-end overflow-hidden border-b border-hairline bg-photo-bg lg:min-h-[min(100svh,920px)] lg:items-center">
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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[76%] bg-gradient-to-t from-photo-bg via-photo-bg/92 to-transparent lg:hidden"
        />

        {/* Desktop top subtle scrim so transparent overlay header stays sharp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-photo-bg/70 to-transparent"
        />

        {/* Desktop left-wall warm limestone fade keeping editorial models untouched */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-photo-bg/92 via-photo-bg/58 to-transparent lg:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8 lg:py-28">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-ink-secondary uppercase">
              {BRAND_CITY} · Ağır Gramajlı Günlük Giyim
            </p>
            <HeroHeadline text={BRAND_TAGLINE} />
            <p className="mt-5 max-w-[46ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              280–300 GSM baskılı ve basic penye süprem tişörtler, 460–520 GSM
              French Terry üstler, twill ceketler ve dökümlü kumaş pantolonlar.
              Gürültüden uzak, kalıcı günlük formlar.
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
              <a
                href="#kumas-laboratuvari"
                className="inline-flex min-h-12 items-center rounded-[2px] border border-ink bg-canvas/90 px-6 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-elevated"
              >
                Kumaşları İncele
              </a>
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

      {/* Chapter 06 — Dark Final Manifesto CTA Band + Inline Demo Newsletter */}
      <section
        aria-labelledby="landing-final-cta-heading"
        className="bg-ink text-elevated"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <ScrollReveal y={18}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-medium tracking-[0.14em] text-elevated/70 uppercase">
                  Kapsül 02 · {BRAND_CITY}
                </p>
                <h2
                  id="landing-final-cta-heading"
                  className="mt-4 font-display text-[clamp(2rem,1.4rem+2.5vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.03em] text-elevated"
                >
                  Gardıropta gürültü yok. Sadece kalıcı formlar.
                </h2>
                <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-elevated/75 sm:text-base">
                  Tüm koleksiyon {PRODUCTS.length} temel parçadan oluşur. Her
                  parça kendi gramajıyla seçildi; mağazada sadece ürünün
                  kendisini ve dokuyu görürsünüz.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/magaza"
                    className="inline-flex min-h-12 items-center gap-2 rounded-[2px] bg-elevated px-6 text-sm font-medium text-ink transition-colors hover:bg-surface"
                  >
                    <span>Mağazayı Keşfet</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/lookbook"
                    className="inline-flex min-h-12 items-center rounded-[2px] border border-elevated/35 bg-transparent px-6 text-sm font-medium text-elevated transition-colors hover:border-elevated hover:bg-elevated/10"
                  >
                    Lookbook
                  </Link>
                </div>

                <LandingNewsletterForm />
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-elevated/15 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div>
                  <p className="font-mono text-2xl font-medium text-elevated tabular-nums sm:text-3xl">
                    {PRODUCTS.length}
                  </p>
                  <p className="mt-1 font-mono text-xs tracking-[0.08em] text-elevated/65 uppercase">
                    Temel Parça
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-medium text-elevated tabular-nums sm:text-3xl">
                    460–520
                  </p>
                  <p className="mt-1 font-mono text-xs tracking-[0.08em] text-elevated/65 uppercase">
                    GSM Terry
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-medium text-elevated tabular-nums sm:text-3xl">
                    280–300
                  </p>
                  <p className="mt-1 font-mono text-xs tracking-[0.08em] text-elevated/65 uppercase">
                    GSM Süprem
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
