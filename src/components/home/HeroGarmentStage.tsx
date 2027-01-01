"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

const HERO_PIECES = [
  {
    slug: "silentium-290-tisort",
    title: "SILENTIUM 290",
    tag: "290 GSM",
    src: "/images/products/silentium-290-tisort.png",
    alt: "Gece lacivert SILENTIUM 290 GSM baskılı tişört",
    wrapperClass:
      "relative z-20 mx-auto w-[68%] max-w-[280px] sm:w-[44%] lg:absolute lg:left-[23%] lg:top-[2%] lg:mx-0 lg:w-[50%] lg:max-w-[290px]",
    labelTop: false,
  },
  {
    slug: "noctis-500-sirt-baskili-hoodie",
    title: "NOCTIS 500",
    tag: "Sırt Baskı",
    src: "/images/products/noctis-500-sirt-baskili-hoodie-back.png",
    alt: "Gece lacivert NOCTIS 500 GSM sırt baskılı hoodie",
    wrapperClass:
      "hidden lg:block lg:absolute lg:right-0 lg:bottom-[4%] lg:z-30 lg:w-[43%] lg:max-w-[245px]",
    labelTop: false,
  },
  {
    slug: "fatum-290-tisort",
    title: "FATUM 290",
    tag: "Mürdüm",
    src: "/images/products/fatum-290-tisort.png",
    alt: "Mürdüm bordo FATUM 290 GSM baskılı tişört",
    wrapperClass:
      "hidden sm:block sm:w-[42%] sm:max-w-[230px] lg:absolute lg:left-0 lg:bottom-[10%] lg:z-10 lg:w-[39%] lg:max-w-[220px]",
    labelTop: true,
  },
] as const;

export function HeroGarmentStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-hero-card]", stage);
      const floaters = gsap.utils.toArray<HTMLElement>("[data-hero-float]", stage);

      gsap.fromTo(
        cards,
        { opacity: 0, y: 26, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "opacity,transform",
        }
      );

      floaters.forEach((el, index) => {
        gsap.to(el, {
          y: index % 2 === 0 ? -8 : 8,
          rotation: index === 0 ? -0.5 : index === 1 ? 0.7 : -0.7,
          duration: 3.6 + index * 0.65,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      const handlePointerMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || window.innerWidth < 1024) return;
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width, 1);
        const ny = (e.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height, 1);

        cards.forEach((card, index) => {
          const depth = index === 0 ? 12 : index === 1 ? -16 : 18;
          gsap.to(card, {
            x: nx * depth,
            y: ny * depth * 0.65,
            duration: 0.9,
            ease: "power2.out",
            overwrite: "auto",
          });
        });
      };

      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      return () => {
        window.removeEventListener("pointermove", handlePointerMove);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative flex w-full items-end justify-center gap-4 pt-6 sm:gap-6 lg:block lg:h-[550px] lg:pt-0 xl:h-[590px]"
    >
      {HERO_PIECES.map((piece, idx) => (
        <div key={piece.slug} data-hero-card className={piece.wrapperClass}>
          <div data-hero-float>
            <Link
              href={`/urun/${piece.slug}`}
              className="group block overflow-hidden rounded-[2px] border border-ink/12 bg-elevated shadow-[0_24px_56px_-24px_rgba(20,20,19,0.28)] transition-all duration-500 hover:border-ink/40 hover:shadow-[0_32px_68px_-22px_rgba(20,20,19,0.34)]"
            >
              {piece.labelTop ? (
                <div className="flex items-center justify-between gap-2 border-b border-hairline bg-elevated px-3 py-2">
                  <span className="truncate font-display text-xs font-medium tracking-tight text-ink transition-colors group-hover:text-accent-earth">
                    {piece.title}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.06em] text-ink-secondary uppercase">
                    {piece.tag}
                  </span>
                </div>
              ) : null}

              <div className="relative aspect-[3/4] w-full overflow-hidden bg-photo-bg">
                <Image
                  src={piece.src}
                  alt={piece.alt}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 639px) 68vw, (max-width: 1023px) 44vw, 290px"
                  className="object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                />
              </div>

              {!piece.labelTop ? (
                <div className="flex items-center justify-between gap-2 border-t border-hairline bg-elevated px-3 py-2">
                  <span className="truncate font-display text-xs font-medium tracking-tight text-ink transition-colors group-hover:text-accent-earth sm:text-sm">
                    {piece.title}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.06em] text-ink-secondary uppercase">
                    {piece.tag}
                  </span>
                </div>
              ) : null}
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
