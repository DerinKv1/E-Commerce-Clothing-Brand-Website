import type { Metadata } from "next";
import { LookbookClient } from "@/components/lookbook/LookbookClient";
import { buildOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lookbook",
  description:
    "KORA ağır gramajlı katmanlama önerileri. Beton & Kemik, Yıkamalı Antrasit ve Stüdyo Katmanları kombinlerini inceleyip tek tıkla sepete ekleyin.",
  alternates: {
    canonical: "/lookbook",
  },
  openGraph: buildOpenGraph({
    title: "Lookbook — KORA",
    description:
      "Üç editoryal ağır gramajlı kombin: beden seçin, tek parça veya tüm kombini sepete ekleyin.",
    images: [
      {
        url: "/images/lookbook/look-01-beton-kemik.png",
        alt: "KORA Lookbook — Beton & Kemik ağır gramajlı kombin",
      },
    ],
  }),
};

export default function LookbookPage() {
  return <LookbookClient />;
}
