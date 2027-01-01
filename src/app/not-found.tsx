import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı",
  description: "Aradığınız sayfa KORA üzerinde bulunamadı.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="bg-canvas">
      <div className="mx-auto flex min-h-[60svh] max-w-7xl flex-col items-start justify-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="w-full max-w-2xl border border-hairline bg-elevated p-8 sm:p-12">
          <p className="font-mono text-xs font-medium tracking-[0.14em] tabular-nums text-ink-secondary uppercase">
            404 · Sayfa Bulunamadı
          </p>
          <h1 className="mt-4 font-display text-[clamp(2rem,1.5rem+2vw,3rem)] leading-[1.08] font-medium tracking-[-0.02em] text-ink">
            Sayfa bulunamadı
          </h1>
          <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
            Aradığınız bağlantı taşınmış, kaldırılmış veya yanlış yazılmış
            olabilir. Koleksiyona ana sayfadan ya da mağazadan devam
            edebilirsiniz.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] bg-ink px-6 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Ana Sayfaya Dön
            </Link>
            <Link
              href="/magaza"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] border border-border-control bg-elevated px-6 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface"
            >
              Mağazaya Git
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
