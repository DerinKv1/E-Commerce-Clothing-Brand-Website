export type CategorySlug =
  | "tisort"
  | "basic-tisort"
  | "hoodie"
  | "sweatshirt"
  | "zip-hoodie"
  | "ceket"
  | "pantolon";

export type ProductSeries = "basic" | "graphic";

export type ColorToken =
  | "beyaz"
  | "kemik"
  | "tas"
  | "toprak"
  | "haki"
  | "antrasit"
  | "siyah"
  | "lacivert"
  | "bordo"
  | "adacayi"
  | "tas-mavi";

export type FitType = "Boxy" | "Oversize" | "Relaxed" | "Straight" | "Baggy";

export type SizeLabel = "XS" | "S" | "M" | "L" | "XL";

export interface ColorMeta {
  token: ColorToken;
  label: string;
  hex: string;
  needsBorder: boolean;
  borderHex?: string;
}

export interface CategoryMeta {
  slug: CategorySlug;
  label: string;
  shortLabel: string;
  description: string;
  gsmRange: string;
  priceRange: string;
  coverImage: string;
  coverAlt: string;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  kind: "product" | "detail" | "lookbook";
  caption?: string;
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  category: CategorySlug;
  series: ProductSeries;
  printTitle?: string;
  price: number;
  gsmValue: number;
  gsmLabel: string;
  fabricLabel: string;
  fit: FitType;
  color: ColorToken;
  colorLabel: string;
  featured: boolean;
  featuredOrder: number;
  releaseOrder: number;
  sizes: readonly SizeLabel[];
  stock: Partial<Record<SizeLabel, number>>;
  siblingSlugs: readonly string[];
  image: string;
  imageAlt: string;
  backImage?: string;
  backAlt?: string;
  detailImage: string;
  detailAlt: string;
  detailCaption?: string;
  description: string;
  composition: string;
  fitNotes: string;
  careInstructions: readonly string[];
  shippingNote: string;
}

export const LOW_STOCK_THRESHOLD = 2;

export const APPAREL_SIZES: readonly SizeLabel[] = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
];

export const ALL_SIZES: readonly SizeLabel[] = ["XS", "S", "M", "L", "XL"];

export const ALL_FITS: readonly FitType[] = [
  "Boxy",
  "Oversize",
  "Relaxed",
  "Straight",
  "Baggy",
];

export const COLOR_META: Record<ColorToken, ColorMeta> = {
  beyaz: {
    token: "beyaz",
    label: "Beyaz",
    hex: "#F4F3EF",
    needsBorder: true,
    borderHex: "#8C867C",
  },
  kemik: {
    token: "kemik",
    label: "Kemik",
    hex: "#EAE5DC",
    needsBorder: true,
    borderHex: "#8C867C",
  },
  tas: {
    token: "tas",
    label: "Sıcak Taş",
    hex: "#D8D0C3",
    needsBorder: true,
    borderHex: "#8C867C",
  },
  toprak: {
    token: "toprak",
    label: "Toprak",
    hex: "#7C5C47",
    needsBorder: false,
  },
  haki: {
    token: "haki",
    label: "Haki",
    hex: "#585D4A",
    needsBorder: false,
  },
  adacayi: {
    token: "adacayi",
    label: "Adaçayı",
    hex: "#6F7F72",
    needsBorder: false,
  },
  "tas-mavi": {
    token: "tas-mavi",
    label: "Puslu Mavi",
    hex: "#6E8291",
    needsBorder: false,
  },
  lacivert: {
    token: "lacivert",
    label: "Gece Lacivert",
    hex: "#1F2A3C",
    needsBorder: false,
  },
  bordo: {
    token: "bordo",
    label: "Mürdüm Bordo",
    hex: "#5C2C35",
    needsBorder: false,
  },
  antrasit: {
    token: "antrasit",
    label: "Antrasit",
    hex: "#343432",
    needsBorder: false,
  },
  siyah: {
    token: "siyah",
    label: "Yıkamalı Siyah",
    hex: "#1E1E1D",
    needsBorder: false,
  },
};

export const CATEGORIES: readonly CategoryMeta[] = [
  {
    slug: "tisort",
    label: "Baskılı Tişört",
    shortLabel: "Baskılı Tişört",
    description:
      "Latince ve çok dilli mikro tipografi ile geometrik stüdyo çizimleri. 280–300 GSM nefes alan su bazlı baskı.",
    gsmRange: "280–300 GSM",
    priceRange: "₺1.390–₺1.590",
    coverImage: "/images/products/silentium-290-tisort.png",
    coverAlt: "SILENTIUM 290 GSM Gece Lacivert baskılı tişört stüdyo görünümü",
  },
  {
    slug: "basic-tisort",
    label: "Basic Tişört",
    shortLabel: "Basic Tişört",
    description:
      "Formunu koruyan kalın süprem örgü, tok yaka ribanası ve baskısız sade günlük kesimler.",
    gsmRange: "280–300 GSM",
    priceRange: "₺1.190–₺1.490",
    coverImage: "/images/products/kemik-280-boxy-tee.png",
    coverAlt: "Kemik 280 Boxy Basic Tişört stüdyo görünümü",
  },
  {
    slug: "hoodie",
    label: "Oversize Hoodie",
    shortLabel: "Hoodie",
    description:
      "İç yüzeyi ilmekli ağır üç iplik şardonsuz kumaş, çift katlı kapüşon; düz ve sırt baskılı seçenekler.",
    gsmRange: "460–520 GSM",
    priceRange: "₺2.690–₺3.490",
    coverImage: "/images/products/siyah-520-heavy-hoodie.png",
    coverAlt: "Yıkamalı Siyah 520 Hoodie stüdyo görünümü",
  },
  {
    slug: "sweatshirt",
    label: "Crewneck Sweatshirt",
    shortLabel: "Sweatshirt",
    description:
      "Yüksek gramajlı tok duruş, sade bisiklet yaka mimarisi ve zamanla yumuşayan pamuk yüzeyi.",
    gsmRange: "460–480 GSM",
    priceRange: "₺2.390–₺2.790",
    coverImage: "/images/products/solis-480-crewneck.png",
    coverAlt: "SOLIS 480 Adaçayı crewneck sweatshirt stüdyo görünümü",
  },
  {
    slug: "zip-hoodie",
    label: "Zip-Up Hoodie",
    shortLabel: "Zip Hoodie",
    description:
      "Tam boy metal fermuarlı ağır örme siluet, katmanlar arası kolay geçiş için dengeli hacim.",
    gsmRange: "480–500 GSM",
    priceRange: "₺2.990–₺3.190",
    coverImage: "/images/products/siyah-500-zip-hoodie.png",
    coverAlt: "Yıkamalı Siyah 500 Zip Hoodie stüdyo görünümü",
  },
  {
    slug: "ceket",
    label: "Ceket",
    shortLabel: "Ceket",
    description:
      "Ağır dokuma pamuk twill iş ceketi ve mat teknik kumaş kapüşonlu rüzgârlık.",
    gsmRange: "340–420 GSM",
    priceRange: "₺4.290–₺4.690",
    coverImage: "/images/products/vectis-twill-is-ceketi.png",
    coverAlt: "VECTIS Gece Lacivert twill iş ceketi stüdyo görünümü",
  },
  {
    slug: "pantolon",
    label: "Kumaş Pantolon",
    shortLabel: "Pantolon",
    description:
      "Kot olmayan, straight pileli ve baggy gabardin formlarda dokuma günlük pantolonlar.",
    gsmRange: "310–380 GSM",
    priceRange: "₺2.890–₺3.190",
    coverImage: "/images/products/rectus-straight-pileli-pantolon.png",
    coverAlt: "RECTUS Antrasit straight pileli kumaş pantolon stüdyo görünümü",
  },
];

export const HOME_CATEGORIES: readonly CategoryMeta[] = CATEGORIES.slice(0, 4);

const STANDARD_CARE_KNIT: readonly string[] = [
  "30°C'de ters çevirerek benzer renklerle yıkayın.",
  "Ağartıcı ve optik beyazlatıcı kullanmayın.",
  "Formunu koruması için kurutma makinesi yerine sererek kurutun.",
  "Düşük ısıda, baskısız yüzeyden tersten ütüleyin.",
];

const STANDARD_CARE_WOVEN: readonly string[] = [
  "30°C'de hassas programda ters çevirerek yıkayın veya kuru temizleme yapın.",
  "Ağartıcı ve kurutma makinesi kullanmayın.",
  "Askıda formunu koruyarak gölgede kurutun.",
  "Orta-düşük ısıda, buhar destekli ve tersten ütüleyin.",
];

