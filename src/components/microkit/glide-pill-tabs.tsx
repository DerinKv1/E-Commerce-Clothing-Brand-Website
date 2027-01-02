"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";

export interface GlidePillTabItem {
  key: string;
  label: string;
  href: string;
}

interface GlidePillTabsProps {
  items: readonly GlidePillTabItem[];
  activeKey: string | null;
  className?: string;
}

export function GlidePillTabs({
  items,
  activeKey,
  className = "",
}: GlidePillTabsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const glideRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const placedRef = useRef(false);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const indicator = indicatorRef.current;
    if (!track || !indicator) return;

    if (!activeKey) {
      delete indicator.dataset.visible;
      placedRef.current = false;
      return;
    }

    const place = (animate: boolean) => {
      const tab = itemRefs.current.get(activeKey);
      if (!tab) {
        delete indicator.dataset.visible;
        return;
      }

      const bounds = track.getBoundingClientRect();
      const rect = tab.getBoundingClientRect();
      const x = rect.left - bounds.left + track.scrollLeft - track.clientLeft;
      const y = rect.top - bounds.top + track.scrollTop - track.clientTop;

      if (!animate) indicator.style.transition = "none";
      indicator.style.transform = `translate(${x}px, ${y}px)`;
      indicator.style.width = `${rect.width}px`;
      indicator.style.height = `${rect.height}px`;
      indicator.dataset.visible = "";
      if (!animate) {
        void indicator.offsetWidth;
        indicator.style.transition = "";
      }

      // Scroll the active link into view horizontally only, so the page never jumps.
      if (typeof track.scrollTo === "function" && track.scrollWidth > track.clientWidth) {
        const left = x - 24;
        const right = x + rect.width + 24;
        if (left < track.scrollLeft) {
          track.scrollTo({
            left: Math.max(0, left),
            behavior: animate ? "smooth" : "auto",
          });
        } else if (right > track.scrollLeft + track.clientWidth) {
          track.scrollTo({
            left: right - track.clientWidth,
            behavior: animate ? "smooth" : "auto",
          });
        }
      }
    };

    // First placement appears in place; every active change after it slides.
    place(placedRef.current);
    placedRef.current = true;

    let lastWidth = track.getBoundingClientRect().width;
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            const width = track.getBoundingClientRect().width;
            if (Math.abs(width - lastWidth) < 0.5) return;
            lastWidth = width;
            place(false);
          })
        : null;
    observer?.observe(track);

    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) place(false);
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [activeKey, items]);

  useEffect(() => {
    const track = trackRef.current;
    const glide = glideRef.current;
    if (!track || !glide) return;

    const controller = new AbortController();
    const { signal } = controller;
    let shown = false;

    const place = (tab: HTMLElement) => {
      const bounds = track.getBoundingClientRect();
      const rect = tab.getBoundingClientRect();
      const x = rect.left - bounds.left + track.scrollLeft - track.clientLeft;
      const y = rect.top - bounds.top + track.scrollTop - track.clientTop;
      // Fade in on first entry instead of sliding from a stale position.
      if (!shown) glide.style.transition = "opacity 180ms ease";
      glide.style.transform = `translate(${x}px, ${y}px)`;
      glide.style.width = `${rect.width}px`;
      glide.style.height = `${rect.height}px`;
      if (!shown) {
        void glide.offsetWidth;
        glide.style.transition = "";
        shown = true;
      }
      glide.dataset.visible = "";
    };

    const hide = () => {
      shown = false;
      delete glide.dataset.visible;
    };

    for (const type of ["pointerover", "focusin"] as const) {
      track.addEventListener(
        type,
        (event) => {
          if (
            type === "pointerover" &&
            "pointerType" in event &&
            event.pointerType === "touch"
          ) {
            return;
          }
          const tab =
            event.target instanceof Element
              ? event.target.closest<HTMLElement>("[data-pill-tab]")
              : null;
          if (tab && track.contains(tab)) place(tab);
        },
        { signal },
      );
    }

    track.addEventListener("pointerleave", hide, { signal });
    track.addEventListener(
      "focusout",
      (event) => {
        const inside =
          event.relatedTarget instanceof Node &&
          track.contains(event.relatedTarget);
        if (!inside && !track.matches(":hover")) hide();
      },
      { signal },
    );

    return () => controller.abort();
  }, []);

  return (
    <div
      ref={trackRef}
      className={`relative flex w-fit max-w-full overflow-x-auto rounded-full border border-[rgb(20_20_19/0.08)] bg-[rgb(20_20_19/0.04)] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
    >
      <span
        ref={glideRef}
        aria-hidden="true"
        data-testid="glide-pill-hover"
        className="pointer-events-none absolute top-0 left-0 z-0 block size-0 rounded-full bg-[rgb(20_20_19/0.075)] opacity-0 transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(.32,.72,0,1)] data-[visible]:opacity-100 motion-reduce:transition-opacity"
      />
      <span
        ref={indicatorRef}
        aria-hidden="true"
        data-testid="glide-pill-indicator"
        className="pointer-events-none absolute top-0 left-0 z-0 block size-0 rounded-full bg-ink opacity-0 transition-[transform,width,height,opacity] duration-[380ms] ease-[cubic-bezier(.32,.72,0,1)] data-[visible]:opacity-100 motion-reduce:transition-opacity"
      />
      <ul className="flex items-center gap-0.5">
        {items.map((item) => {
          const active = activeKey === item.key;
          return (
            <li key={item.key} className="shrink-0">
              <Link
                ref={(node) => {
                  if (node) itemRefs.current.set(item.key, node);
                  else itemRefs.current.delete(item.key);
                }}
                href={item.href}
                data-pill-tab=""
                data-key={item.key}
                aria-current={active ? "page" : undefined}
                className="relative z-[1] m-0 flex min-h-9 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full px-3.5 text-[0.8125rem] leading-none font-medium text-ink-secondary transition-colors duration-[280ms] ease-[cubic-bezier(.4,0,.2,1)] hover:text-ink focus-visible:outline-[1.5px] focus-visible:-outline-offset-[2px] focus-visible:outline-ink aria-[current=page]:text-elevated aria-[current=page]:hover:text-elevated aria-[current=page]:focus-visible:outline-elevated"
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
