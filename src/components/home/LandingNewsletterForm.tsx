"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LandingNewsletterForm() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const trimmed = email.trim();
  const isInvalid =
    touched && (!trimmed || !EMAIL_PATTERN.test(trimmed));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    if (!trimmed || !EMAIL_PATTERN.test(trimmed)) {
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mt-8 rounded-[2px] border border-elevated/25 bg-elevated/5 px-4 py-3 text-sm text-elevated"
      >
        Teşekkürler. Demo modu aktif olduğu için{" "}
        <span className="font-mono text-xs">{trimmed}</span> kaydedilmedi.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mt-8 max-w-md"
      aria-label="Kapsül bülteni kayıt formu"
    >
      <label
        htmlFor="landing-newsletter-email"
        className="block font-mono text-xs tracking-[0.1em] text-elevated/70 uppercase"
      >
        Yeni kapsül ve üretim notları
      </label>
      <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
        <input
          id="landing-newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="ornek@eposta.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched(true)}
          aria-invalid={isInvalid ? "true" : undefined}
          aria-describedby={isInvalid ? "landing-newsletter-error" : undefined}
          className="min-h-12 flex-1 rounded-[2px] border border-elevated/30 bg-elevated/5 px-4 text-sm text-elevated placeholder:text-elevated/45 focus-visible:border-elevated focus-visible:outline-none"
        />
        <button
          type="submit"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[2px] border border-elevated/35 bg-elevated/10 px-5 text-sm font-medium text-elevated transition-colors hover:bg-elevated hover:text-ink"
        >
          <span>Katıl</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {isInvalid ? (
        <p
          id="landing-newsletter-error"
          role="alert"
          className="mt-2 text-xs text-elevated/85"
        >
          Lütfen geçerli bir e-posta adresi girin.
        </p>
      ) : null}
    </form>
  );
}
