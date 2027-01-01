"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ZoomIn, ZoomOut } from "lucide-react";
import FocusLens from "@/components/react-bits/FocusLens";

const FABRICS = [
  {
    id: "jersey-280",
    tabLabel: "280–300 GSM",
    subtitle: "Penye Süprem",
    weight: "280–300 GSM",
    weave: "%100 Ring-Spun Pamuk · Sık Örme",
    title: "Penye Süprem",
    description:
      "Sık örülmüş mat yüzey, tok yaka ribanası ve yıkama sonrası formunu koruyan dengeli gramaj. Günlük tişört koleksiyonunun temel taşı.",
    usage: "Baskılı & Basic Tişörtler",
    src: "/images/details/fabric-jersey-280gsm.png",
    alt: "280–300 GSM ağır penye süprem pamuklu örme kumaş makro dokusu",
    href: "/magaza?kategori=tisort",
    linkLabel: "Tişörtleri İncele",
  },
  {
    id: "terry-480",
    tabLabel: "460–520 GSM",
    subtitle: "French Terry",
    weight: "460–520 GSM",
    weave: "Üç İplik Şardonsuz · İlmekli İç Yüzey",
    title: "Üç İplik Şardonsuz French Terry",
    description:
      "İç yüzeyi ilmekli, dış yüzeyi kuru ve yapısal pamuk örme. Kendi ağırlığıyla dik duran kapüşon yapısı ve dört mevsim nefes alan hacim.",
    usage: "Hoodie, Crewneck & Zip Hoodie",
    src: "/images/details/fabric-terry-480gsm.png",
    alt: "460–520 GSM üç iplik şardonsuz French Terry kumaş makro dokusu",
    href: "/magaza?kategori=hoodie",
    linkLabel: "Hoodie ve Sweatshirtler",
  },
  {
    id: "twill-gabardin",
    tabLabel: "340–420 GSM",
    subtitle: "Twill & Gabardin",
    weight: "340–420 GSM",
    weave: "Fırçalanmış Twill · Sık Dokuma Gabardin",
    title: "Ağır Dokuma Twill & Gabardin",
    description:
      "Denim dışı sık dokuma twill ve gabardin yüzeyler. Formunu koruyan boxy iş ceketi omuz yapısı ve dökümlü kumaş pantolon silüetleri.",
    usage: "Boxy İş Ceketi & Kumaş Pantolon",
    src: "/images/details/fabric-canvas-16oz.png",
    alt: "340–420 GSM ağır dokuma twill ve gabardin kumaş makro dokusu",
    href: "/magaza?kategori=ceket",
    linkLabel: "Ceket ve Pantolonlar",
  },
] as const;

export function FabricLabSection() {
  const [activeIndex, setActiveIndex] = useState(1); // Default to signature 460–520 GSM French Terry
  const [lensEnabled, setLensEnabled] = useState(false);

  const activeFabric = FABRICS[activeIndex] ?? FABRICS[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % FABRICS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + FABRICS.length) % FABRICS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = FABRICS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    setLensEnabled(false);
    const nextTab = document.getElementById(`fabric-tab-${FABRICS[nextIndex].id}`);
    nextTab?.focus();
  };

  return (
    <section
      id="kumas-laboratuvari"
      aria-labelledby="fabric-lab-heading"
      className="border-b border-hairline bg-surface"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 border-b border-hairline pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-ink-secondary uppercase">
              03 / Kumaş Laboratuvarı
            </p>
            <h2
              id="fabric-lab-heading"
              className="mt-3 font-display text-[clamp(1.875rem,1.4rem+1.8vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.025em] text-ink"
            >
              Gramajı yakından incele.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Kumaş gramajı seçimi"
            className="flex flex-wrap gap-2"
          >
            {FABRICS.map((fabric, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={fabric.id}
                  id={`fabric-tab-${fabric.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`fabric-panel-${fabric.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => {
                    setActiveIndex(index);
                    setLensEnabled(false);
                  }}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`inline-flex min-h-11 flex-col items-start justify-center rounded-[2px] border px-4 py-2 text-left transition-colors ${
                    selected
                      ? "border-ink bg-ink text-elevated"
                      : "border-border-control bg-canvas text-ink hover:border-ink"
                  }`}
                >
                  <span className="font-mono text-xs font-medium tabular-nums">
                    {fabric.tabLabel}
                  </span>
                  <span
                    className={`text-xs ${
                      selected ? "text-elevated/75" : "text-ink-secondary"
                    }`}
                  >
                    {fabric.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`fabric-panel-${activeFabric.id}`}
          role="tabpanel"
          aria-labelledby={`fabric-tab-${activeFabric.id}`}
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
        >
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2px] border border-hairline bg-photo-bg">
              {lensEnabled ? (
                <FocusLens
                  key={activeFabric.id}
                  src={activeFabric.src}
                  alt={activeFabric.alt}
                  zoom={2.6}
                  diameter={170}
                  refraction={0.22}
                  dispersion={0}
                  width="100%"
                  aspectRatio="4 / 3"
                  radius={2}
                  showBadge={false}
                  className="block w-full"
                />
              ) : (
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={activeFabric.src}
                    alt={activeFabric.alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              )}

              <button
                type="button"
                onClick={() => setLensEnabled((prev) => !prev)}
                aria-pressed={lensEnabled}
                className="absolute right-3 bottom-3 inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-ink bg-canvas/95 px-4 text-xs font-medium text-ink backdrop-blur-sm transition-colors hover:bg-ink hover:text-elevated"
              >
                {lensEnabled ? (
                  <>
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                    <span>Merceği Kapat</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    <span>Merceği Aç</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-3 font-mono text-xs text-ink-muted">
              {lensEnabled
                ? "Dokuyu büyütmek için görsel üzerinde gezinin veya dokunun."
                : "İlmek ve dokuma yapısını yakından görmek için merceği açın."}
            </p>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div>
              <p className="font-mono text-sm font-medium text-accent-earth tabular-nums">
                {activeFabric.weight}
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
                {activeFabric.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {activeFabric.description}
              </p>
            </div>

            <dl className="divide-y divide-hairline border-y border-hairline text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-xs tracking-[0.08em] text-ink-muted uppercase">
                  Örgü / Yapı
                </dt>
                <dd className="text-right font-medium text-ink">
                  {activeFabric.weave}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-xs tracking-[0.08em] text-ink-muted uppercase">
                  Kullanım
                </dt>
                <dd className="text-right font-medium text-ink">
                  {activeFabric.usage}
                </dd>
              </div>
            </dl>

            <Link
              href={activeFabric.href}
              className="inline-flex min-h-12 items-center gap-2 self-start rounded-[2px] border border-ink bg-canvas px-6 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-elevated"
            >
              <span>{activeFabric.linkLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
