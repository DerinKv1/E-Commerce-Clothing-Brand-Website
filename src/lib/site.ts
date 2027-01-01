import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://kora-store.vercel.app";

export const BRAND_NAME = "KORA";
export const BRAND_TAGLINE = "Ağır gramajlı günlük formlar.";
export const BRAND_CITY = "İstanbul";

export const DEFAULT_OG_IMAGE = {
  url: "/images/hero/kora-hero-main.png",
  alt: "KORA ağır gramajlı kemik oversize hoodie ve yıkamalı siyah tişört stüdyo görünümü",
} as const;

export function buildOpenGraph(options: {
  title: string;
  description: string;
  images?: NonNullable<Metadata["openGraph"]>["images"];
}): NonNullable<Metadata["openGraph"]> {
  return {
    type: "website",
    locale: "tr_TR",
    siteName: BRAND_NAME,
    title: options.title,
    description: options.description,
    images: options.images ?? [DEFAULT_OG_IMAGE],
  };
}

