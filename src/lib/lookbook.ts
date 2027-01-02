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
    slug: "look-01-beton-gunes",
    number: "01",
    title: "Beton & Güneş",
    subtitle: "Brütalist ışık, kiremit çizgi",
    description:
      "Koyu betonun sertliğiyle ağır pamuk yüzeyin sakinliğini buluşturan açılış karesi. Kiremit kırmızısı güneş detayı, sade siyah-beyaz çizgilerle günlük forma karakter katıyor.",
    image: "/images/lookbook/look-01-beton-gunes.jpg",
    alt: "Look 01: Brütalist beton altında papatya ve kırmızı güneş baskılı ağır gramajlı tişört",
    productSlugs: ["grower-290-kemik-tisort"],
  },
  {
    id: "look-02",
    slug: "look-02-studyo-agirligi",
    number: "02",
    title: "Stüdyo Ağırlığı",
    subtitle: "Kemik French Terry, tok siluet",
    description:
      "480 GSM şardonsuz kemik hoodie'nin omuzda kendi ağırlığıyla kurduğu mimari duruş. İnce sürreal çizgi baskısı ve sıcak nötr stüdyo ışığıyla gürültüden uzak, net bir katman.",
    image: "/images/lookbook/look-02-studyo-agirligi.jpg",
    alt: "Look 02: Sıcak nötr stüdyoda kemik rengi ağır gramajlı baskılı hoodie giyen model",
    productSlugs: ["luna-480-kemik-hoodie"],
  },
  {
    id: "look-03",
    slug: "look-03-kemik-haki",
    number: "03",
    title: "Kemik & Haki",
    subtitle: "Sıcak kireçtaşı, rahat oran",
    description:
      "Düşük omuzlu beyaz-kemik süprem tişört üzerine açık kullanılan 480 GSM sıcak taş fermuarlı hoodie. Toprak ve haki tonlarla kurulan dingin, katmanlı bir denge.",
    image: "/images/lookbook/look-03-kemik-haki.jpg",
    alt: "Look 03: Sıcak kireçtaşı tonlu stüdyoda baskılı kemik tişört ve taş fermuarlı hoodie giyen model",
    productSlugs: ["janus-290-kemik-tisort", "tas-480-zip-hoodie"],
  },
  {
    id: "look-04",
    slug: "look-04-sakin-ufuk",
    number: "04",
    title: "Sakin Ufuk",
    subtitle: "Yalın çizgi, sakin kapanış",
    description:
      "Krem tonlu ağır pamuk gövde üzerinde kiremit yelkenli ve güneş illüstrasyonu. Abartıdan uzak, tek başına yeterli bir günlük parça.",
    image: "/images/lookbook/look-04-sakin-ufuk.jpg",
    alt: "Look 04: Sade duvara yaslanmış krem rengi kağıt gemi baskılı tişört giyen model",
    productSlugs: ["voyage-280-beyaz-tisort"],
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
