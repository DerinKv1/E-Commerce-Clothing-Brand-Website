export type CategorySlug =
  | "t-shirt"
  | "hoodie"
  | "sweatshirt"
  | "zip-hoodie"
  | "aksesuar";

export type ColorToken =
  | "kemik"
  | "tas"
  | "toprak"
  | "haki"
  | "antrasit"
  | "siyah";

export type FitType = "Boxy" | "Oversize" | "Relaxed" | "Tek Beden";

export type SizeLabel = "XS" | "S" | "M" | "L" | "XL" | "Tek Beden";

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

export const ALL_SIZES: readonly SizeLabel[] = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "Tek Beden",
];

export const ALL_FITS: readonly FitType[] = [
  "Boxy",
  "Oversize",
  "Relaxed",
  "Tek Beden",
];

export const COLOR_META: Record<ColorToken, ColorMeta> = {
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
    slug: "t-shirt",
    label: "Ağır Gramajlı Tişört",
    shortLabel: "Tişört",
    description:
      "Formunu koruyan kalın süprem örgü, tok yaka ribanası ve günlük katmanlamaya uygun kesimler.",
    gsmRange: "280–300 GSM",
    priceRange: "₺1.190–₺1.490",
    coverImage: "/images/products/kemik-280-boxy-tee.png",
    coverAlt: "Kemik 280 Boxy Tişört stüdyo görünümü",
  },
  {
    slug: "hoodie",
    label: "Oversize Hoodie",
    shortLabel: "Hoodie",
    description:
      "İç yüzeyi ilmekli ağır üç iplik şardonsuz kumaş, çift katlı kapüşon ve düşük omuz hattı.",
    gsmRange: "460–520 GSM",
    priceRange: "₺2.690–₺3.290",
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
    priceRange: "₺2.390–₺2.590",
    coverImage: "/images/products/kemik-460-crewneck.png",
    coverAlt: "Kemik 460 Boxy Crewneck stüdyo görünümü",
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
    slug: "aksesuar",
    label: "Aksesuar",
    shortLabel: "Aksesuar",
    description:
      "Günlük kullanıma dayanıklı ağır dokuma pamuk twill şapka ve 16 oz kanvas stüdyo çanta.",
    gsmRange: "10–16 oz",
    priceRange: "₺790–₺990",
    coverImage: "/images/products/heavy-16oz-canvas-studio-tote.png",
    coverAlt: "Heavy 16oz Canvas Studio Tote stüdyo görünümü",
  },
];

export const HOME_CATEGORIES: readonly CategoryMeta[] = CATEGORIES.slice(0, 4);

const STANDARD_CARE_KNIT: readonly string[] = [
  "30°C'de ters çevirerek benzer renklerle yıkayın.",
  "Ağartıcı ve optik beyazlatıcı kullanmayın.",
  "Formunu koruması için kurutma makinesi yerine sererek kurutun.",
  "Düşük ısıda, baskısız yüzeyden tersten ütüleyin.",
];

const STANDARD_CARE_ACCESSORY: readonly string[] = [
  "Lokal lekeleri nemli bez ve hafif sabunla nazikçe silin.",
  "Makinede yıkamayın ve sıkma işlemi uygulamayın.",
  "Doğrudan güneş ışığından uzak, düz veya askıda kurutun.",
];

const STANDARD_SHIPPING_NOTE =
  "İstanbul içi ve yurt geneli standart kargo ₺149; indirim sonrası ₺2.500 ve üzeri siparişlerde ücretsizdir. Ekspres kargo ₺249'dur (demo sipariştir, gerçek gönderim yapılmaz).";

const TEE_SIBLINGS = [
  "kemik-280-boxy-tee",
  "zeytin-280-boxy-tee",
  "toprak-290-relaxed-tee",
  "antrasit-300-yikamali-tee",
] as const;

const HOODIE_SIBLINGS = [
  "tas-460-oversize-hoodie",
  "kemik-480-oversize-hoodie",
  "haki-480-boxy-hoodie",
  "siyah-520-heavy-hoodie",
] as const;

const CREWNECK_SIBLINGS = [
  "kemik-460-crewneck",
  "antrasit-480-crewneck",
] as const;

const ZIP_SIBLINGS = [
  "tas-480-zip-hoodie",
  "siyah-500-zip-hoodie",
] as const;

