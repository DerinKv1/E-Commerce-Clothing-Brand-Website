"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductGalleryImage } from "@/lib/catalog";

export interface ProductGalleryProps {
  gallery: readonly ProductGalleryImage[];
  productName: string;
}

export function ProductGallery({ gallery, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (gallery.length === 0) {
    return null;
  }

  const safeIndex = Math.min(activeIndex, gallery.length - 1);
  const activeSlide = gallery[safeIndex];

  return (
    <figure className="m-0">
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-hairline bg-photo-bg">
        {gallery.map((slide, index) => {
          const isActive = index === safeIndex;
          const isInitialPrimary = index === 0;

          return (
            <div
              key={`${slide.src}-${index}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${
                isActive
                  ? "z-10 opacity-100"
                  : "pointer-events-none z-0 opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 1023px) 100vw, 58vw"
                className="object-cover"
                {...(isInitialPrimary
                  ? { priority: true, fetchPriority: "high" as const }
                  : { loading: "lazy" as const, fetchPriority: "low" as const })}
              />
            </div>
          );
        })}
      </div>

      {activeSlide.caption ? (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
          {activeSlide.caption}
        </figcaption>
      ) : null}

      {gallery.length > 1 ? (
        <div
          className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5"
          role="group"
          aria-label={`${productName} görselleri`}
        >
          {gallery.map((slide, index) => {
            const isActive = index === safeIndex;
            return (
              <button
                key={`thumb-${slide.src}-${index}`}
                type="button"
                aria-pressed={isActive}
                aria-label={`${index + 1}. görsel: ${slide.alt}`}
                onClick={() => setActiveIndex(index)}
                className={`relative aspect-[3/4] overflow-hidden border bg-photo-bg transition-colors ${
                  isActive
                    ? "border-ink ring-1 ring-ink"
                    : "border-hairline hover:border-border-control"
                }`}
              >
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  sizes="96px"
                  loading="lazy"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </figure>
  );
}