const STANDARD_SHIPPING_NOTE =
  "İstanbul içi ve yurt geneli standart kargo ₺149; indirim sonrası ₺2.500 ve üzeri siparişlerde ücretsizdir. Ekspres kargo ₺249'dur (demo sipariştir, gerçek gönderim yapılmaz).";

const BASIC_TEE_SIBLINGS = [
  "beyaz-280-boxy-basic-tee",
  "siyah-290-relaxed-basic-tee",
  "kemik-280-boxy-tee",
  "zeytin-280-boxy-tee",
  "toprak-290-relaxed-tee",
  "antrasit-300-yikamali-tee",
] as const;

const GRAPHIC_TEE_SIBLINGS = [
  "brewer-280-beyaz-tisort",
  "thinker-280-kemik-tisort",
  "grower-290-kemik-tisort",
  "collector-300-beyaz-tisort",
  "musician-280-beyaz-tisort",
  "orizon-280-beyaz-tisort",
  "monolith-300-siyah-tisort",
  "silentium-290-tisort",
  "fatum-290-tisort",
  "forma-280-tisort",
  "tempo-290-tisort",
  "kobo-300-tisort",
  "aether-280-tisort",
] as const;

const HOODIE_SIBLINGS = [
  "wanderer-480-kemik-hoodie",
  "roamer-460-tas-hoodie",
  "tas-460-oversize-hoodie",
  "kemik-480-oversize-hoodie",
  "haki-480-boxy-hoodie",
  "siyah-520-heavy-hoodie",
  "noctis-500-sirt-baskili-hoodie",
  "umbra-480-hoodie",
] as const;

const CREWNECK_SIBLINGS = [
  "kemik-460-crewneck",
  "antrasit-480-crewneck",
  "solis-480-crewneck",
] as const;

const ZIP_SIBLINGS = [
  "tas-480-zip-hoodie",
  "siyah-500-zip-hoodie",
] as const;

const JACKET_SIBLINGS = [
  "vectis-twill-is-ceketi",
  "nimbus-teknik-ruzgarlik",
] as const;

const TROUSER_SIBLINGS = [
  "rectus-straight-pileli-pantolon",
  "amplum-baggy-gabardin-pantolon",
] as const;

