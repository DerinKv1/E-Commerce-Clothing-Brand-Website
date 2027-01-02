"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  COMPLETE_SPINNER_DONE_MS,
  COMPLETE_SPINNER_LOADING_MS,
  CompleteSpinnerButton,
  type CompleteState,
} from "@/components/microkit/complete-spinner-button";
import { useToast } from "@/components/providers/ToastProvider";
import { useAccessibleFormErrors } from "@/hooks/useAccessibleFormErrors";
import { CATEGORIES } from "@/lib/catalog";
import { BRAND_CITY, BRAND_NAME, BRAND_TAGLINE } from "@/lib/site";

export function Footer() {
  const { showToast } = useToast();
  const { formRef, liveAnnouncement, validateForm, resetErrors } =
    useAccessibleFormErrors();
  const [email, setEmail] = useState("");
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<CompleteState>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState !== "idle") {
      return;
    }

    const form = event.currentTarget;
    if (!validateForm(form)) {
      setConfirmation(null);
      return;
    }

    setConfirmation(null);
    setSubmitState("loading");

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      const message =
        "Demo bülten kaydınız alındı. E-posta adresiniz kaydedilmedi.";
      setSubmitState("done");
      setConfirmation(message);
      showToast("Demo bülten kaydınız alındı.", "success");
      setEmail("");
      form.reset();
      resetErrors(form);

      timerRef.current = window.setTimeout(() => {
        setSubmitState("idle");
        timerRef.current = null;
      }, COMPLETE_SPINNER_DONE_MS);
    }, COMPLETE_SPINNER_LOADING_MS);
  };

  return (
    <footer className="border-t border-hairline bg-surface text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Link
              href="/"
              className="inline-block font-display text-[2.25rem] leading-none font-normal tracking-[0.14em] text-ink"
            >
              {BRAND_NAME}
            </Link>
            <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-ink-secondary">
              {BRAND_TAGLINE} {BRAND_CITY}.
            </p>
            <p className="mt-4 max-w-[34ch] text-xs leading-relaxed text-ink-muted">
              Bu mağaza bir demo uygulamasıdır; gerçek ödeme alınmaz ve kişisel
              veri gönderilmez.
            </p>
          </div>

          <nav
            aria-label="Alt bilgi"
            className="grid grid-cols-2 gap-8 md:col-span-4"
          >
            <div>
              <h2 className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
                Kategoriler
              </h2>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link
                    href="/magaza"
                    className="inline-flex min-h-8 items-center text-sm text-ink-secondary transition-colors hover:text-ink"
                  >
                    Tüm Ürünler
                  </Link>
                </li>
                {CATEGORIES.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/magaza?kategori=${category.slug}`}
                      className="inline-flex min-h-8 items-center text-sm text-ink-secondary transition-colors hover:text-ink"
                    >
                      {category.shortLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
                Koleksiyon
              </h2>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link
                    href="/lookbook"
                    className="inline-flex min-h-8 items-center text-sm text-ink-secondary transition-colors hover:text-ink"
                  >
                    Lookbook
                  </Link>
                </li>
                <li>
                  <Link
                    href="/favoriler"
                    className="inline-flex min-h-8 items-center text-sm text-ink-secondary transition-colors hover:text-ink"
                  >
                    Favoriler
                  </Link>
                </li>
                <li>
                  <Link
                    href="/odeme"
                    className="inline-flex min-h-8 items-center text-sm text-ink-secondary transition-colors hover:text-ink"
                  >
                    Demo Ödeme
                  </Link>
                </li>
              </ul>
            </div>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
              Demo Bülten
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Yeni gramaj ve kapsül duyurularını görmek için test amaçlı abone
              olabilirsiniz.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="mt-4 space-y-3"
            >
              <div className="kora-field">
                <label
                  htmlFor="newsletter-email"
                  className="block text-sm font-medium text-ink"
                >
                  E-posta adresi{" "}
                  <span aria-hidden="true" className="text-error">
                    *
                  </span>
                </label>
                <p
                  id="newsletter-email-hint"
                  className="mt-1 text-xs text-ink-muted"
                >
                  Demo formu — e-posta adresiniz kaydedilmez.
                </p>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="done"
                  required
                  aria-invalid="false"
                  aria-describedby="newsletter-email-hint"
                  data-error="newsletter-email-error"
                  placeholder="adiniz@ornek.com"
                  className="mt-2 block w-full px-3.5 py-2.5 text-ink placeholder:text-ink-muted"
                />
                <p id="newsletter-email-error" className="kora-field-error">
                  Lütfen geçerli bir e-posta adresi girin.
                </p>
              </div>

              <CompleteSpinnerButton
                type="submit"
                fullWidth
                state={submitState}
                loadingLabel="Abone olunuyor"
                doneLabel="Abone olundu"
              >
                Abone ol (Demo)
              </CompleteSpinnerButton>

              <p
                aria-live="polite"
                aria-atomic="true"
                className="visually-hidden"
              >
                {liveAnnouncement}
              </p>

              {confirmation ? (
                <p
                  role="status"
                  className="border-l-2 border-success bg-elevated px-3 py-2 text-xs leading-relaxed text-success"
                >
                  {confirmation}
                </p>
              ) : null}
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {BRAND_NAME}</p>
          <p>{BRAND_CITY} · Demo Vitrin</p>
        </div>
      </div>
    </footer>
  );
}
