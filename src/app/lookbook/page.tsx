import type { Metadata } from "next";
import { LookbookClient } from "@/components/lookbook/LookbookClient";
import { buildOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lookbook",
  description:
    "Sayı 01 — Güneş, Beton & Sessiz Formlar. KORA'nın dört yeni editoryal karesini inceleyip parçaları tek dokunuşla sepete ekleyin.",
  alternates: {
    canonical: "/lookbook",
  },
  openGraph: buildOpenGraph({
    title: "Lookbook — KORA",
    description:
      "Dört editoryal ağır gramajlı kurgu: Beton & Güneş, Stüdyo Ağırlığı, Kemik & Haki ve Sakin Ufuk.",
    images: [
      {
        url: "/images/lookbook/look-01-beton-gunes.jpg",
        alt: "KORA Lookbook — Beton & Güneş ağır gramajlı kombin",
      },
    ],
  }),
};

export default function LookbookPage() {
  return <LookbookClient />;
}