export const PRODUCTS: readonly Product[] = [
  // --- BASIC TIŞÖRT (6) ---
  {
    slug: "beyaz-280-boxy-basic-tee",
    sku: "KORA-TS-280-BYZ",
    name: "Beyaz 280 Boxy Basic Tişört",
    category: "basic-tisort",
    series: "basic",
    price: 1190,
    gsmValue: 280,
    gsmLabel: "280 GSM",
    fabricLabel: "Ağır Süprem Pamuk",
    fit: "Boxy",
    color: "beyaz",
    colorLabel: "Beyaz",
    featured: false,
    featuredOrder: 9,
    releaseOrder: 26,
    sizes: APPAREL_SIZES,
    stock: { XS: 4, S: 6, M: 8, L: 6, XL: 4 },
    siblingSlugs: BASIC_TEE_SIBLINGS.filter((s) => s !== "beyaz-280-boxy-basic-tee"),
    image: "/images/products/beyaz-280-boxy-basic-tee.png",
    imageAlt: "Optik beyaz rengi 280 GSM boxy kesim ağır gramajlı basic tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "280 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "İç göstermeyen 280 GSM mat optik beyaz süprem pamuklu kumaştan üretilen boxy basic tişört. Geniş omuz hattı ve kalın ribana yaka bandıyla dört mevsim temel katman olarak tasarlandı.",
    composition: "%100 pamuk, sık örülmüş mat yüzeyli ağır süprem jarse (280 GSM).",
    fitNotes:
      "Boxy kesim: omuzda geniş, boyda dengelidir. Daha oturmuş bir duruş için bir beden küçük tercih edilebilir.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "siyah-290-relaxed-basic-tee",
    sku: "KORA-TS-290-SYH",
    name: "Siyah 290 Rahat Kesim Basic Tişört",
    category: "basic-tisort",
    series: "basic",
    price: 1290,
    gsmValue: 290,
    gsmLabel: "290 GSM",
    fabricLabel: "Ağır Süprem Pamuk",
    fit: "Relaxed",
    color: "siyah",
    colorLabel: "Yıkamalı Siyah",
    featured: false,
    featuredOrder: 10,
    releaseOrder: 27,
    sizes: APPAREL_SIZES,
    stock: { XS: 4, S: 7, M: 8, L: 6, XL: 3 },
    siblingSlugs: BASIC_TEE_SIBLINGS.filter((s) => s !== "siyah-290-relaxed-basic-tee"),
    image: "/images/products/siyah-290-relaxed-basic-tee.png",
    imageAlt: "Yıkamalı siyah rengi 290 GSM rahat kesim ağır gramajlı basic tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "290 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Derin mat siyah tonunda 290 GSM rahat kesim basic tişört. Parlamayan kuru yüzeyi ve sarkmayan yaka ribanasıyla tekil veya ceket içi kullanıma hazırdır.",
    composition: "%100 pamuk, ön yıkamalı ağır süprem jarse (290 GSM).",
    fitNotes:
      "Relaxed kesim: omuzdan aşağı düz ve dengeli iner. Günlük bedeninizi tercih edebilirsiniz.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "kemik-280-boxy-tee",
    sku: "KORA-TS-280-KMK",
    name: "Kemik 280 Boxy Tişört",
    category: "basic-tisort",
    series: "basic",
    price: 1190,
    gsmValue: 280,
    gsmLabel: "280 GSM",
    fabricLabel: "Ağır Süprem Pamuk",
    fit: "Boxy",
    color: "kemik",
    colorLabel: "Kemik",
    featured: true,
    featuredOrder: 3,
    releaseOrder: 10,
    sizes: APPAREL_SIZES,
    stock: { XS: 4, S: 6, M: 8, L: 5, XL: 2 },
    siblingSlugs: BASIC_TEE_SIBLINGS.filter((s) => s !== "kemik-280-boxy-tee"),
    image: "/images/products/kemik-280-boxy-tee.png",
    imageAlt: "Kemik rengi 280 GSM boxy kesim ağır gramajlı basic tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "280 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Kemik tonunda 280 GSM ağır süprem pamuklu kumaştan üretilen boxy basic tişört. Geniş omuz hattı ve kısa-dengeli gövde boyuyla tek başına ya da dış katmanların altında net bir siluet kurar.",
    composition: "%100 pamuk, sık örülmüş mat yüzeyli ağır süprem jarse (280 GSM).",
    fitNotes:
      "Boxy kesim: gövdede geniş, boyda dengelidir. Daha oturmuş bir duruş için bir beden küçük tercih edilebilir.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "zeytin-280-boxy-tee",
    sku: "KORA-TS-280-ZYT",
    name: "Zeytin 280 Boxy Tişört",
    category: "basic-tisort",
    series: "basic",
    price: 1290,
    gsmValue: 280,
    gsmLabel: "280 GSM",
    fabricLabel: "Ağır Süprem Pamuk",
    fit: "Boxy",
    color: "haki",
    colorLabel: "Haki",
    featured: false,
    featuredOrder: 12,
    releaseOrder: 11,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 5, M: 6, L: 4, XL: 0 },
    siblingSlugs: BASIC_TEE_SIBLINGS.filter((s) => s !== "zeytin-280-boxy-tee"),
    image: "/images/products/zeytin-280-boxy-tee.png",
    imageAlt: "Zeytin haki rengi 280 GSM boxy kesim ağır gramajlı basic tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "280 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Mat zeytin haki tonunda 280 GSM ağır süprem basic tişört. Kalın ribana yaka bandı ilk yıkamadan sonra sarkmadan formunu korur ve açık tonlu katmanlarla kolay eşleşir.",
    composition: "%100 pamuk, sık örülmüş mat yüzeyli ağır süprem jarse (280 GSM).",
    fitNotes:
      "Boxy kesim: düşük omuz ve geniş gövde hacmi sunar. Günlük bedeninizi alabilirsiniz.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "toprak-290-relaxed-tee",
    sku: "KORA-TS-290-TPR",
    name: "Toprak 290 Rahat Kesim Tişört",
    category: "basic-tisort",
    series: "basic",
    price: 1390,
    gsmValue: 290,
    gsmLabel: "290 GSM",
    fabricLabel: "Ağır Süprem Pamuk",
    fit: "Relaxed",
    color: "toprak",
    colorLabel: "Toprak",
    featured: false,
    featuredOrder: 13,
    releaseOrder: 12,
    sizes: APPAREL_SIZES,
    stock: { XS: 0, S: 4, M: 7, L: 3, XL: 2 },
    siblingSlugs: BASIC_TEE_SIBLINGS.filter((s) => s !== "toprak-290-relaxed-tee"),
    image: "/images/products/toprak-290-relaxed-tee.png",
    imageAlt: "Toprak kahvesi rengi 290 GSM rahat kesim basic tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "280–300 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Kuru toprak tonunda 290 GSM rahat kesim basic tişört. Boxy forma göre biraz daha uzun gövde hattı ve tok düşüşüyle sıcak taş ve kemik katmanlarla doğal bir kontrast yaratır.",
    composition: "%100 pamuk, tok tutumlu ağır süprem jarse (290 GSM).",
    fitNotes:
      "Relaxed kesim: omuzdan aşağı düz ve rahat iner. Standart günlük bedeninizi tercih edin.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "antrasit-300-yikamali-tee",
    sku: "KORA-TS-300-ANT",
    name: "Antrasit 300 Yıkamalı Tişört",
    category: "basic-tisort",
    series: "basic",
    price: 1490,
    gsmValue: 300,
    gsmLabel: "300 GSM",
    fabricLabel: "Yıkamalı Ağır Jarse",
    fit: "Oversize",
    color: "antrasit",
    colorLabel: "Antrasit",
    featured: false,
    featuredOrder: 11,
    releaseOrder: 14,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 4, M: 5, L: 6, XL: 2 },
    siblingSlugs: BASIC_TEE_SIBLINGS.filter((s) => s !== "antrasit-300-yikamali-tee"),
    image: "/images/products/antrasit-300-yikamali-tee.png",
    imageAlt: "Yıkamalı antrasit rengi 300 GSM oversize basic tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "Ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "En ağır basic tişört gövdemiz olan 300 GSM yıkamalı antrasit model. Pigment yıkama etkisi dikiş hatlarında hafif ton farkı oluşturur ve her parçaya sade, giyilmiş bir karakter katar.",
    composition: "%100 pamuk, enzim ve hafif pigment yıkamalı ağır jarse (300 GSM).",
    fitNotes:
      "Oversize kesim: geniş göğüs, uzun kol ağzı ve rahat omuz düşüşü. Tam bol görünüm için kendi bedeninizi seçin.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },

  // --- BASKILI TIŞÖRT (13) ---
  {
    slug: "brewer-280-beyaz-tisort",
    sku: "KORA-GT-280-BRW",
    name: "BREWER 280 Tişört",
    category: "tisort",
    series: "graphic",
    printTitle: "BREWER",
    price: 1490,
    gsmValue: 280,
    gsmLabel: "280 GSM",
    fabricLabel: "Emprime Baskılı Süprem",
    fit: "Relaxed",
    color: "beyaz",
    colorLabel: "Beyaz",
    featured: false,
    featuredOrder: 11,
    releaseOrder: 30,
    sizes: APPAREL_SIZES,
    stock: { XS: 4, S: 6, M: 8, L: 6, XL: 3 },
    siblingSlugs: GRAPHIC_TEE_SIBLINGS.filter((s) => s !== "brewer-280-beyaz-tisort"),
    image: "/images/products/brewer-280-beyaz-tisort.png",
    imageAlt: "Beyaz rengi 280 GSM BREWER kahve demleyen karakter illüstrasyonlu tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "280 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "KORA Karakter Serisi'nden BREWER: mat optik beyaz 280 GSM rahat kesim gövde üzerinde adaçayı önlüklü, terakota ibrikli üçüncü dalga kahve ritüeli illüstrasyonu.",
    composition: "%100 pamuk, sık örülmüş mat süprem jarse (280 GSM), nefes alan su bazlı emprime baskı.",
    fitNotes:
      "Relaxed kesim: omuzdan düz iner, günlük hareket alanı sunar.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "thinker-280-kemik-tisort",
    sku: "KORA-GT-280-THK",
    name: "THINKER 280 Tişört",
    category: "tisort",
    series: "graphic",
    printTitle: "THINKER",
    price: 1490,
    gsmValue: 280,
    gsmLabel: "280 GSM",
    fabricLabel: "Emprime Baskılı Süprem",
    fit: "Boxy",
    color: "kemik",
    colorLabel: "Kemik",
    featured: false,
    featuredOrder: 12,
    releaseOrder: 31,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 5, M: 8, L: 5, XL: 3 },
    siblingSlugs: GRAPHIC_TEE_SIBLINGS.filter((s) => s !== "thinker-280-kemik-tisort"),
    image: "/images/products/thinker-280-kemik-tisort.png",
    imageAlt: "Kemik rengi 280 GSM THINKER kitap okuyan karakter illüstrasyonlu tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "280 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "KORA Karakter Serisi'nden THINKER: kemik tonu 280 GSM boxy gövde üzerinde sade çizgiyle kitap okuyan sakin figür ve zarif serif isim baskısı.",
    composition: "%100 pamuk, mat yüzeyli ağır süprem jarse (280 GSM), su bazlı emprime baskı.",
    fitNotes:
      "Boxy kesim: omuzda geniş, boyda dengelidir.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "grower-290-kemik-tisort",
    sku: "KORA-GT-290-GRW",
    name: "GROWER 290 Tişört",
    category: "tisort",
    series: "graphic",
    printTitle: "GROWER",
    price: 1590,
    gsmValue: 290,
    gsmLabel: "290 GSM",
    fabricLabel: "Emprime Baskılı Süprem",
    fit: "Relaxed",
    color: "kemik",
    colorLabel: "Kemik",
    featured: false,
    featuredOrder: 13,
    releaseOrder: 32,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 6, M: 7, L: 5, XL: 2 },
    siblingSlugs: GRAPHIC_TEE_SIBLINGS.filter((s) => s !== "grower-290-kemik-tisort"),
    image: "/images/products/grower-290-kemik-tisort.png",
    imageAlt: "Kemik rengi 290 GSM GROWER bitki sulayan karakter illüstrasyonlu tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "290 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "KORA Karakter Serisi'nden GROWER: kemik tonu 290 GSM ağır süprem gövde üzerinde adaçayı tulum ve terakota sulama kabıyla bitki bakım illüstrasyonu.",
    composition: "%100 pamuk, ön yıkamalı ağır süprem jarse (290 GSM), nefes alan su bazlı baskı.",
    fitNotes:
      "Relaxed kesim: standart günlük bedeninizi tercih edebilirsiniz.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "collector-300-beyaz-tisort",
    sku: "KORA-GT-300-CLC",
    name: "COLLECTOR 300 Tişört",
    category: "tisort",
    series: "graphic",
    printTitle: "COLLECTOR",
    price: 1590,
    gsmValue: 300,
    gsmLabel: "300 GSM",
    fabricLabel: "Yıkamalı Baskılı Jarse",
    fit: "Oversize",
    color: "beyaz",
    colorLabel: "Beyaz",
    featured: false,
    featuredOrder: 14,
    releaseOrder: 33,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 6, M: 8, L: 6, XL: 3 },
    siblingSlugs: GRAPHIC_TEE_SIBLINGS.filter((s) => s !== "collector-300-beyaz-tisort"),
    image: "/images/products/collector-300-beyaz-tisort.png",
    imageAlt: "Beyaz rengi 300 GSM COLLECTOR plak dinleyen karakter illüstrasyonlu tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "300 GSM yıkamalı ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "KORA Karakter Serisi'nden COLLECTOR: optik mat beyaz 300 GSM oversize gövde üzerinde pikap ve kulaklık detaylı plak koleksiyoneri illüstrasyonu.",
    composition: "%100 pamuk, enzim yıkamalı ağır jarse (300 GSM), nefes alan su bazlı emprime baskı.",
    fitNotes:
      "Oversize kesim: düşük omuzlu ve ferah hacimlidir.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "musician-280-beyaz-tisort",
    sku: "KORA-GT-280-MSC",
    name: "MUSICIAN 280 Tişört",
    category: "tisort",
    series: "graphic",
    printTitle: "MUSICIAN",
    price: 1490,
    gsmValue: 280,
    gsmLabel: "280 GSM",
    fabricLabel: "Emprime Baskılı Süprem",
    fit: "Relaxed",
    color: "beyaz",
    colorLabel: "Beyaz",
    featured: false,
    featuredOrder: 15,
    releaseOrder: 34,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 5, M: 7, L: 5, XL: 2 },
    siblingSlugs: GRAPHIC_TEE_SIBLINGS.filter((s) => s !== "musician-280-beyaz-tisort"),
    image: "/images/products/musician-280-beyaz-tisort.png",
    imageAlt: "Beyaz rengi 280 GSM MUSICIAN akustik gitar çalan karakter illüstrasyonlu tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "280 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "KORA Karakter Serisi'nden MUSICIAN: mat optik beyaz 280 GSM rahat kesim gövde üzerinde taburede akustik gitar çalan sakin figür illüstrasyonu.",
    composition: "%100 pamuk, sık örülmüş mat süprem jarse (280 GSM), nefes alan su bazlı baskı.",
    fitNotes:
      "Relaxed kesim: omuzdan düz iner, günlük kullanıma uygundur.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "orizon-280-beyaz-tisort",
    sku: "KORA-GT-280-ORZ",
    name: "ORIZON 280 Tişört",
    category: "tisort",
    series: "graphic",
    printTitle: "ATELIER · LAMP",
    price: 1390,
    gsmValue: 280,
    gsmLabel: "280 GSM",
    fabricLabel: "Emprime Baskılı Süprem",
    fit: "Oversize",
    color: "beyaz",
    colorLabel: "Beyaz",
    featured: false,
    featuredOrder: 11,
    releaseOrder: 28,
    sizes: APPAREL_SIZES,
    stock: { XS: 4, S: 6, M: 8, L: 6, XL: 3 },
    siblingSlugs: GRAPHIC_TEE_SIBLINGS.filter((s) => s !== "orizon-280-beyaz-tisort"),
    image: "/images/products/orizon-280-beyaz-tisort.png",
    imageAlt: "Beyaz rengi 280 GSM stüdyo lambası ve terakota vazo illüstrasyonlu baskılı tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "280 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Mat optik beyaz 280 GSM oversize gövde üzerinde ince çizgi stüdyo lambası, yumuşak ışık huzmesi ve terakota vazoda yaprak illüstrasyonu yer alır. Sakin atölye atmosferini yansıtan nefes alan su bazlı baskı.",
    composition: "%100 pamuk, sık örülmüş mat süprem jarse (280 GSM), su bazlı emprime baskı.",
    fitNotes:
      "Oversize kesim: düşük omuzlu ve ferah hacimlidir. Tam oturmuş bir siluet için bir beden küçük seçilebilir.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "monolith-300-siyah-tisort",
    sku: "KORA-GT-300-MON",
    name: "MONOLITH 300 Tişört",
    category: "tisort",
    series: "graphic",
    printTitle: "SOLITUDO · 300",
    price: 1490,
    gsmValue: 300,
    gsmLabel: "300 GSM",
    fabricLabel: "Yıkamalı Baskılı Jarse",
    fit: "Boxy",
    color: "siyah",
    colorLabel: "Yıkamalı Siyah",
    featured: false,
    featuredOrder: 12,
    releaseOrder: 29,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 6, M: 8, L: 5, XL: 3 },
    siblingSlugs: GRAPHIC_TEE_SIBLINGS.filter((s) => s !== "monolith-300-siyah-tisort"),
    image: "/images/products/monolith-300-siyah-tisort.png",
    imageAlt: "Yıkamalı siyah rengi 300 GSM güneşe bakan oturan figür illüstrasyonlu tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "300 GSM yıkamalı ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Yıkamalı siyah 300 GSM boxy gövde üzerinde sıcak günbatımı küresi ve düşünen figür illüstrasyonu. Koyu kumaşla kesintisiz bütünleşen mat, yüksek çözünürlüklü baskı.",
    composition: "%100 pamuk, ön yıkamalı ağır jarse (300 GSM), nefes alan su bazlı emprime baskı.",
    fitNotes:
      "Boxy kesim: omuzda geniş, boyda dengelidir. Günlük bedeninizi tercih edebilirsiniz.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "silentium-290-tisort",
    sku: "KORA-GT-290-SIL",
    name: "SILENTIUM 290 Tişört",
    category: "tisort",
    series: "graphic",
    printTitle: "SILENTIUM · MMXXVII",
    price: 1490,
    gsmValue: 290,
    gsmLabel: "290 GSM",
    fabricLabel: "Emprime Baskılı Süprem",
    fit: "Oversize",
    color: "lacivert",
    colorLabel: "Gece Lacivert",
    featured: true,
    featuredOrder: 1,
    releaseOrder: 25,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 5, M: 8, L: 6, XL: 3 },
    siblingSlugs: GRAPHIC_TEE_SIBLINGS.filter((s) => s !== "silentium-290-tisort"),
    image: "/images/products/silentium-290-tisort.png",
    imageAlt: "Gece Lacivert rengi 290 GSM SILENTIUM Latince serif baskılı tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "290 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Sessizlik ve yalın biçim üzerine kurulu SILENTIUM serisi. Gece Lacivert 290 GSM ağır süprem gövde üzerinde göğüs ortasında ince çizgili kemik tonlu Latince serif tipografi taşır.",
    composition: "%100 pamuk, sık örülmüş mat süprem jarse (290 GSM), nefes alan su bazlı emprime baskı.",
    fitNotes:
      "Oversize kesim: düşük omuzlu ve ferah hacimlidir. Tam oturmuş bir siluet için bir beden küçük seçilebilir.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "fatum-290-tisort",
    sku: "KORA-GT-290-FAT",
    name: "FATUM 290 Tişört",
    category: "tisort",
    series: "graphic",
    printTitle: "MELT · TERACOTA",
    price: 1490,
    gsmValue: 290,
    gsmLabel: "290 GSM",
    fabricLabel: "Emprime Baskılı Süprem",
    fit: "Boxy",
    color: "kemik",
    colorLabel: "Kemik",
    featured: false,
    featuredOrder: 9,
    releaseOrder: 24,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 4, M: 7, L: 5, XL: 2 },
    siblingSlugs: GRAPHIC_TEE_SIBLINGS.filter((s) => s !== "fatum-290-tisort"),
    image: "/images/products/fatum-290-tisort.png",
    imageAlt: "Kemik rengi 290 GSM yumuşatılmış terakota tonlu sürreal rende illüstrasyonlu tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "290 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Kemik tonunda 290 GSM boxy tişört üzerinde KORA paletine yumuşatılmış soluk terakota ve ince siyah çizgiyle işlenmiş sürreal rende illüstrasyonu.",
    composition: "%100 pamuk, ağır süprem jarse (290 GSM), yumuşak dokulu su bazlı baskı.",
    fitNotes:
      "Boxy kesim: geniş omuz ve kalça üstü dengeli gövde boyu.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "forma-280-tisort",
    sku: "KORA-GT-280-FRM",
    name: "FORMA 280 Tişört",
    category: "tisort",
    series: "graphic",
    printTitle: "PORTA · 01",
    price: 1390,
    gsmValue: 280,
    gsmLabel: "280 GSM",
    fabricLabel: "Emprime Baskılı Süprem",
    fit: "Boxy",
    color: "kemik",
    colorLabel: "Kemik",
    featured: false,
    featuredOrder: 10,
    releaseOrder: 23,
    sizes: APPAREL_SIZES,
    stock: { XS: 4, S: 6, M: 8, L: 5, XL: 3 },
    siblingSlugs: GRAPHIC_TEE_SIBLINGS.filter((s) => s !== "forma-280-tisort"),
    image: "/images/products/forma-280-tisort.png",
    imageAlt: "Kemik rengi 280 GSM taş kemer ve gün doğumu kapısı illüstrasyonlu tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "280 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Kemik beyazı 280 GSM boxy gövde üzerinde taş kemer içinden görünen yeşil vadiler ve sıcak terakota güneş illüstrasyonu. Mimari dengeyle sakin bir odak noktası kurar.",
    composition: "%100 pamuk, mat yüzeyli ağır süprem jarse (280 GSM), su bazlı emprime baskı.",
    fitNotes:
      "Boxy kesim: omuzda geniş, boyda dengelidir.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "tempo-290-tisort",
    sku: "KORA-GT-290-TMP",
    name: "TEMPO 290 Tişört",
    category: "tisort",
    series: "graphic",
    printTitle: "RITUALE · 290",
    price: 1490,
    gsmValue: 290,
    gsmLabel: "290 GSM",
    fabricLabel: "Emprime Baskılı Süprem",
    fit: "Relaxed",
    color: "beyaz",
    colorLabel: "Beyaz",
    featured: false,
    featuredOrder: 14,
    releaseOrder: 22,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 5, M: 6, L: 4, XL: 2 },
    siblingSlugs: GRAPHIC_TEE_SIBLINGS.filter((s) => s !== "tempo-290-tisort"),
    image: "/images/products/tempo-290-tisort.png",
    imageAlt: "Beyaz rengi 290 GSM adaçayı çaydanlık ve terakota fincan illüstrasyonlu tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "290 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Yavaş tempo ve günlük ritüel vurgusu. Optik mat beyaz 290 GSM gövde üzerinde adaçayı yeşili çaydanlık, terakota fincan ve ince güneş ışınları illüstrasyonu.",
    composition: "%100 pamuk, ön yıkamalı ağır süprem jarse (290 GSM), nefes alan emprime baskı.",
    fitNotes:
      "Relaxed kesim: omuzdan düz iner, günlük hareket alanı sunar.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "kobo-300-tisort",
    sku: "KORA-GT-300-KOB",
    name: "KŌBŌ 300 Tişört",
    category: "tisort",
    series: "graphic",
    printTitle: "NAVIGIUM · 300",
    price: 1590,
    gsmValue: 300,
    gsmLabel: "300 GSM",
    fabricLabel: "Yıkamalı Baskılı Jarse",
    fit: "Oversize",
    color: "kemik",
    colorLabel: "Kemik",
    featured: false,
    featuredOrder: 15,
    releaseOrder: 21,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 5, M: 7, L: 5, XL: 3 },
    siblingSlugs: GRAPHIC_TEE_SIBLINGS.filter((s) => s !== "kobo-300-tisort"),
    image: "/images/products/kobo-300-tisort.png",
    imageAlt: "Kemik rengi 300 GSM kağıt gemi, lacivert dalgalar ve terakota yelken illüstrasyonlu tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "300 GSM yıkamalı ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "300 GSM ağır süprem kemik gövde üzerinde gece laciverti dalgalar, terakota yelkenli kağıt gemi ve sakin güneş illüstrasyonu.",
    composition: "%100 pamuk, enzim yıkamalı ağır jarse (300 GSM), su bazlı emprime baskı.",
    fitNotes:
      "Oversize kesim: geniş göğüs ve uzun kol boyuyla tok duruş.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "aether-280-tisort",
    sku: "KORA-GT-280-AET",
    name: "AETHER 280 Tişört",
    category: "tisort",
    series: "graphic",
    printTitle: "AETHER",
    price: 1390,
    gsmValue: 280,
    gsmLabel: "280 GSM",
    fabricLabel: "Emprime Baskılı Süprem",
    fit: "Relaxed",
    color: "siyah",
    colorLabel: "Yıkamalı Siyah",
    featured: false,
    featuredOrder: 16,
    releaseOrder: 20,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 5, M: 8, L: 6, XL: 2 },
    siblingSlugs: GRAPHIC_TEE_SIBLINGS.filter((s) => s !== "aether-280-tisort"),
    image: "/images/products/aether-280-tisort.png",
    imageAlt: "Yıkamalı Siyah 280 GSM AETHER meridyen çizimli tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "280 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Yıkamalı Siyah 280 GSM süprem gövde üzerinde ince meridyen pusula halkası ve klasik serif 'AETHER' yazısı. Koyu nötr kombinlerde abartısız bir odak noktası kurar.",
    composition: "%100 pamuk, sık örülmüş mat süprem jarse (280 GSM), nefes alan su bazlı baskı.",
    fitNotes:
      "Relaxed kesim: standart günlük bedeninizi seçebilirsiniz.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },

  // --- HOODIE (8: 2 Basic + 6 Graphic) ---
  {
    slug: "wanderer-480-kemik-hoodie",
    sku: "KORA-HD-480-WND",
    name: "WANDERER 480 Baskılı Hoodie",
    category: "hoodie",
    series: "graphic",
    printTitle: "WANDERER",
    price: 2990,
    gsmValue: 480,
    gsmLabel: "480 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Oversize",
    color: "kemik",
    colorLabel: "Kemik",
    featured: false,
    featuredOrder: 16,
    releaseOrder: 35,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 5, M: 7, L: 5, XL: 2 },
    siblingSlugs: HOODIE_SIBLINGS.filter((s) => s !== "wanderer-480-kemik-hoodie"),
    image: "/images/products/wanderer-480-kemik-hoodie.png",
    imageAlt: "Kemik rengi 480 GSM WANDERER haritalı gezgin karakter illüstrasyonlu hoodie",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "480 GSM üç iplik French Terry kumaş yakın çekim dokusu",
    description:
      "KORA Karakter Serisi'nden WANDERER: kemik tonu 480 GSM French Terry hoodie üzerinde sırt çantalı ve haritalı gezgin illüstrasyonu.",
    composition: "%100 pamuk, yoğun dokulu şardonsuz French Terry (480 GSM), su bazlı emprime baskı.",
    fitNotes:
      "Oversize kesim: katmanlı giyime geniş alan bırakır.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "roamer-460-tas-hoodie",
    sku: "KORA-HD-460-RMR",
    name: "ROAMER 460 Baskılı Hoodie",
    category: "hoodie",
    series: "graphic",
    printTitle: "ROAMER",
    price: 2890,
    gsmValue: 460,
    gsmLabel: "460 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Oversize",
    color: "tas",
    colorLabel: "Sıcak Taş",
    featured: false,
    featuredOrder: 17,
    releaseOrder: 36,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 4, M: 7, L: 5, XL: 2 },
    siblingSlugs: HOODIE_SIBLINGS.filter((s) => s !== "roamer-460-tas-hoodie"),
    image: "/images/products/roamer-460-tas-hoodie.png",
    imageAlt: "Sıcak taş rengi 460 GSM ROAMER bisikletli karakter illüstrasyonlu hoodie",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "Üç iplik French Terry ağır pamuklu kumaş yakın çekim dokusu",
    description:
      "KORA Karakter Serisi'nden ROAMER: sıcak taş tonu 460 GSM French Terry hoodie üzerinde hardal ceketli ve çantalı bisikletli karakter illüstrasyonu.",
    composition: "%100 pamuk, şardonsuz ilmekli üç iplik French Terry (460 GSM), su bazlı emprime baskı.",
    fitNotes:
      "Oversize kesim: belirgin düşük omuz ve etek ucunda toplayan geniş ribana manşet.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "tas-460-oversize-hoodie",
    sku: "KORA-HD-460-TAS",
    name: "Sıcak Taş 460 Baskılı Hoodie",
    category: "hoodie",
    series: "graphic",
    printTitle: "VOYAGE · 460",
    price: 2690,
    gsmValue: 460,
    gsmLabel: "460 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Oversize",
    color: "tas",
    colorLabel: "Sıcak Taş",
    featured: false,
    featuredOrder: 18,
    releaseOrder: 6,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 4, M: 6, L: 5, XL: 1 },
    siblingSlugs: HOODIE_SIBLINGS.filter((s) => s !== "tas-460-oversize-hoodie"),
    image: "/images/products/tas-460-oversize-hoodie.png",
    imageAlt: "Sıcak taş rengi 460 GSM kağıt uçak ve hilal illüstrasyonlu oversize hoodie",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "Üç iplik French Terry ağır pamuklu kumaş yakın çekim dokusu",
    description:
      "Sıcak taş tonunda 460 GSM şardonsuz üç iplik French Terry hoodie. Göğüs ortasında ince çizgi kağıt uçak, hilal ve kesikli rota illüstrasyonu taşır.",
    composition: "%100 pamuk, şardonsuz ilmekli üç iplik French Terry (460 GSM), su bazlı emprime baskı.",
    fitNotes:
      "Oversize kesim: belirgin düşük omuz ve etek ucunda toplayan geniş ribana manşet.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "kemik-480-oversize-hoodie",
    sku: "KORA-HD-480-KMK",
    name: "Kemik 480 Baskılı Hoodie",
    category: "hoodie",
    series: "graphic",
    printTitle: "JANUS · 480",
    price: 2890,
    gsmValue: 480,
    gsmLabel: "480 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Oversize",
    color: "kemik",
    colorLabel: "Kemik",
    featured: false,
    featuredOrder: 17,
    releaseOrder: 9,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 5, M: 7, L: 4, XL: 2 },
    siblingSlugs: HOODIE_SIBLINGS.filter((s) => s !== "kemik-480-oversize-hoodie"),
    image: "/images/products/kemik-480-oversize-hoodie.png",
    imageAlt: "Kemik rengi 480 GSM sürreal kemer ve yüz illüstrasyonlu ağır oversize hoodie",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "480 GSM üç iplik French Terry kumaş yakın çekim dokusu",
    description:
      "Kemik beyazı tonunda 480 GSM French Terry hoodie. Ön yüzeyinde sürreal kemer-kafa, taç ve sakin güneş detaylarıyla adaçayı-terakota tonlarında özgün illüstrasyon taşır.",
    composition: "%100 pamuk, yoğun dokulu şardonsuz French Terry (480 GSM), su bazlı emprime baskı.",
    fitNotes:
      "Oversize kesim: katmanlı giyime geniş alan bırakır. Daha klasik hacim için bir beden küçük düşünebilirsiniz.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "haki-480-boxy-hoodie",
    sku: "KORA-HD-480-HAK",
    name: "Haki 480 Boxy Hoodie",
    category: "hoodie",
    series: "basic",
    price: 2990,
    gsmValue: 480,
    gsmLabel: "480 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Boxy",
    color: "haki",
    colorLabel: "Haki",
    featured: false,
    featuredOrder: 19,
    releaseOrder: 7,
    sizes: APPAREL_SIZES,
    stock: { XS: 1, S: 3, M: 5, L: 0, XL: 2 },
    siblingSlugs: HOODIE_SIBLINGS.filter((s) => s !== "haki-480-boxy-hoodie"),
    image: "/images/products/haki-480-boxy-hoodie.png",
    imageAlt: "Haki rengi 480 GSM boxy kesim hoodie",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "480 GSM üç iplik French Terry kumaş yakın çekim dokusu",
    description:
      "Koyu haki tonunda 480 GSM boxy kesim hoodie. Bel hizasında toplanan tok ribana ve güçlendirilmiş omuz dikişleri, geniş paçalı pantolonlarla dengeli oranlar oluşturur.",
    composition: "%100 pamuk, yoğun dokulu şardonsuz French Terry (480 GSM).",
    fitNotes:
      "Boxy kesim: oversize versiyona göre boyu daha kısadır, gövdesi geniştir.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "siyah-520-heavy-hoodie",
    sku: "KORA-HD-520-SYH",
    name: "Yıkamalı Siyah 520 Hoodie",
    category: "hoodie",
    series: "basic",
    price: 3290,
    gsmValue: 520,
    gsmLabel: "520 GSM",
    fabricLabel: "Ağır Üç İplik Terry",
    fit: "Oversize",
    color: "siyah",
    colorLabel: "Yıkamalı Siyah",
    featured: true,
    featuredOrder: 6,
    releaseOrder: 13,
    sizes: APPAREL_SIZES,
    stock: { XS: 0, S: 2, M: 5, L: 4, XL: 2 },
    siblingSlugs: HOODIE_SIBLINGS.filter((s) => s !== "siyah-520-heavy-hoodie"),
    image: "/images/products/siyah-520-heavy-hoodie.png",
    imageAlt: "Yıkamalı siyah rengi 520 GSM ağır oversize hoodie",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "Ağır üç iplik French Terry kumaş yakın çekim dokusu",
    description:
      "Koleksiyonun en yüksek gramajlı parçası olan 520 GSM yıkamalı siyah hoodie. Yapısal omuz duruşu, derin kanguru cebi ve dikiş kenarlarındaki yumuşak solma tonuyla serin havalar için tasarlandı.",
    composition: "%100 pamuk, özel yıkamalı ultra ağır üç iplik Terry (520 GSM).",
    fitNotes:
      "Oversize kesim: kalın kumaş yapısı sayesinde bedenden uzak, mimari bir form sunar.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "noctis-500-sirt-baskili-hoodie",
    sku: "KORA-HD-500-NOC",
    name: "NOCTIS 500 Sırt Baskılı Hoodie",
    category: "hoodie",
    series: "graphic",
    printTitle: "NOCTIS · IN SILENTIO FORMA",
    price: 3490,
    gsmValue: 500,
    gsmLabel: "500 GSM",
    fabricLabel: "Ağır Üç İplik Terry",
    fit: "Oversize",
    color: "lacivert",
    colorLabel: "Gece Lacivert",
    featured: true,
    featuredOrder: 2,
    releaseOrder: 26,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 4, M: 6, L: 5, XL: 2 },
    siblingSlugs: HOODIE_SIBLINGS.filter((s) => s !== "noctis-500-sirt-baskili-hoodie"),
    image: "/images/products/noctis-500-sirt-baskili-hoodie.png",
    imageAlt: "Gece Lacivert 500 GSM NOCTIS sırt baskılı oversize hoodie ön görünümü",
    backImage: "/images/products/noctis-500-sirt-baskili-hoodie-back.png",
    backAlt: "Gece Lacivert 500 GSM NOCTIS hoodie meridyen çizimli sırt baskısı",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "500 GSM ağır üç iplik French Terry kumaş yakın çekim dokusu",
    description:
      "Gece Lacivert 500 GSM ağır Terry hoodie. Ön göğüste sade 'NOCTIS · 500' damgası; sırtta ise eş merkezli meridyen çizgileri ve 'IN SILENTIO FORMA · MMXXVII' editoryal baskısı yer alır.",
    composition: "%100 pamuk, ağır şardonsuz üç iplik French Terry (500 GSM), su bazlı emprime baskı.",
    fitNotes:
      "Oversize kesim: çift katlı tok kapüşon ve geniş omuz hacmi.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "umbra-480-hoodie",
    sku: "KORA-HD-480-UMB",
    name: "UMBRA 480 Hoodie",
    category: "hoodie",
    series: "graphic",
    printTitle: "UMBRA · IN FORMA",
    price: 3190,
    gsmValue: 480,
    gsmLabel: "480 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Oversize",
    color: "bordo",
    colorLabel: "Mürdüm Bordo",
    featured: false,
    featuredOrder: 20,
    releaseOrder: 27,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 4, M: 5, L: 4, XL: 2 },
    siblingSlugs: HOODIE_SIBLINGS.filter((s) => s !== "umbra-480-hoodie"),
    image: "/images/products/umbra-480-hoodie.png",
    imageAlt: "Mürdüm Bordo rengi 480 GSM UMBRA Latince serif baskılı hoodie",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "480 GSM üç iplik French Terry kumaş yakın çekim dokusu",
    description:
      "Derin Mürdüm Bordo tonunda 480 GSM French Terry hoodie. Göğüs ortasındaki kemik renkli 'UMBRA' serif başlığı ve ince yatay çizgisiyle sade ama belirgin bir karakter taşır.",
    composition: "%100 pamuk, yoğun dokulu şardonsuz French Terry (480 GSM), yumuşak emprime baskı.",
    fitNotes:
      "Oversize kesim: günlük bedeninizi seçtiğinizde rahat dökümlü durur.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },

  // --- SWEATSHIRT (3: 2 Basic + 1 Graphic) ---
  {
    slug: "kemik-460-crewneck",
    sku: "KORA-SW-460-KMK",
    name: "Kemik 460 Boxy Crewneck",
    category: "sweatshirt",
    series: "basic",
    price: 2390,
    gsmValue: 460,
    gsmLabel: "460 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Boxy",
    color: "kemik",
    colorLabel: "Kemik",
    featured: false,
    featuredOrder: 21,
    releaseOrder: 5,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 5, M: 6, L: 4, XL: 1 },
    siblingSlugs: CREWNECK_SIBLINGS.filter((s) => s !== "kemik-460-crewneck"),
    image: "/images/products/kemik-460-crewneck.png",
    imageAlt: "Kemik rengi 460 GSM boxy crewneck sweatshirt",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "Üç iplik French Terry ağır pamuklu kumaş yakın çekim dokusu",
    description:
      "Kemik tonunda 460 GSM bisiklet yaka sweatshirt. Yüksek ve sıkı dokunan yaka ribanası iç katman yakasını temiz biçimde çerçeveler.",
    composition: "%100 pamuk, şardonsuz ilmekli üç iplik French Terry (460 GSM).",
    fitNotes:
      "Boxy kesim: kısa-dengeli etek ucu ve geniş göğüs rahatlığı sunar.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "antrasit-480-crewneck",
    sku: "KORA-SW-480-ANT",
    name: "Antrasit 480 Crewneck",
    category: "sweatshirt",
    series: "basic",
    price: 2590,
    gsmValue: 480,
    gsmLabel: "480 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Relaxed",
    color: "antrasit",
    colorLabel: "Antrasit",
    featured: false,
    featuredOrder: 22,
    releaseOrder: 4,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 4, M: 5, L: 3, XL: 0 },
    siblingSlugs: CREWNECK_SIBLINGS.filter((s) => s !== "antrasit-480-crewneck"),
    image: "/images/products/antrasit-480-crewneck.png",
    imageAlt: "Antrasit rengi 480 GSM rahat kesim crewneck sweatshirt",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "480 GSM üç iplik French Terry kumaş yakın çekim dokusu",
    description:
      "Yıkamalı antrasit tonunda 480 GSM crewneck sweatshirt. Sakin, logosuz yüzeyi ve rahat dökümlü gövdesiyle hem tek başına hem ceket içine katman olarak uyumludur.",
    composition: "%100 pamuk, yoğun dokulu şardonsuz French Terry (480 GSM).",
    fitNotes:
      "Relaxed kesim: boxy forma kıyasla biraz daha uzun gövdeli ve düzenli omuzludur.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "solis-480-crewneck",
    sku: "KORA-SW-480-SOL",
    name: "SOLIS 480 Crewneck",
    category: "sweatshirt",
    series: "graphic",
    printTitle: "SOLIS · 480",
    price: 2790,
    gsmValue: 480,
    gsmLabel: "480 GSM",
    fabricLabel: "Baskılı French Terry",
    fit: "Boxy",
    color: "adacayi",
    colorLabel: "Adaçayı",
    featured: true,
    featuredOrder: 7,
    releaseOrder: 28,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 5, M: 7, L: 5, XL: 2 },
    siblingSlugs: CREWNECK_SIBLINGS.filter((s) => s !== "solis-480-crewneck"),
    image: "/images/products/solis-480-crewneck.png",
    imageAlt: "Adaçayı yeşili 480 GSM SOLIS güneş yayı baskılı crewneck sweatshirt",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "480 GSM üç iplik French Terry kumaş yakın çekim dokusu",
    description:
      "Adaçayı yeşili 480 GSM cepsiz crewneck sweatshirt. Göğüs ortasında ufuk çizgisi, güneş yayı ve 'SOLIS · 480' krem serif işaretiyle dingin bir günlük katman.",
    composition: "%100 pamuk, şardonsuz üç iplik French Terry (480 GSM), nefes alan emprime baskı.",
    fitNotes:
      "Boxy kesim: yüksek yaka ribanası ve geniş omuz düşüşü.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },

  // --- ZIP HOODIE (2) ---
  {
    slug: "tas-480-zip-hoodie",
    sku: "KORA-ZH-480-TAS",
    name: "Sıcak Taş 480 Fermuarlı Hoodie",
    category: "zip-hoodie",
    series: "basic",
    price: 2990,
    gsmValue: 480,
    gsmLabel: "480 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Oversize",
    color: "tas",
    colorLabel: "Sıcak Taş",
    featured: false,
    featuredOrder: 23,
    releaseOrder: 8,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 4, M: 4, L: 3, XL: 1 },
    siblingSlugs: ZIP_SIBLINGS.filter((s) => s !== "tas-480-zip-hoodie"),
    image: "/images/products/tas-480-zip-hoodie.png",
    imageAlt: "Sıcak taş rengi 480 GSM fermuarlı oversize hoodie",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "480 GSM üç iplik French Terry kumaş yakın çekim dokusu",
    description:
      "Sıcak taş tonunda 480 GSM tam boy metal fermuarlı hoodie. Açık kullanıldığında iç katman ve dış giyim arasında temiz dikey çizgi oluşturur, kapalı kullanıldığında formunu bozmadan sarar.",
    composition: "%100 pamuk, şardonsuz French Terry (480 GSM), mat metal fermuar.",
    fitNotes:
      "Oversize kesim: katmanlama için geniş gövde ve düşük omuz hattına sahiptir.",
    careInstructions: [
      "Fermuarı kapalı ve ürünü ters çevirerek 30°C'de yıkayın.",
      "Ağartıcı ve optik beyazlatıcı kullanmayın.",
      "Kurutma makinesi yerine sererek kurutun.",
      "Düşük ısıda, metal fermuara değdirmeden tersten ütüleyin.",
    ],
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "siyah-500-zip-hoodie",
    sku: "KORA-ZH-500-SYH",
    name: "Yıkamalı Siyah 500 Zip Hoodie",
    category: "zip-hoodie",
    series: "basic",
    price: 3190,
    gsmValue: 500,
    gsmLabel: "500 GSM",
    fabricLabel: "Ağır Üç İplik Terry",
    fit: "Boxy",
    color: "siyah",
    colorLabel: "Yıkamalı Siyah",
    featured: true,
    featuredOrder: 8,
    releaseOrder: 3,
    sizes: APPAREL_SIZES,
    stock: { XS: 1, S: 3, M: 6, L: 4, XL: 2 },
    siblingSlugs: ZIP_SIBLINGS.filter((s) => s !== "siyah-500-zip-hoodie"),
    image: "/images/products/siyah-500-zip-hoodie.png",
    imageAlt: "Yıkamalı siyah rengi 500 GSM boxy fermuarlı hoodie",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "Ağır üç iplik French Terry kumaş yakın çekim dokusu",
    description:
      "500 GSM yıkamalı siyah boxy fermuarlı hoodie. Çift yönlü metal fermuar, tok çift kat kapüşon ve hafif solgun dikiş geçişleriyle stüdyodan sokağa yalın bir dış katman.",
    composition: "%100 pamuk, ağır üç iplik Terry (500 GSM), çift yönlü metal fermuar.",
    fitNotes:
      "Boxy kesim: kalça üstünde biten dengeli boy ve rahat omuz genişliği.",
    careInstructions: [
      "Fermuarı kapalı ve ürünü ters çevirerek 30°C'de yıkayın.",
      "Ağartıcı ve optik beyazlatıcı kullanmayın.",
      "Kurutma makinesi yerine sererek kurutun.",
      "Düşük ısıda, metal fermuara değdirmeden tersten ütüleyin.",
    ],
    shippingNote: STANDARD_SHIPPING_NOTE,
  },

  // --- CEKET (2) ---
  {
    slug: "vectis-twill-is-ceketi",
    sku: "KORA-JK-420-VEC",
    name: "VECTIS Twill İş Ceketi",
    category: "ceket",
    series: "basic",
    price: 4690,
    gsmValue: 420,
    gsmLabel: "420 GSM",
    fabricLabel: "Ağır Pamuk Twill",
    fit: "Boxy",
    color: "lacivert",
    colorLabel: "Gece Lacivert",
    featured: true,
    featuredOrder: 4,
    releaseOrder: 29,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 4, M: 5, L: 4, XL: 2 },
    siblingSlugs: JACKET_SIBLINGS.filter((s) => s !== "vectis-twill-is-ceketi"),
    image: "/images/products/vectis-twill-is-ceketi.png",
    imageAlt: "Gece Lacivert 420 GSM VECTIS boxy twill iş ceketi",
    detailImage: "/images/details/fabric-canvas-16oz.png",
    detailAlt: "Ağır dokuma pamuklu twill yüzey makro dokusu",
    detailCaption: "Ağır dokuma pamuklu twill yüzey dokusu (temsili makro doku)",
    description:
      "Gece Lacivert 420 GSM ağır pamuk twill kumaştan üretilen boxy iş ceketi. Mat tonal düğmeler, geniş göğüs kapaklı cepleri ve hoodie üzerine rahatça oturan kesimiyle geçiş mevsimlerinin temel dış katmanı.",
    composition: "%100 pamuk, sık dokunmuş mat ağır twill (420 GSM).",
    fitNotes:
      "Boxy kesim: içine kalın hoodie giyebilecek geniş omuz ve kol evi.",
    careInstructions: STANDARD_CARE_WOVEN,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "nimbus-teknik-ruzgarlik",
    sku: "KORA-JK-340-NMB",
    name: "NIMBUS Teknik Rüzgârlık",
    category: "ceket",
    series: "basic",
    price: 4290,
    gsmValue: 340,
    gsmLabel: "340 GSM",
    fabricLabel: "Mat Teknik Kabuk",
    fit: "Oversize",
    color: "adacayi",
    colorLabel: "Adaçayı",
    featured: false,
    featuredOrder: 24,
    releaseOrder: 30,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 3, M: 6, L: 4, XL: 2 },
    siblingSlugs: JACKET_SIBLINGS.filter((s) => s !== "nimbus-teknik-ruzgarlik"),
    image: "/images/products/nimbus-teknik-ruzgarlik.png",
    imageAlt: "Adaçayı yeşili NIMBUS kapüşonlu mat teknik rüzgârlık",
    detailImage: "/images/details/fabric-canvas-16oz.png",
    detailAlt: "Sık dokuma mat dış yüzey dokusu makro görünümü",
    detailCaption: "Mat sık dokuma teknik kabuk dokusu (temsili makro doku)",
    description:
      "Adaçayı tonunda rüzgâra dayanıklı, mat dokulu kapüşonlu teknik ceket. Gizli fermuar patı, yüksek yaka koruması ve hafif gövdesiyle şehir yağışlarına ve katmanlamaya hazır.",
    composition: "%68 pamuk, %32 geri dönüştürülmüş naylon; mat su itici yüzey (340 GSM eşdeğer yapı).",
    fitNotes:
      "Oversize kesim: rahat katmanlama için geniş kesim, etek ucunda ayarlanabilir büzgü.",
    careInstructions: STANDARD_CARE_WOVEN,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },

  // --- PANTOLON (2 — Kot değil, dokuma kumaş pantolon) ---
  {
    slug: "rectus-straight-pileli-pantolon",
    sku: "KORA-PN-340-REC",
    name: "RECTUS Straight Pileli Pantolon",
    category: "pantolon",
    series: "basic",
    price: 3190,
    gsmValue: 340,
    gsmLabel: "340 GSM",
    fabricLabel: "Dokuma Yün-Pamuk",
    fit: "Straight",
    color: "antrasit",
    colorLabel: "Antrasit",
    featured: true,
    featuredOrder: 5,
    releaseOrder: 31,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 4, M: 6, L: 5, XL: 2 },
    siblingSlugs: TROUSER_SIBLINGS.filter((s) => s !== "rectus-straight-pileli-pantolon"),
    image: "/images/products/rectus-straight-pileli-pantolon.png",
    imageAlt: "Antrasit rengi RECTUS straight pileli dokuma kumaş pantolon",
    detailImage: "/images/details/fabric-canvas-16oz.png",
    detailAlt: "Sık dokuma kumaş pantolon yüzeyi makro dokusu",
    detailCaption: "Sık dokuma gabardin-kumaş yüzey dokusu (temsili makro doku)",
    description:
      "Kot olmayan, dökümlü dokuma kumaştan düz (straight) paça pantolon. Ön çift pile detayı, ütülü orta çizgisi ve boxy hoodie/tişörtlerle kurduğu dengeli oranla günlük şık bir siluet sunar.",
    composition: "%65 pamuk, %30 viskon, %5 yün karışımlı ağır dokuma kumaş (340 GSM).",
    fitNotes:
      "Straight kesim: kalçadan paçaya düz iner, ayakkabı üzerinde temiz kırılma yapar.",
    careInstructions: STANDARD_CARE_WOVEN,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "amplum-baggy-gabardin-pantolon",
    sku: "KORA-PN-380-AMP",
    name: "AMPLUM Baggy Gabardin Pantolon",
    category: "pantolon",
    series: "basic",
    price: 2890,
    gsmValue: 380,
    gsmLabel: "380 GSM",
    fabricLabel: "Ağır Pamuk Gabardin",
    fit: "Baggy",
    color: "tas",
    colorLabel: "Sıcak Taş",
    featured: false,
    featuredOrder: 25,
    releaseOrder: 32,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 5, M: 7, L: 4, XL: 3 },
    siblingSlugs: TROUSER_SIBLINGS.filter((s) => s !== "amplum-baggy-gabardin-pantolon"),
    image: "/images/products/amplum-baggy-gabardin-pantolon.png",
    imageAlt: "Sıcak Taş rengi AMPLUM geniş baggy gabardin kumaş pantolon",
    detailImage: "/images/details/fabric-canvas-16oz.png",
    detailAlt: "Ağır dokuma pamuklu gabardin makro dokusu",
    detailCaption: "Ağır dokuma pamuklu gabardin yüzey dokusu (temsili makro doku)",
    description:
      "Sıcak Taş tonunda 380 GSM tok pamuk gabardin kumaştan geniş (baggy) kesim pantolon. Kot sertliği olmadan kendi ağırlığıyla dökülen rahat paça mimarisi.",
    composition: "%100 pamuk, sık dokunmuş mat ağır gabardin (380 GSM).",
    fitNotes:
      "Baggy kesim: belden paçaya geniş ve rahat hacim. Daha dar bir oturuş için bir beden küçük düşünebilirsiniz.",
    careInstructions: STANDARD_CARE_WOVEN,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
];

