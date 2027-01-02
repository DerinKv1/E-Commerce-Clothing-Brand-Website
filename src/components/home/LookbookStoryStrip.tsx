"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { LOOKBOOK_ENTRIES } from "@/lib/lookbook";

gsap.registerPlugin(ScrollTrigger);

export function LookbookStoryStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);

        if (getScrollDistance() <= 0) return;

        // Uses CSS `sticky` on the inner frame instead of ScrollTrigger `pin: true`
        // so React 19 route transitions never collide with a `pin-spacer` DOM wrapper.
        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(
                LOOKBOOK_ENTRIES.length - 1,
                Math.floor(self.progress * LOOKBOOK_ENTRIES.length)
              );
              setActiveIndex(idx);
            },
          },
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="lookbook-hikaye"
      aria-labelledby="lookbook-story-heading"
      className="border-b border-hairline bg-canvas lg:h-[220svh]"
    >
      <div className="overflow-hidden lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-start">
        <div className="mx-auto flex w-full max-w-7xl flex-col px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-10">
          <div className="flex flex-col gap-4 border-b border-hairline pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-ink-secondary uppercase">
                04 / Lookbook
              </p>
              <h2
                id="lookbook-story-heading"
                className="mt-2 font-display text-[clamp(2.125rem,1.5rem+2vw,3.125rem)] leading-[1.04] font-normal tracking-[-0.015em] text-ink"
              >
                Atmosferik katmanlar.
              </h2>
            </div>

            <div className="flex items-center gap-6">
              <p
                aria-hidden="true"
                className="hidden font-mono text-xs text-ink-secondary tabular-nums lg:block"
              >
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(LOOKBOOK_ENTRIES.length).padStart(2, "0")}
              </p>
              <Link
                href="/lookbook"
                className="inline-flex min-h-11 items-center gap-1.5 border-b border-border-control pb-0.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:text-accent-earth"
              >
                <span>Tüm Lookbook</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-6 lg:mt-8">
            <div
              ref={trackRef}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:flex lg:w-max lg:flex-nowrap lg:gap-7"
            >
              {LOOKBOOK_ENTRIES.map((look) => (
                <Link
                  key={look.id}
                  href={`/lookbook#${look.id}`}
                  className="group flex flex-col border border-hairline bg-canvas transition-colors hover:border-border-control lg:w-[min(28vw,340px)] lg:shrink-0"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-photo-bg">
                    <Image
                      src={look.image}
                      alt={look.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 340px"
                      className="object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-3 p-5 sm:p-6">
                    <div>
                      <p className="font-mono text-xs text-ink-muted tabular-nums">
                        Look {look.number}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-normal tracking-[-0.015em] text-ink transition-colors group-hover:text-accent-earth sm:text-[1.75rem]">
                        {look.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-ink-secondary">
                        {look.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink transition-colors group-hover:text-accent-earth">
                      <span>Kombini İncele</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
