"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_PILLARS = [
  {
    index: "01",
    label: "Form",
    title: "Düşük omuz, dengeli hacim.",
    body: "Her kalıp tek başına ya da katmanlı giyimde aynı dik duruşu koruyacak şekilde oranlandı. Yaka ribanaları ilk yıkamadan sonra sarkmaz; etek ucu belde toplanmaz.",
    metric: "25 Parça · 7 Kategori",
  },
  {
    index: "02",
    label: "Doku",
    title: "Kuru, mat ve ağırlığını hissettiren yüzey.",
    body: "İnce ve parlayan sentetik karışımlar yerine yüksek gramajlı ring-spun penye süprem, üç iplik şardonsuz French Terry, fırçalanmış twill ve gabardin kullanıyoruz.",
    metric: "280–520 GSM · Twill & Gabardin",
  },
  {
    index: "03",
    label: "Ömür",
    title: "Sezonluk gürültü yok.",
    body: "Her hafta değişen trendler yerine dört mevsime yayılan, birbirinin tonunu tamamlayan nötr bir kapsül. Daha az parça, daha uzun kullanım.",
    metric: "Dört Mevsim Kapsül",
  },
] as const;

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const pillars = section.querySelectorAll<HTMLElement>(
          "[data-manifesto-pillar]"
        );

        pillars.forEach((pillar) => {
          gsap.fromTo(
            pillar,
            { opacity: 0.35, y: 28 },
            {
              opacity: 1,
              y: 0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: pillar,
                start: "top 80%",
                end: "top 45%",
                scrub: 0.5,
              },
            }
          );
        });

        if (progressBarRef.current) {
          gsap.fromTo(
            progressBarRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 25%",
                end: "bottom 75%",
                scrub: 0.3,
              },
            }
          );
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      aria-labelledby="landing-manifesto-heading"
      className="border-b border-hairline bg-canvas"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-32">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-ink-secondary uppercase">
              01 / Manifesto
            </p>
            <h2
              id="landing-manifesto-heading"
              className="mt-4 font-display text-[clamp(2rem,1.45rem+2.2vw,3.25rem)] leading-[1.06] font-medium tracking-[-0.03em] text-ink"
            >
              Az parça.
              <br />
              Daha yüksek gramaj.
            </h2>
            <p className="mt-6 max-w-[40ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              KORA, İstanbul merkezli bir günlük giyim stüdyosudur. Amacımız
              dolabı doldurmak değil; her gün elin gittiği birkaç sağlam formu
              kusursuz dokuyla üretmektir.
            </p>

            <div
              aria-hidden="true"
              className="mt-10 hidden items-center gap-3 lg:flex"
            >
              <div className="relative h-20 w-[2px] overflow-hidden bg-hairline">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-top bg-accent-earth"
                  style={{ transform: "scaleY(0)" }}
                />
              </div>
              <span className="font-mono text-xs tracking-[0.1em] text-ink-muted uppercase">
                Üç Temel İlke
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col divide-y divide-hairline border-y border-hairline lg:col-span-7">
          {MANIFESTO_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              data-manifesto-pillar
              className="py-10 first:pt-8 last:pb-8 sm:py-14 lg:py-20"
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase">
                  {pillar.index} · {pillar.label}
                </p>
                <span className="font-mono text-xs text-accent-earth tabular-nums">
                  {pillar.metric}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
                {pillar.title}
              </h3>
              <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
