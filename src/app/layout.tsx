import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileMenuDrawer } from "@/components/layout/MobileMenuDrawer";
import { CartDrawer } from "@/components/overlays/CartDrawer";
import { SearchModal } from "@/components/overlays/SearchModal";
import { SizeGuideModal } from "@/components/overlays/SizeGuideModal";
import ClickEffects from "@/components/motion/ClickEffects";
import { EditorialProgressRail } from "@/components/motion/EditorialChoreography";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { OverlayProvider } from "@/components/providers/OverlayProvider";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { ToastViewport } from "@/components/ui/ToastViewport";
import { BRAND_NAME, DEFAULT_OG_IMAGE, SITE_URL, buildOpenGraph } from "@/lib/site";
import "./globals.css";

const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap";
const OPEN_SAUCE_FONTS_HREF =
  "https://cdn.jsdelivr.net/fontsource/fonts/open-sauce-sans:vf@latest/latin-wght-normal.css";

const DEFAULT_TITLE = "KORA — Ağır Gramajlı Günlük Formlar";
const DEFAULT_DESCRIPTION =
  "İstanbul doğumlu minimal ağır gramajlı günlük giyim. 280–300 GSM baskılı ve basic tişörtler, 460–520 GSM hoodie ve sweatshirtler ve twill ceketler.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s — ${BRAND_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: buildOpenGraph({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  }),
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href={OPEN_SAUCE_FONTS_HREF} />
      </head>
      <body className="overflow-x-clip bg-canvas font-sans text-ink antialiased">
        <SmoothScrollProvider />
        <MotionProvider>
          <StoreProvider>
            <ToastProvider>
              <OverlayProvider>
                <EditorialProgressRail />
                <ClickEffects />
                <a href="#main-content" className="skip-link">
                  İçeriğe geç
                </a>
                <AnnouncementBar />
                <Header />
                <main id="main-content" className="min-h-[60svh]">
                  {children}
                </main>
                <Footer />
                <MobileMenuDrawer />
                <CartDrawer />
                <SearchModal />
                <SizeGuideModal />
                <ToastViewport />
              </OverlayProvider>
            </ToastProvider>
          </StoreProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
