import type { Metadata } from "next";
import { WishlistClient } from "@/components/wishlist/WishlistClient";
import { buildOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "Favoriler",
  description:
    "KORA favori listeniz. Kaydettiğiniz baskılı ve basic tişört, hoodie, sweatshirt, ceket ve kumaş pantolonları görüntüleyin.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/favoriler",
  },
  openGraph: buildOpenGraph({
    title: "Favoriler — KORA",
    description:
      "Kaydettiğiniz KORA parçalarını inceleyin, beden seçin veya tek tıkla sepete ekleyin.",
  }),
};

export default function FavorilerPage() {
  return <WishlistClient />;
}
