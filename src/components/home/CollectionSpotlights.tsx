import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/motion/EditorialChoreography";

const SPOTLIGHTS = [
  {
    id: "baskili-tisort",
    eyebrow: "Baskılı Tişört",
    title: "SILENTIUM · FATUM · KŌBŌ",
    description:
      "280–300 GSM penye süprem gövde üzerinde mikro tipografi ve sade geometrik hatlar.",
    cta: "Baskılı Tişörtler",
    href: "/magaza?kategori=tisort",
    src: "/images/products/silentium-290-tisort.png",
    alt: "Gece lacivert SILENTIUM 290 GSM baskılı tişört stüdyo çekimi",
    colSpan: "lg:col-span-7",
    aspectClass: "aspect-[4/5] lg:aspect-[16/10]",
    sizes: "(max-width: 1023px) 100vw, 58vw",
  },
  {
    id: "sirt-baskili-hoodie",
    eyebrow: "Sırt Baskılı Hoodie",
    title: "NOCTIS 500",
    description:
      "500 GSM French Terry kalıp; önde yalın göğüs imzası, sırtta mimari çizgi kompozisyonu.",
    cta: "Ürünü İncele",
    href: "/urun/noctis-500-sirt-baskili-hoodie",
    src: "/images/products/noctis-500-sirt-baskili-hoodie-back.png",
    alt: "Gece lacivert NOCTIS 500 sırt baskılı ağır gramaj hoodie stüdyo çekimi",
    colSpan: "lg:col-span-5",
    aspectClass: "aspect-[4/5] lg:aspect-[4/5]",
    sizes: "(max-width: 1023px) 100vw, 42vw",
  },
  {
    id: "ceket",
    eyebrow: "Ceket",
    title: "VECTIS & NIMBUS",
    description:
      "380 GSM fırçalanmış twill iş ceketi ve mat ripstop teknik rüzgarlık ile katman dengesi.",
    cta: "Ceketleri Keşfet",
    href: "/magaza?kategori=ceket",
    src: "/images/products/vectis-twill-is-ceketi.png",
    alt: "Gece lacivert VECTIS 380 GSM twill iş ceketi stüdyo çekimi",
    colSpan: "lg:col-span-5",
    aspectClass: "aspect-[4/5] lg:aspect-[4/5]",
    sizes: "(max-width: 1023px) 100vw, 42vw",
  },
  {
    id: "kumas-pantolon",
    eyebrow: "Kumaş Pantolon",
    title: "RECTUS & AMPLUM",
    description:
      "Denim dışı 340–420 GSM dokuma; straight pileli antrasit ve baggy taş gabardin formlar.",
    cta: "Pantolonları İncele",
    href: "/magaza?kategori=pantolon",
    src: "/images/products/rectus-straight-pileli-pantolon.png",
    alt: "Antrasit ve füme tonlarında RECTUS pileli dokuma kumaş pantolon stüdyo çekimi",
    colSpan: "lg:col-span-7",
    aspectClass: "aspect-[4/5] lg:aspect-[16/10]",
    sizes: "(max-width: 1023px) 100vw, 58vw",
  },
] as const;

export function CollectionSpotlights() {
  return (
    <section
      id="koleksiyon-spotlari"
      aria-labelledby="collection-spotlights-heading"
      className="border-b border-hairline bg-canvas"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-ink-secondary uppercase">
              02 / Koleksiyon Spotları
            </p>
            <h2
              id="collection-spotlights-heading"
              className="mt-2 font-display text-[clamp(1.875rem,1.4rem+1.8vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.025em] text-ink"
            >
              Seçili seriler, net formlar.
            </h2>
          </div>

          <Link
            href="/magaza?kategori=tisort"
            className="inline-flex min-h-11 items-center gap-1.5 self-start border-b border-border-control pb-0.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:text-accent-earth sm:self-auto"
          >
            <span>Baskılı Tişörtleri Gör</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {SPOTLIGHTS.map((item) => (
            <ScrollReveal
              key={item.id}
              y={18}
              className={item.colSpan}
            >
              <Link
                href={item.href}
                className="group flex h-full flex-col border border-hairline bg-canvas transition-colors hover:border-border-control"
              >
                <div
                  className={`relative w-full overflow-hidden bg-photo-bg ${item.aspectClass}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes={item.sizes}
                    className="object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
                  <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent-earth uppercase">
                    {item.eyebrow}
                  </p>
                  <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-earth sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="max-w-[48ch] text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-3 font-mono text-xs font-medium text-ink transition-colors group-hover:text-accent-earth">
                    <span>{item.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