export const FEATURED_PRODUCTS: readonly Product[] = PRODUCTS.filter(
  (product) => product.featured
).sort((a, b) => a.featuredOrder - b.featuredOrder);

const PRODUCT_BY_SLUG = new Map<string, Product>(
  PRODUCTS.map((product) => [product.slug, product])
);

const CATEGORY_BY_SLUG = new Map<CategorySlug, CategoryMeta>(
  CATEGORIES.map((category) => [category.slug, category])
);

export function getCategoryBySlug(slug: CategorySlug): CategoryMeta | undefined {
  return CATEGORY_BY_SLUG.get(slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCT_BY_SLUG.get(slug);
}

export function getSiblingProducts(product: Product): Product[] {
  const result: Product[] = [];
  for (const slug of product.siblingSlugs) {
    if (slug === product.slug) continue;
    const sibling = PRODUCT_BY_SLUG.get(slug);
    if (sibling) {
      result.push(sibling);
    }
  }
  return result;
}

const RELATED_CATEGORY_PRIORITY: Record<CategorySlug, readonly CategorySlug[]> = {
  tisort: ["pantolon", "ceket", "hoodie", "basic-tisort"],
  "basic-tisort": ["ceket", "pantolon", "hoodie", "zip-hoodie"],
  hoodie: ["pantolon", "ceket", "tisort", "basic-tisort"],
  sweatshirt: ["pantolon", "ceket", "basic-tisort", "tisort"],
  "zip-hoodie": ["basic-tisort", "pantolon", "ceket", "tisort"],
  ceket: ["pantolon", "basic-tisort", "tisort", "hoodie"],
  pantolon: ["ceket", "tisort", "hoodie", "sweatshirt"],
};

function compareByFeaturedPriority(a: Product, b: Product): number {
  if (a.featured !== b.featured) {
    return a.featured ? -1 : 1;
  }
  return a.featuredOrder - b.featuredOrder;
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  const target = Math.max(0, Math.min(count, PRODUCTS.length - 1));
  const picked: Product[] = [];
  const seen = new Set<string>([product.slug]);

  const addCandidate = (candidate: Product) => {
    if (picked.length >= target || seen.has(candidate.slug)) return;
    seen.add(candidate.slug);
    picked.push(candidate);
  };

  // 1. Same-category siblings first.
  const sameCategory = PRODUCTS.filter(
    (candidate) =>
      candidate.slug !== product.slug && candidate.category === product.category
  ).sort(compareByFeaturedPriority);

  for (const candidate of sameCategory) {
    addCandidate(candidate);
  }

  // 2. Cross-category outfit pairings.
  const pairingOrder = RELATED_CATEGORY_PRIORITY[product.category];
  for (const category of pairingOrder) {
    const match = PRODUCTS.filter(
      (candidate) => candidate.category === category && !seen.has(candidate.slug)
    ).sort(compareByFeaturedPriority)[0];
    if (match) {
      addCandidate(match);
    }
  }

  // 3. Fallback fill if more items requested.
  if (picked.length < target) {
    const remaining = [...PRODUCTS].sort(compareByFeaturedPriority);
    for (const candidate of remaining) {
      addCandidate(candidate);
    }
  }

  return picked;
}

export function getVariantStock(product: Product, size: SizeLabel): number {
  const raw = product.stock[size];
  return typeof raw === "number" && Number.isFinite(raw) && raw > 0
    ? Math.floor(raw)
    : 0;
}

export function getTotalStock(product: Product): number {
  return product.sizes.reduce(
    (total, size) => total + getVariantStock(product, size),
    0
  );
}

export function isLowStock(qty: number): boolean {
  return qty > 0 && qty <= LOW_STOCK_THRESHOLD;
}

export function getFirstAvailableSize(product: Product): SizeLabel | undefined {
  return product.sizes.find((size) => getVariantStock(product, size) > 0);
}
