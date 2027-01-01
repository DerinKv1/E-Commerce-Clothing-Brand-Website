# KORA — Ağır Gramajlı Günlük Formlar

İstanbul doğumlu minimal, ağır gramajlı günlük giyim için geliştirilmiş Türkçe (`tr-TR`, `₺` TRY) e-ticaret vitrini.

## Özellikler

- **14 Ürünlük Kapsül Katalog:** Heavyweight T-Shirt (280–300 GSM), Oversize Hoodie (460–520 GSM), Crewneck Sweatshirt (460–480 GSM), Zip-Up Hoodie (480–500 GSM) ve Aksesuarlar (10 oz twill şapka & 16 oz kanvas çanta).
- **Editorial Vitrin & Rotalar:**
  - `/` — Kampanya hero, 4'lü kategori vitrini, öne çıkan 8 ürün (Hızlı Ekle + Favori), GSM kumaş dokusu bandı, 3 kombinlik Lookbook şeridi.
  - `/magaza` — URL query param senkronize filtreleme/sıralama (`kategori`, `beden`, `renk`, `fit`, `siralama`, `q`) ve mobil filtre çekmecesi.
  - `/urun/[slug]` — 14 SSG ürün detay sayfası, `Product` JSON-LD, çoklu görsel galerisi, renk/beden seçici, beden rehberi modalı ve tamamlayıcı parçalar.
  - `/lookbook` — 3 editorial kombin ve tek tıkla **"Tüm Kombini Sepete Ekle"** akışı.
  - `/favoriler` — SSR-güvenli `localStorage` kalıcı favoriler listesi.
  - `/odeme` — Demo Modu bildirimi, tek tıkla demo veri doldurma, 3 adımlı teslimat/kargo/demo kart ödeme akışı ve `KORA-XXXX` onay makbuzu.
- **Alışveriş Deneyimi:**
  - Canlı `₺2.500` ücretsiz standart kargo ilerleme çubuğu (`Standart ₺149`, `Ekspres ₺249`).
  - Demo kupon kodları: `HOSGELDIN10` (%10 indirim), `KORA15` (%15 indirim, min `₺3.000`), `KARGO0` (ücretsiz standart kargo).
  - Global `⌘K` / `Ctrl+K` hızlı arama modalı.
  - Native `<dialog>` çekmece/modallar, erişilebilir form doğrulama ve `prefers-reduced-motion` desteği.

## Teknoloji Yığını

- **Framework:** Next.js 15 (App Router, SSG) & React 19
- **Dil & Stil:** TypeScript (strict), Tailwind CSS v4
- **İkon & Hareket:** `lucide-react`, `motion`
- **Test:** Vitest & React Testing Library

## Yerel Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

## Komutlar

```bash
npm run dev        # Geliştirme sunucusu
npm run build      # Production build
npm run start      # Production sunucusu
npm run lint       # ESLint kontrolü
npm run typecheck  # TypeScript tip kontrolü
npm test           # Vitest birim ve bileşen testleri
```

## Dokümantasyon

- [`docs/DESIGN.md`](docs/DESIGN.md) — Tasarım sistemi, renk/tipografi tokenları ve görsel kaynak kaydı
- [`docs/SPEC.md`](docs/SPEC.md) — Teknik spesifikasyon ve kabul kriterleri
- [`docs/DECISIONS.md`](docs/DECISIONS.md) — Mimari karar kayıtları (ADR)

## Not

Bu uygulama **demo** ödeme akışı ile çalışır; gerçek ödeme alınmaz ve harici bir veritabanı gerektirmez.
