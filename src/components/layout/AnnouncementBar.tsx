"use client";

import { usePathname } from "next/navigation";

export function AnnouncementBar() {
  const pathname = usePathname();
  if (pathname === "/") {
    return null;
  }

  return (
    <div className="border-b border-ink bg-ink text-elevated">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-2 text-center text-xs leading-snug tracking-[0.02em] sm:px-6 lg:px-8">
        <p>
          <span className="font-mono tabular-nums">₺2.500</span> ve üzeri
          siparişlerde ücretsiz standart kargo
          <span aria-hidden="true" className="mx-2 opacity-60">
            ·
          </span>
          İlk sipariş kodu:{" "}
          <span className="font-mono font-medium tracking-[0.04em]">
            HOSGELDIN10
          </span>
        </p>
      </div>
    </div>
  );
}
