import type { Product, ProductGalleryImage } from "./catalog";

export interface LookbookEntry {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  productSlugs: readonly string[];
}

export const LOOKBOOK_ENTRIES: readonly LookbookEntry[] = [
  {
    id: "look-01",
    slug: "look-01-beton-kemik",
    number: "01",
    title: "Beton & Kemik",
    subtitle: "Monokrom açık ton katmanlar",
    description:
      "Kemik tonlu 280 GSM boxy basic tişört üzerine 480 GSM ağır hoodie ve Sıcak Taş 380 GSM baggy gabardin pantolon. Kireçtaşı ve ham beton yüzeylerle uyumlu sade bir günlük kurgu.",
    image: "/images/lookbook/look-01-beton-kemik.png",
    alt: "Look 01: Kemik tişört, kemik ağır hoodie ve sıcak taş baggy gabardin pantolon kombini",
    productSlugs: [
      "kemik-280-boxy-tee",
      "kemik-480-oversize-hoodie",
      "amplum-baggy-gabardin-pantolon",
    ],
  },
  {
    id: "look-02",
    slug: "look-02-yikamali-antrasit",
    number: "02",
    title: "Yıkamalı Antrasit",
    subtitle: "Koyu nötr yüzeyler, yumuşak yıkama",
    description:
      "300 GSM yıkamalı antrasit tişört, 480 GSM crewneck sweatshirt ve RECTUS straight pileli kumaş pantolon. Mat koyu tonların bir arada kurduğu dengeli şehir silueti.",
    image: "/images/lookbook/look-02-yikamali-antrasit.png",
    alt: "Look 02: Yıkamalı antrasit tişört, antrasit crewneck ve straight pileli pantolon kombini",
    productSlugs: [
      "antrasit-300-yikamali-tee",
      "antrasit-480-crewneck",
      "rectus-straight-pileli-pantolon",
    ],
  },
  {
    id: "look-03",
    slug: "look-03-studyo-katmanlari",
    number: "03",
    title: "Stüdyo Katmanları",
    subtitle: "Toprak, taş ve lacivert geçişi",
    description:
      "290 GSM toprak rahat kesim tişört üzerine açık kullanılan 480 GSM sıcak taş fermuarlı hoodie ve VECTIS Gece Lacivert twill iş ceketi. Hareket alanı geniş katmanlama örneği.",
    image: "/images/lookbook/look-03-studyo-katmanlari.png",
    alt: "Look 03: Toprak tişört, sıcak taş fermuarlı hoodie ve lacivert twill iş ceketi kombini",
    productSlugs: [
      "toprak-290-relaxed-tee",
      "tas-480-zip-hoodie",
      "vectis-twill-is-ceketi",
    ],
  },
];

export function getLookbookForProduct(slug: string): LookbookEntry[] {
  return LOOKBOOK_ENTRIES.filter((entry) => entry.productSlugs.includes(slug));
}

export function getProductGallery(product: Product): ProductGalleryImage[] {
  const slides: ProductGalleryImage[] = [
    {
      src: product.image,
      alt: product.imageAlt,
      kind: "product",
    },
  ];

  if (product.backImage) {
    slides.push({
      src: product.backImage,
      alt: product.backAlt ?? `${product.name} sırt görünümü`,
      kind: "product",
      caption: "Sırt Baskı Detayı",
    });
  }

  slides.push({
    src: product.detailImage,
    alt: product.detailAlt,
    kind: "detail",
    ...(product.detailCaption ? { caption: product.detailCaption } : {}),
  });

  const matchingLooks = getLookbookForProduct(product.slug);
  for (const look of matchingLooks) {
    slides.push({
      src: look.image,
      alt: `${product.name} — Look ${look.number}: ${look.title}`,
      kind: "lookbook",
      caption: `Look ${look.number}: ${look.title}`,
    });
  }

  return slides;
}