export const PRODUCTS: readonly Product[] = [
  {
    slug: "kemik-280-boxy-tee",
    sku: "KORA-TS-280-KMK",
    name: "Kemik 280 Boxy Tişört",
    category: "t-shirt",
    price: 1190,
    gsmValue: 280,
    gsmLabel: "280 GSM",
    fabricLabel: "Ağır Süprem Pamuk",
    fit: "Boxy",
    color: "kemik",
    colorLabel: "Kemik",
    featured: true,
    featuredOrder: 1,
    releaseOrder: 10,
    sizes: APPAREL_SIZES,
    stock: { XS: 4, S: 6, M: 8, L: 5, XL: 2 },
    siblingSlugs: TEE_SIBLINGS.filter((s) => s !== "kemik-280-boxy-tee"),
    image: "/images/products/kemik-280-boxy-tee.png",
    imageAlt: "Kemik rengi 280 GSM boxy kesim ağır gramajlı tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "280 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Kemik tonunda 280 GSM ağır süprem pamuklu kumaştan üretilen boxy tişört. Geniş omuz hattı ve kısa-dengeli gövde boyuyla tek başına ya da dış katmanların altında net bir siluet kurar.",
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
    category: "t-shirt",
    price: 1290,
    gsmValue: 280,
    gsmLabel: "280 GSM",
    fabricLabel: "Ağır Süprem Pamuk",
    fit: "Boxy",
    color: "haki",
    colorLabel: "Haki",
    featured: false,
    featuredOrder: 9,
    releaseOrder: 11,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 5, M: 6, L: 4, XL: 0 },
    siblingSlugs: TEE_SIBLINGS.filter((s) => s !== "zeytin-280-boxy-tee"),
    image: "/images/products/zeytin-280-boxy-tee.png",
    imageAlt: "Zeytin haki rengi 280 GSM boxy kesim ağır gramajlı tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "280 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Mat zeytin haki tonunda 280 GSM ağır süprem tişört. Kalın ribana yaka bandı ilk yıkamadan sonra sarkmadan formunu korur ve açık tonlu katmanlarla kolay eşleşir.",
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
    category: "t-shirt",
    price: 1390,
    gsmValue: 290,
    gsmLabel: "290 GSM",
    fabricLabel: "Ağır Süprem Pamuk",
    fit: "Relaxed",
    color: "toprak",
    colorLabel: "Toprak",
    featured: false,
    featuredOrder: 10,
    releaseOrder: 12,
    sizes: APPAREL_SIZES,
    stock: { XS: 0, S: 4, M: 7, L: 3, XL: 2 },
    siblingSlugs: TEE_SIBLINGS.filter((s) => s !== "toprak-290-relaxed-tee"),
    image: "/images/products/toprak-290-relaxed-tee.png",
    imageAlt: "Toprak kahvesi rengi 290 GSM rahat kesim tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "280–300 GSM ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "Kuru toprak tonunda 290 GSM rahat kesim tişört. Boxy forma göre biraz daha uzun gövde hattı ve tok düşüşüyle sıcak taş ve kemik katmanlarla doğal bir kontrast yaratır.",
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
    category: "t-shirt",
    price: 1490,
    gsmValue: 300,
    gsmLabel: "300 GSM",
    fabricLabel: "Yıkamalı Ağır Jarse",
    fit: "Oversize",
    color: "antrasit",
    colorLabel: "Antrasit",
    featured: true,
    featuredOrder: 4,
    releaseOrder: 14,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 4, M: 5, L: 6, XL: 2 },
    siblingSlugs: TEE_SIBLINGS.filter((s) => s !== "antrasit-300-yikamali-tee"),
    image: "/images/products/antrasit-300-yikamali-tee.png",
    imageAlt: "Yıkamalı antrasit rengi 300 GSM oversize tişört",
    detailImage: "/images/details/fabric-jersey-280gsm.png",
    detailAlt: "Ağır süprem pamuklu örme kumaş yakın çekim dokusu",
    description:
      "En ağır tişört gövdemiz olan 300 GSM yıkamalı antrasit model. Pigment yıkama etkisi dikiş hatlarında hafif ton farkı oluşturur ve her parçaya sade, giyilmiş bir karakter katar.",
    composition: "%100 pamuk, enzim ve hafif pigment yıkamalı ağır jarse (300 GSM).",
    fitNotes:
      "Oversize kesim: geniş göğüs, uzun kol ağzı ve rahat omuz düşüşü. Tam bol görünüm için kendi bedeninizi seçin.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "tas-460-oversize-hoodie",
    sku: "KORA-HD-460-TAS",
    name: "Sıcak Taş 460 Oversize Hoodie",
    category: "hoodie",
    price: 2690,
    gsmValue: 460,
    gsmLabel: "460 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Oversize",
    color: "tas",
    colorLabel: "Sıcak Taş",
    featured: false,
    featuredOrder: 11,
    releaseOrder: 6,
    sizes: APPAREL_SIZES,
    stock: { XS: 2, S: 4, M: 6, L: 5, XL: 1 },
    siblingSlugs: HOODIE_SIBLINGS.filter((s) => s !== "tas-460-oversize-hoodie"),
    image: "/images/products/tas-460-oversize-hoodie.png",
    imageAlt: "Sıcak taş rengi 460 GSM oversize hoodie",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "Üç iplik French Terry ağır pamuklu kumaş yakın çekim dokusu",
    description:
      "Sıcak taş tonunda 460 GSM şardonsuz üç iplik French Terry hoodie. Bağcıksız, çift katlı kapüşon formu ve temiz dikiş çizgileriyle dört mevsim günlük kullanıma uygundur.",
    composition: "%100 pamuk, şardonsuz ilmekli üç iplik French Terry (460 GSM).",
    fitNotes:
      "Oversize kesim: belirgin düşük omuz ve etek ucunda toplayan geniş ribana manşet.",
    careInstructions: STANDARD_CARE_KNIT,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "kemik-480-oversize-hoodie",
    sku: "KORA-HD-480-KMK",
    name: "Kemik 480 Ağır Hoodie",
    category: "hoodie",
    price: 2890,
    gsmValue: 480,
    gsmLabel: "480 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Oversize",
    color: "kemik",
    colorLabel: "Kemik",
    featured: true,
    featuredOrder: 2,
    releaseOrder: 9,
    sizes: APPAREL_SIZES,
    stock: { XS: 3, S: 5, M: 7, L: 4, XL: 2 },
    siblingSlugs: HOODIE_SIBLINGS.filter((s) => s !== "kemik-480-oversize-hoodie"),
    image: "/images/products/kemik-480-oversize-hoodie.png",
    imageAlt: "Kemik rengi 480 GSM ağır gramajlı oversize hoodie",
    detailImage: "/images/details/fabric-terry-480gsm.png",
    detailAlt: "480 GSM üç iplik French Terry kumaş yakın çekim dokusu",
    description:
      "Kemik beyazı tonunda 480 GSM French Terry hoodie. Kendi ağırlığıyla dik duran kapüşonu ve mat pamuk yüzeyi, KORA'nın günlük form dilini en yalın haliyle taşır.",
    composition: "%100 pamuk, yoğun dokulu şardonsuz French Terry (480 GSM).",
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
    price: 2990,
    gsmValue: 480,
    gsmLabel: "480 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Boxy",
    color: "haki",
    colorLabel: "Haki",
    featured: false,
    featuredOrder: 12,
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
    price: 3290,
    gsmValue: 520,
    gsmLabel: "520 GSM",
    fabricLabel: "Ağır Üç İplik Terry",
    fit: "Oversize",
    color: "siyah",
    colorLabel: "Yıkamalı Siyah",
    featured: true,
    featuredOrder: 3,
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
    slug: "kemik-460-crewneck",
    sku: "KORA-SW-460-KMK",
    name: "Kemik 460 Boxy Crewneck",
    category: "sweatshirt",
    price: 2390,
    gsmValue: 460,
    gsmLabel: "460 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Boxy",
    color: "kemik",
    colorLabel: "Kemik",
    featured: true,
    featuredOrder: 5,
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
    price: 2590,
    gsmValue: 480,
    gsmLabel: "480 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Relaxed",
    color: "antrasit",
    colorLabel: "Antrasit",
    featured: false,
    featuredOrder: 13,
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
    slug: "tas-480-zip-hoodie",
    sku: "KORA-ZH-480-TAS",
    name: "Sıcak Taş 480 Fermuarlı Hoodie",
    category: "zip-hoodie",
    price: 2990,
    gsmValue: 480,
    gsmLabel: "480 GSM",
    fabricLabel: "Üç İplik French Terry",
    fit: "Oversize",
    color: "tas",
    colorLabel: "Sıcak Taş",
    featured: false,
    featuredOrder: 14,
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
    price: 3190,
    gsmValue: 500,
    gsmLabel: "500 GSM",
    fabricLabel: "Ağır Üç İplik Terry",
    fit: "Boxy",
    color: "siyah",
    colorLabel: "Yıkamalı Siyah",
    featured: true,
    featuredOrder: 6,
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
  {
    slug: "washed-twill-6-panel-cap",
    sku: "KORA-AK-285-ANT",
    name: "Washed Twill 6-Panel Cap",
    category: "aksesuar",
    price: 790,
    gsmValue: 285,
    gsmLabel: "10 oz Twill",
    fabricLabel: "Yıkamalı Pamuk Twill",
    fit: "Tek Beden",
    color: "antrasit",
    colorLabel: "Antrasit",
    featured: true,
    featuredOrder: 7,
    releaseOrder: 2,
    sizes: ["Tek Beden"],
    stock: { "Tek Beden": 8 },
    siblingSlugs: [],
    image: "/images/products/washed-twill-6-panel-cap.png",
    imageAlt: "Yıkamalı antrasit 10 oz twill 6 panelli şapka",
    detailImage: "/images/details/fabric-canvas-16oz.png",
    detailAlt: "Ağır dokuma pamuklu yüzey dokusu makro görünümü",
    detailCaption: "Ağır dokuma pamuklu yüzey dokusu (temsili makro doku)",
    description:
      "Yıkamalı ağır pamuklu twill kumaştan 6 panelli günlük şapka. Düşük profilli, sertleştirilmemiş tepe yapısı ve metal tokalı arka ayarıyla başa doğal biçimde oturur.",
    composition: "%100 pamuk, 10 oz (~285 GSM) yıkamalı ağır twill dokuma.",
    fitNotes: "Tek beden: metal arka toka ile 55–61 cm aralığında ayarlanabilir.",
    careInstructions: STANDARD_CARE_ACCESSORY,
    shippingNote: STANDARD_SHIPPING_NOTE,
  },
  {
    slug: "heavy-16oz-canvas-studio-tote",
    sku: "KORA-AK-540-KMK",
    name: "Heavy 16oz Canvas Studio Tote",
    category: "aksesuar",
    price: 990,
    gsmValue: 540,
    gsmLabel: "16 oz Kanvas",
    fabricLabel: "Ağır Duck Kanvas",
    fit: "Tek Beden",
    color: "kemik",
    colorLabel: "Kemik",
    featured: true,
    featuredOrder: 8,
    releaseOrder: 1,
    sizes: ["Tek Beden"],
    stock: { "Tek Beden": 6 },
    siblingSlugs: [],
    image: "/images/products/heavy-16oz-canvas-studio-tote.png",
    imageAlt: "Kemik rengi 16 oz ağır kanvas stüdyo çanta",
    detailImage: "/images/details/fabric-canvas-16oz.png",
    detailAlt: "16 oz ağır dokuma pamuklu duck kanvas yakın çekim dokusu",
    description:
      "16 oz ağır dokuma ham tonlu pamuk kanvastan günlük stüdyo çanta. Geniş körüklü tabanı, güçlendirilmiş omuz askıları ve iç bölmesiyle dizüstü bilgisayar ve günlük eşyaları formunu kaybetmeden taşır.",
    composition: "%100 pamuk, 16 oz (~540 GSM) ağır dokuma duck kanvas.",
    fitNotes: "Tek beden: omuzda ve elde taşımaya uygun uzun güçlendirilmiş sap.",
    careInstructions: STANDARD_CARE_ACCESSORY,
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
  "t-shirt": ["hoodie", "sweatshirt", "zip-hoodie", "aksesuar"],
  hoodie: ["t-shirt", "aksesuar", "zip-hoodie", "sweatshirt"],
  sweatshirt: ["t-shirt", "aksesuar", "hoodie", "zip-hoodie"],
  "zip-hoodie": ["t-shirt", "aksesuar", "hoodie", "sweatshirt"],
  aksesuar: ["hoodie", "t-shirt", "sweatshirt", "zip-hoodie"],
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

  // 2. Cross-category outfit pairings (one best pick per paired category first, then rest).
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
