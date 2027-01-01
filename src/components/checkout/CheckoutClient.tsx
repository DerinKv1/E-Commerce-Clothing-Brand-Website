"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Lock,
  ShoppingBag,
  Sparkles,
  Tag,
  Truck,
  X,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { useAccessibleFormErrors } from "@/hooks/useAccessibleFormErrors";
import { formatTRY } from "@/lib/format";
import type {
  CouponEvaluation,
  ResolvedCartLine,
  ShippingMethod,
} from "@/lib/pricing";

type CheckoutStep = 1 | 2 | 3;

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  streetAddress: string;
  city: string;
  postalCode: string;
}

interface PaymentFormState {
  ccNumber: string;
  ccName: string;
  ccExp: string;
  ccCsc: string;
}

interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  shippingMethod: ShippingMethod;
  contact: ContactFormState;
  cardLast4: string;
  lines: ResolvedCartLine[];
  subtotal: number;
  discountAmount: number;
  couponCode: string | null;
  shippingCost: number;
  total: number;
}

const NAME_PATTERN = "[\\p{L}\\.\\- ']+";
const CARD_NUMBER_PATTERN = "[\\d ]{10,30}";
const CARD_EXP_PATTERN = "(0[1-9]|1[0-2])\\/\\d{2}";
const CARD_CSC_PATTERN = "[0-9]{3,4}";

const INITIAL_CONTACT: ContactFormState = {
  fullName: "",
  email: "",
  phone: "",
  streetAddress: "",
  city: "",
  postalCode: "",
};

const INITIAL_PAYMENT: PaymentFormState = {
  ccNumber: "",
  ccName: "",
  ccExp: "",
  ccCsc: "",
};

const DEMO_CONTACT: ContactFormState = {
  fullName: "Deniz Kaya",
  email: "deniz.kaya@ornek.tr",
  phone: "0532 000 00 00",
  streetAddress: "Moda Caddesi No: 42, Kadıköy",
  city: "İstanbul",
  postalCode: "34710",
};

const DEMO_PAYMENT: PaymentFormState = {
  ccNumber: "4242 4242 4242 4242",
  ccName: "Deniz Kaya",
  ccExp: "08/28",
  ccCsc: "123",
};

const CHECKOUT_STEPS: ReadonlyArray<{ id: CheckoutStep; label: string }> = [
  { id: 1, label: "İletişim & Teslimat" },
  { id: 2, label: "Kargo Seçimi" },
  { id: 3, label: "Demo Ödeme" },
];

function formatCardExpiryInput(nextRaw: string, prevValue: string): string {
  const cleaned = nextRaw.replace(/[^\d/]/g, "").slice(0, 5);
  const isGrowing = cleaned.length > prevValue.length;
  if (isGrowing && /^\d{2}(\d{1,2})$/.test(cleaned)) {
    return `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
  }
  return cleaned;
}

function CheckoutSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Ödeme bilgileri yükleniyor"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="h-9 w-48 bg-surface" />
      <div className="mt-6 h-20 w-full border border-hairline bg-surface" />
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="h-12 w-full bg-surface" />
          <div className="h-12 w-full bg-surface" />
          <div className="h-24 w-full bg-surface" />
        </div>
        <div className="h-80 border border-hairline bg-surface lg:col-span-5" />
      </div>
    </div>
  );
}

function OrderConfirmation({
  receipt,
  headingRef,
}: {
  receipt: OrderReceipt;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  return (
    <section className="bg-canvas py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="border border-hairline bg-elevated p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-6">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-success uppercase">
              <Check className="h-4 w-4" aria-hidden="true" />
              Demo Sipariş Onaylandı
            </div>
            <p className="font-mono text-sm font-medium tabular-nums text-ink">
              {receipt.orderNumber}
            </p>
          </div>

          <h1
            ref={headingRef}
            tabIndex={-1}
            className="mt-6 font-display text-[clamp(1.85rem,1.45rem+1.6vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.02em] text-ink outline-none"
          >
            Siparişiniz alındı
          </h1>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
            Bu bir demo sipariştir; kartınızdan gerçek çekim yapılmamıştır ve
            ürün gönderimi yapılmayacaktır. Sepetiniz bir sonraki alışveriş
            denemesi için sıfırlandı.
          </p>

          <div className="mt-6 border-l-4 border-warning bg-surface px-4 py-3 text-sm text-ink">
            Sipariş numarası:{" "}
            <strong className="font-mono tabular-nums">
              {receipt.orderNumber}
            </strong>{" "}
            <span className="text-ink-secondary">· {receipt.createdAt}</span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-y border-hairline py-6 sm:grid-cols-3">
            <div>
              <h2 className="font-mono text-xs font-medium tracking-[0.08em] text-ink-secondary uppercase">
                Teslimat Adresi
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                {receipt.contact.fullName}
                <br />
                {receipt.contact.streetAddress}
                <br />
                {receipt.contact.postalCode
                  ? `${receipt.contact.postalCode} `
                  : ""}
                {receipt.contact.city}
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                {receipt.contact.email} · {receipt.contact.phone}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs font-medium tracking-[0.08em] text-ink-secondary uppercase">
                Kargo Yöntemi
              </h2>
              <p className="mt-2 text-sm font-medium text-ink">
                {receipt.shippingMethod === "express"
                  ? "Ekspres Kargo"
                  : "Standart Kargo"}
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                {receipt.shippingMethod === "express"
                  ? "1–2 iş günü (temsili)"
                  : "2–4 iş günü (temsili)"}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs font-medium tracking-[0.08em] text-ink-secondary uppercase">
                Ödeme (Demo)
              </h2>
              <p className="mt-2 font-mono text-sm tabular-nums text-ink">
                **** **** **** {receipt.cardLast4}
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                Gerçek tahsilat yapılmadı
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="font-mono text-xs font-medium tracking-[0.08em] text-ink-secondary uppercase">
              Sipariş Özeti
            </h2>
            <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
              {receipt.lines.map((line) => (
                <li
                  key={`${line.product.slug}-${line.item.size}`}
                  className="flex items-center gap-4 py-4"
                >
                  <div className="relative aspect-[3/4] w-14 shrink-0 overflow-hidden border border-hairline bg-photo-bg">
                    <Image
                      src={line.product.image}
                      alt={line.product.imageAlt}
                      fill
                      loading="lazy"
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-ink">
                      {line.product.name}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-ink-secondary">
                      {line.item.size} × {line.item.quantity}
                    </p>
                  </div>
                  <p className="font-mono text-sm font-medium tabular-nums text-ink">
                    {formatTRY(line.lineTotal)}
                  </p>
                </li>
              ))}
            </ul>

            <dl className="mt-6 space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-secondary">Ara Toplam</dt>
                <dd className="font-mono tabular-nums text-ink">
                  {formatTRY(receipt.subtotal)}
                </dd>
              </div>
              {receipt.discountAmount > 0 ? (
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-success">
                    İndirim
                    {receipt.couponCode ? ` (${receipt.couponCode})` : ""}
                  </dt>
                  <dd className="font-mono tabular-nums text-success">
                    -{formatTRY(receipt.discountAmount)}
                  </dd>
                </div>
              ) : null}
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-secondary">Kargo</dt>
                <dd className="font-mono tabular-nums text-ink">
                  {receipt.shippingCost === 0
                    ? "Ücretsiz"
                    : formatTRY(receipt.shippingCost)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-hairline pt-3 text-base font-medium">
                <dt className="text-ink">Toplam</dt>
                <dd className="font-mono tabular-nums text-ink">
                  {formatTRY(receipt.total)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/magaza"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] bg-ink px-6 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth"
            >
              Mağazaya Dön
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-[2px] border border-border-control bg-elevated px-6 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface"
            >
              Ana Sayfaya Dön
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CheckoutClient() {
  const {
    cart,
    couponCode,
    hydrated,
    applyCoupon,
    removeCoupon,
    getPricing,
    clearCart,
  } = useStore();
  const { showToast } = useToast();

  const step1Errors = useAccessibleFormErrors();
  const step3Errors = useAccessibleFormErrors();

  const [step, setStep] = useState<CheckoutStep>(1);
  const [contact, setContact] = useState<ContactFormState>(INITIAL_CONTACT);
  const [shippingMethod, setShippingMethod] =
    useState<ShippingMethod>("standard");
  const [payment, setPayment] = useState<PaymentFormState>(INITIAL_PAYMENT);
  const [orderReceipt, setOrderReceipt] = useState<OrderReceipt | null>(null);

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] =
    useState<CouponEvaluation | null>(null);

  const step1HeadingRef = useRef<HTMLHeadingElement | null>(null);
  const step2HeadingRef = useRef<HTMLHeadingElement | null>(null);
  const step3HeadingRef = useRef<HTMLHeadingElement | null>(null);
  const receiptHeadingRef = useRef<HTMLHeadingElement | null>(null);

  const fullNameRef = useRef<HTMLInputElement | null>(null);
  const streetAddressRef = useRef<HTMLTextAreaElement | null>(null);
  const cityRef = useRef<HTMLInputElement | null>(null);
  const ccNumberRef = useRef<HTMLInputElement | null>(null);
  const ccNameRef = useRef<HTMLInputElement | null>(null);

  const shouldFocusStepHeadingRef = useRef(false);

  // Sync non-empty whitespace/length guards cleanly with native Constraint Validation.
  useEffect(() => {
    if (fullNameRef.current) {
      fullNameRef.current.setCustomValidity(
        contact.fullName.length > 0 && contact.fullName.trim().length === 0
          ? "Lütfen ad ve soyadınızı girin."
          : ""
      );
    }
  }, [contact.fullName]);

  useEffect(() => {
    if (streetAddressRef.current) {
      streetAddressRef.current.setCustomValidity(
        contact.streetAddress.length > 0 &&
          contact.streetAddress.trim().length === 0
          ? "Lütfen açık adresinizi girin."
          : ""
      );
    }
  }, [contact.streetAddress]);

  useEffect(() => {
    if (cityRef.current) {
      cityRef.current.setCustomValidity(
        contact.city.length > 0 && contact.city.trim().length === 0
          ? "Lütfen şehir bilgisini girin."
          : ""
      );
    }
  }, [contact.city]);

  useEffect(() => {
    if (ccNumberRef.current) {
      const digits = payment.ccNumber.replace(/\D/g, "");
      const hasInvalidDigitCount =
        payment.ccNumber.length > 0 && (digits.length < 10 || digits.length > 20);
      ccNumberRef.current.setCustomValidity(
        hasInvalidDigitCount ? "Geçerli bir demo kart numarası girin." : ""
      );
    }
  }, [payment.ccNumber]);

  useEffect(() => {
    if (ccNameRef.current) {
      ccNameRef.current.setCustomValidity(
        payment.ccName.length > 0 && payment.ccName.trim().length === 0
          ? "Lütfen kart üzerindeki adı girin."
          : ""
      );
    }
  }, [payment.ccName]);

  useEffect(() => {
    if (!shouldFocusStepHeadingRef.current) return;
    shouldFocusStepHeadingRef.current = false;

    const target =
      step === 1
        ? step1HeadingRef.current
        : step === 2
          ? step2HeadingRef.current
          : step3HeadingRef.current;
    target?.focus();
  }, [step]);

  useEffect(() => {
    if (orderReceipt) {
      receiptHeadingRef.current?.focus();
    }
  }, [orderReceipt]);

  const goToStep = (nextStep: CheckoutStep) => {
    shouldFocusStepHeadingRef.current = true;
    setStep(nextStep);
  };

  const handleDemoFill = () => {
    setContact(DEMO_CONTACT);
    setPayment(DEMO_PAYMENT);
    step1Errors.resetErrors();
    step3Errors.resetErrors();
    showToast("Demo bilgileri dolduruldu. Gerçek veri kullanılmadı.", "info");
  };

  const handleStep1Submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!step1Errors.validateForm(event.currentTarget)) {
      return;
    }
    goToStep(2);
  };

  const handleStep2Submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    goToStep(3);
  };

  const handleStep3Submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!step3Errors.validateForm(event.currentTarget)) {
      return;
    }

    const pricingSnapshot = getPricing(shippingMethod);
    if (pricingSnapshot.lines.length === 0) {
      return;
    }

    // Generate random order reference strictly inside submit handler (never during render).
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `KORA-${randomCode}`;
    const digitsOnly = payment.ccNumber.replace(/\D/g, "");
    const cardLast4 = digitsOnly.slice(-4).padStart(4, "0");
    const createdAt = new Intl.DateTimeFormat("tr-TR", {
      dateStyle: "long",
      timeStyle: "short",
    }).format(new Date());

    setOrderReceipt({
      orderNumber,
      createdAt,
      shippingMethod,
      contact: {
        fullName: contact.fullName.trim(),
        email: contact.email.trim(),
        phone: contact.phone.trim(),
        streetAddress: contact.streetAddress.trim(),
        city: contact.city.trim(),
        postalCode: contact.postalCode.trim(),
      },
      cardLast4,
      lines: pricingSnapshot.lines,
      subtotal: pricingSnapshot.subtotal,
      discountAmount: pricingSnapshot.discountAmount,
      couponCode:
        pricingSnapshot.coupon && pricingSnapshot.coupon.valid
          ? pricingSnapshot.coupon.code
          : null,
      shippingCost: pricingSnapshot.shippingCost,
      total: pricingSnapshot.total,
    });

    clearCart();
    setCouponFeedback(null);
    setCouponInput("");
    showToast(`Demo siparişiniz alındı: ${orderNumber}`, "success");
  };

  const handleCouponSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const evaluation = applyCoupon(couponInput, shippingMethod);
    setCouponFeedback(evaluation);

    if (evaluation.valid) {
      setCouponInput("");
      if (evaluation.message) {
        showToast(evaluation.message, "success");
      }
    } else if (evaluation.status === "express_incompatible") {
      setCouponInput("");
      if (evaluation.message) {
        showToast(evaluation.message, "warning");
      }
    } else if (evaluation.message) {
      showToast(evaluation.message, "warning");
    }
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponFeedback(null);
    showToast("Kupon kaldırıldı.", "info");
  };

  if (!hydrated) {
    return <CheckoutSkeleton />;
  }

  if (orderReceipt) {
    return (
      <OrderConfirmation
        receipt={orderReceipt}
        headingRef={receiptHeadingRef}
      />
    );
  }

  if (cart.length === 0) {
    return (
      <section className="bg-canvas">
        <div className="mx-auto flex min-h-[58svh] max-w-7xl items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="w-full max-w-xl border border-hairline bg-elevated p-8 text-center sm:p-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-hairline bg-surface text-ink-secondary">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-medium tracking-tight text-ink">
              Sepetiniz boş
            </h1>
            <p className="mx-auto mt-3 max-w-[44ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              Demo ödeme akışını denemek için önce mağazadan veya lookbook
              sayfasından sepetinize en az bir ürün ekleyin.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/magaza"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] bg-ink px-6 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth"
              >
                Mağazaya Dön
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/lookbook"
                className="inline-flex min-h-12 items-center justify-center rounded-[2px] border border-border-control bg-elevated px-6 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface"
              >
                Lookbook&apos;u İncele
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const pricing = getPricing(shippingMethod);
  const kargo0WithExpress =
    couponCode === "KARGO0" && shippingMethod === "express";

  // Show feedback for rejected/new attempts, or live pricing.coupon for the stored couponCode.
  const visibleCouponNotice =
    couponFeedback &&
    (!couponCode || couponFeedback.code !== couponCode)
      ? couponFeedback
      : pricing.coupon;

  return (
    <div className="bg-canvas text-ink">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-6">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase">
              KORA · Simülasyon Akışı
            </p>
            <h1 className="mt-2 font-display text-[clamp(2rem,1.5rem+2vw,3rem)] leading-[1.08] font-medium tracking-[-0.02em] text-ink">
              Ödeme
            </h1>
          </div>
          <Link
            href="/magaza"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-secondary underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Alışverişe dön
          </Link>
        </div>

        {/* Prominent Demo Mode Banner */}
        <div
          role="region"
          aria-label="Demo modu uyarısı"
          className="mt-6 flex flex-col gap-4 border border-warning/40 border-l-4 border-l-warning bg-surface p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-warning"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-medium text-ink">
                Demo Modu — Gerçek ödeme alınmaz
              </p>
              <p className="mt-1 max-w-[60ch] text-xs leading-relaxed text-ink-secondary sm:text-sm">
                Bu ekran yalnızca vitrin simülasyonudur. Gerçek kart veya adres
                bilgilerinizi girmeyiniz; hiçbir veri sunucuya gönderilmez.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDemoFill}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-[2px] border border-border-control bg-elevated px-4 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-elevated"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Demo Bilgileriyle Doldur
          </button>
        </div>

        {/* 3-Step Progress Indicator */}
        <nav aria-label="Ödeme adımları" className="mt-8">
          <ol className="grid grid-cols-1 gap-2 border-y border-hairline py-4 sm:grid-cols-3 sm:gap-4">
            {CHECKOUT_STEPS.map((item) => {
              const isActive = step === item.id;
              const isCompleted = step > item.id;

              return (
                <li key={item.id}>
                  {isCompleted ? (
                    <button
                      type="button"
                      onClick={() => goToStep(item.id)}
                      className="flex min-h-11 w-full items-center gap-3 rounded-[2px] px-2 text-left text-sm transition-colors hover:bg-surface"
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center bg-success font-mono text-xs text-elevated">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="font-medium text-ink">
                        <span className="font-mono text-xs text-ink-secondary">
                          {item.id}.{" "}
                        </span>
                        {item.label}
                      </span>
                    </button>
                  ) : (
                    <div
                      aria-current={isActive ? "step" : undefined}
                      className="flex min-h-11 items-center gap-3 px-2 text-sm"
                    >
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-xs tabular-nums ${
                          isActive
                            ? "border-ink bg-ink text-elevated"
                            : "border-hairline bg-elevated text-ink-muted"
                        }`}
                      >
                        {item.id}
                      </span>
                      <span
                        className={
                          isActive
                            ? "font-medium text-ink"
                            : "text-ink-muted"
                        }
                      >
                        <span className="font-mono text-xs">{item.id}. </span>
                        {item.label}
                      </span>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Main 2-Column Checkout Layout */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Active Step Column */}
          <div className="lg:col-span-7">
            {step === 1 ? (
              <form
                ref={step1Errors.formRef}
                onSubmit={handleStep1Submit}
                noValidate
                className="space-y-6 border border-hairline bg-elevated p-5 sm:p-8"
              >
                <div className="border-b border-hairline pb-4">
                  <h2
                    ref={step1HeadingRef}
                    tabIndex={-1}
                    className="font-display text-2xl font-medium tracking-tight text-ink outline-none"
                  >
                    1. İletişim &amp; Teslimat
                  </h2>
                  <p className="mt-1 text-xs text-ink-secondary">
                    <span aria-hidden="true" className="text-error">
                      *
                    </span>{" "}
                    ile işaretli alanlar zorunludur.
                  </p>
                </div>

                <div className="space-y-5">
                  {/* Single full name input with Turkish Unicode pattern */}
                  <div className="kora-field">
                    <label
                      htmlFor="full-name"
                      className="block text-sm font-medium text-ink"
                    >
                      Ad Soyad{" "}
                      <span aria-hidden="true" className="text-error">
                        *
                      </span>
                    </label>
                    <input
                      ref={fullNameRef}
                      id="full-name"
                      name="fullName"
                      type="text"
                      value={contact.fullName}
                      onChange={(event) =>
                        setContact((prev) => ({
                          ...prev,
                          fullName: event.target.value,
                        }))
                      }
                      autoComplete="name"
                      enterKeyHint="next"
                      maxLength={80}
                      pattern={NAME_PATTERN}
                      required
                      aria-invalid="false"
                      data-error="full-name-error"
                      placeholder="Deniz Kaya"
                      className="mt-2 block w-full px-3.5 py-2.5 text-ink placeholder:text-ink-muted"
                    />
                    <p id="full-name-error" className="kora-field-error">
                      Lütfen geçerli bir ad ve soyad girin (yalnızca harf, nokta,
                      tire ve boşluk).
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="kora-field">
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-ink"
                      >
                        E-posta adresi{" "}
                        <span aria-hidden="true" className="text-error">
                          *
                        </span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={contact.email}
                        onChange={(event) =>
                          setContact((prev) => ({
                            ...prev,
                            email: event.target.value,
                          }))
                        }
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        required
                        aria-invalid="false"
                        data-error="email-error"
                        placeholder="deniz.kaya@ornek.tr"
                        className="mt-2 block w-full px-3.5 py-2.5 text-ink placeholder:text-ink-muted"
                      />
                      <p id="email-error" className="kora-field-error">
                        Lütfen geçerli bir e-posta adresi girin.
                      </p>
                    </div>

                    <div className="kora-field">
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-ink"
                      >
                        Telefon{" "}
                        <span aria-hidden="true" className="text-error">
                          *
                        </span>
                      </label>
                      <span
                        id="phone-hint"
                        className="mt-1 block text-xs text-ink-muted"
                      >
                        Ör. 0532 000 00 00
                      </span>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={contact.phone}
                        onChange={(event) =>
                          setContact((prev) => ({
                            ...prev,
                            phone: event.target.value,
                          }))
                        }
                        autoComplete="tel"
                        enterKeyHint="next"
                        aria-describedby="phone-hint"
                        aria-invalid="false"
                        data-error="phone-error"
                        required
                        className="mt-2 block w-full px-3.5 py-2.5 text-ink placeholder:text-ink-muted"
                      />
                      <p id="phone-error" className="kora-field-error">
                        Lütfen telefon numaranızı girin.
                      </p>
                    </div>
                  </div>

                  <div className="kora-field">
                    <label
                      htmlFor="street-address"
                      className="block text-sm font-medium text-ink"
                    >
                      Açık adres{" "}
                      <span aria-hidden="true" className="text-error">
                        *
                      </span>
                    </label>
                    <textarea
                      ref={streetAddressRef}
                      id="street-address"
                      name="streetAddress"
                      value={contact.streetAddress}
                      onChange={(event) =>
                        setContact((prev) => ({
                          ...prev,
                          streetAddress: event.target.value,
                        }))
                      }
                      autoComplete="street-address"
                      rows={3}
                      maxLength={300}
                      enterKeyHint="next"
                      required
                      aria-invalid="false"
                      data-error="street-address-error"
                      placeholder="Mahalle, sokak, bina ve daire bilgisi"
                      className="mt-2 block w-full px-3.5 py-2.5 text-ink placeholder:text-ink-muted"
                    />
                    <p id="street-address-error" className="kora-field-error">
                      Lütfen teslimat adresinizi girin.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="kora-field">
                      <label
                        htmlFor="city"
                        className="block text-sm font-medium text-ink"
                      >
                        Şehir{" "}
                        <span aria-hidden="true" className="text-error">
                          *
                        </span>
                      </label>
                      <input
                        ref={cityRef}
                        id="city"
                        name="city"
                        type="text"
                        value={contact.city}
                        onChange={(event) =>
                          setContact((prev) => ({
                            ...prev,
                            city: event.target.value,
                          }))
                        }
                        autoComplete="address-level2"
                        enterKeyHint="next"
                        maxLength={60}
                        required
                        aria-invalid="false"
                        data-error="city-error"
                        placeholder="İstanbul"
                        className="mt-2 block w-full px-3.5 py-2.5 text-ink placeholder:text-ink-muted"
                      />
                      <p id="city-error" className="kora-field-error">
                        Lütfen şehir bilgisini girin.
                      </p>
                    </div>

                    <div className="kora-field">
                      <label
                        htmlFor="postal-code"
                        className="block text-sm font-medium text-ink"
                      >
                        Posta kodu{" "}
                        <span className="font-normal text-ink-muted">
                          (isteğe bağlı)
                        </span>
                      </label>
                      <input
                        id="postal-code"
                        name="postalCode"
                        type="text"
                        value={contact.postalCode}
                        onChange={(event) =>
                          setContact((prev) => ({
                            ...prev,
                            postalCode: event.target.value,
                          }))
                        }
                        autoComplete="postal-code"
                        inputMode="numeric"
                        enterKeyHint="next"
                        maxLength={12}
                        aria-invalid="false"
                        placeholder="34710"
                        className="mt-2 block w-full px-3.5 py-2.5 text-ink placeholder:text-ink-muted"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-ink px-6 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth"
                  >
                    Kargo Seçimine Geç
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <p
                  aria-live="polite"
                  aria-atomic="true"
                  className="visually-hidden"
                >
                  {step1Errors.liveAnnouncement}
                </p>
              </form>
            ) : null}

            {step === 2 ? (
              <form
                onSubmit={handleStep2Submit}
                noValidate
                className="space-y-6 border border-hairline bg-elevated p-5 sm:p-8"
              >
                <div className="border-b border-hairline pb-4">
                  <h2
                    ref={step2HeadingRef}
                    tabIndex={-1}
                    className="font-display text-2xl font-medium tracking-tight text-ink outline-none"
                  >
                    2. Kargo Seçimi
                  </h2>
                  <p className="mt-1 text-sm text-ink-secondary">
                    Teslimat süreleri demo amaçlı temsilidir.
                  </p>
                </div>

                <fieldset className="space-y-3">
                  <legend className="text-sm font-medium text-ink">
                    Teslimat yöntemi
                  </legend>

                  <div
                    className={`flex min-h-16 items-start gap-3 rounded-[2px] border p-4 transition-colors ${
                      shippingMethod === "standard"
                        ? "border-ink bg-surface"
                        : "border-border-control bg-elevated hover:bg-surface/60"
                    }`}
                  >
                    <input
                      id="shipping-standard"
                      name="shippingMethod"
                      type="radio"
                      value="standard"
                      checked={shippingMethod === "standard"}
                      onChange={() => setShippingMethod("standard")}
                      className="mt-1 h-4 w-4 shrink-0 accent-ink"
                    />
                    <label
                      htmlFor="shipping-standard"
                      className="flex flex-1 cursor-pointer items-start justify-between gap-4"
                    >
                      <div>
                        <span className="block text-sm font-medium text-ink">
                          Standart Kargo
                        </span>
                        <span className="mt-0.5 block text-xs text-ink-secondary">
                          2–4 iş günü (temsili)
                        </span>
                        {pricing.standardShippingCost === 0 ? (
                          <span className="mt-1 inline-block text-xs text-success">
                            {couponCode === "KARGO0"
                              ? "KARGO0 kuponu ile ücretsiz"
                              : "₺2.500 üzeri ücretsiz"}
                          </span>
                        ) : null}
                      </div>
                      <span className="font-mono text-sm font-medium tabular-nums text-ink">
                        {pricing.standardShippingCost === 0
                          ? "Ücretsiz"
                          : formatTRY(pricing.standardShippingCost)}
                      </span>
                    </label>
                  </div>

                  <div
                    className={`flex min-h-16 items-start gap-3 rounded-[2px] border p-4 transition-colors ${
                      shippingMethod === "express"
                        ? "border-ink bg-surface"
                        : "border-border-control bg-elevated hover:bg-surface/60"
                    }`}
                  >
                    <input
                      id="shipping-express"
                      name="shippingMethod"
                      type="radio"
                      value="express"
                      checked={shippingMethod === "express"}
                      onChange={() => setShippingMethod("express")}
                      className="mt-1 h-4 w-4 shrink-0 accent-ink"
                    />
                    <label
                      htmlFor="shipping-express"
                      className="flex flex-1 cursor-pointer items-start justify-between gap-4"
                    >
                      <div>
                        <span className="block text-sm font-medium text-ink">
                          Ekspres Kargo
                        </span>
                        <span className="mt-0.5 block text-xs text-ink-secondary">
                          1–2 iş günü (temsili)
                        </span>
                      </div>
                      <span className="font-mono text-sm font-medium tabular-nums text-ink">
                        {formatTRY(pricing.expressShippingCost)}
                      </span>
                    </label>
                  </div>
                </fieldset>

                {kargo0WithExpress ? (
                  <p
                    role="status"
                    className="flex items-start gap-2 border-l-2 border-warning bg-surface px-3.5 py-2.5 text-sm text-warning"
                  >
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>KARGO0 kodu yalnızca Standart kargoda geçerlidir.</span>
                  </p>
                ) : null}

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => goToStep(1)}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] border border-border-control bg-elevated px-6 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Geri
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[2px] bg-ink px-6 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth"
                  >
                    Demo Ödeme Adımına Geç
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            ) : null}

            {step === 3 ? (
              <form
                ref={step3Errors.formRef}
                onSubmit={handleStep3Submit}
                noValidate
                className="space-y-6 border border-hairline bg-elevated p-5 sm:p-8"
              >
                <div className="border-b border-hairline pb-4">
                  <h2
                    ref={step3HeadingRef}
                    tabIndex={-1}
                    className="font-display text-2xl font-medium tracking-tight text-ink outline-none"
                  >
                    3. Demo Ödeme
                  </h2>
                  <p className="mt-1 text-xs text-ink-secondary">
                    <span aria-hidden="true" className="text-error">
                      *
                    </span>{" "}
                    ile işaretli alanlar zorunludur.
                  </p>
                </div>

                <p className="flex items-start gap-2.5 border-l-4 border-warning bg-surface px-4 py-3 text-sm leading-relaxed text-ink">
                  <Lock
                    className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                    aria-hidden="true"
                  />
                  <span>
                    Gerçek kart bilginizi girmeyiniz. Bu ekran yalnızca
                    simülasyon amaçlıdır.
                  </span>
                </p>

                <div className="space-y-5">
                  <div className="kora-field">
                    <label
                      htmlFor="cc-number"
                      className="block text-sm font-medium text-ink"
                    >
                      Kart numarası (demo){" "}
                      <span aria-hidden="true" className="text-error">
                        *
                      </span>
                    </label>
                    <input
                      ref={ccNumberRef}
                      id="cc-number"
                      name="cc-number"
                      type="text"
                      value={payment.ccNumber}
                      onChange={(event) =>
                        setPayment((prev) => ({
                          ...prev,
                          ccNumber: event.target.value,
                        }))
                      }
                      autoComplete="cc-number"
                      inputMode="numeric"
                      pattern={CARD_NUMBER_PATTERN}
                      maxLength={50}
                      enterKeyHint="next"
                      required
                      aria-invalid="false"
                      data-error="cc-number-error"
                      placeholder="4242 4242 4242 4242"
                      className="mt-2 block w-full px-3.5 py-2.5 font-mono tabular-nums text-ink placeholder:text-ink-muted"
                    />
                    <p id="cc-number-error" className="kora-field-error">
                      Lütfen geçerli uzunlukta bir demo kart numarası girin
                      (ör. 4242 4242 4242 4242).
                    </p>
                  </div>

                  <div className="kora-field">
                    <label
                      htmlFor="cc-name"
                      className="block text-sm font-medium text-ink"
                    >
                      Kart üzerindeki ad{" "}
                      <span aria-hidden="true" className="text-error">
                        *
                      </span>
                    </label>
                    <input
                      ref={ccNameRef}
                      id="cc-name"
                      name="cc-name"
                      type="text"
                      value={payment.ccName}
                      onChange={(event) =>
                        setPayment((prev) => ({
                          ...prev,
                          ccName: event.target.value,
                        }))
                      }
                      autoComplete="cc-name"
                      pattern={NAME_PATTERN}
                      maxLength={50}
                      enterKeyHint="next"
                      required
                      aria-invalid="false"
                      data-error="cc-name-error"
                      placeholder="Deniz Kaya"
                      className="mt-2 block w-full px-3.5 py-2.5 text-ink placeholder:text-ink-muted"
                    />
                    <p id="cc-name-error" className="kora-field-error">
                      Lütfen kart üzerindeki adı girin.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="kora-field">
                      <label
                        htmlFor="cc-exp"
                        className="block text-sm font-medium text-ink"
                      >
                        Son kullanma tarihi{" "}
                        <span aria-hidden="true" className="text-error">
                          *
                        </span>
                      </label>
                      <span
                        id="cc-exp-hint"
                        className="mt-1 block text-xs text-ink-muted"
                      >
                        Format: AA/YY (ör. 08/28)
                      </span>
                      <input
                        id="cc-exp"
                        name="cc-exp"
                        type="text"
                        value={payment.ccExp}
                        onChange={(event) =>
                          setPayment((prev) => ({
                            ...prev,
                            ccExp: formatCardExpiryInput(
                              event.target.value,
                              prev.ccExp
                            ),
                          }))
                        }
                        autoComplete="cc-exp"
                        inputMode="numeric"
                        maxLength={5}
                        pattern={CARD_EXP_PATTERN}
                        aria-describedby="cc-exp-hint"
                        enterKeyHint="next"
                        required
                        aria-invalid="false"
                        data-error="cc-exp-error"
                        placeholder="08/28"
                        className="mt-2 block w-full px-3.5 py-2.5 font-mono tabular-nums text-ink placeholder:text-ink-muted"
                      />
                      <p id="cc-exp-error" className="kora-field-error">
                        AA/YY formatında geçerli bir ay/yıl girin (ör. 08/28).
                      </p>
                    </div>

                    <div className="kora-field">
                      <label
                        htmlFor="cc-csc"
                        className="block text-sm font-medium text-ink"
                      >
                        Güvenlik kodu (CVC){" "}
                        <span aria-hidden="true" className="text-error">
                          *
                        </span>
                      </label>
                      <span
                        id="cc-csc-hint"
                        className="mt-1 block text-xs text-ink-muted"
                      >
                        3 veya 4 haneli demo kod
                      </span>
                      <input
                        id="cc-csc"
                        name="cc-csc"
                        type="text"
                        value={payment.ccCsc}
                        onChange={(event) =>
                          setPayment((prev) => ({
                            ...prev,
                            ccCsc: event.target.value,
                          }))
                        }
                        autoComplete="cc-csc"
                        inputMode="numeric"
                        maxLength={4}
                        pattern={CARD_CSC_PATTERN}
                        aria-describedby="cc-csc-hint"
                        enterKeyHint="done"
                        required
                        aria-invalid="false"
                        data-error="cc-csc-error"
                        placeholder="123"
                        className="mt-2 block w-full px-3.5 py-2.5 font-mono tabular-nums text-ink placeholder:text-ink-muted"
                      />
                      <p id="cc-csc-error" className="kora-field-error">
                        3 veya 4 haneli sayısal güvenlik kodu girin.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => goToStep(2)}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] border border-border-control bg-elevated px-6 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Geri
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[2px] bg-ink px-6 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth"
                  >
                    <span>Demo Siparişi Tamamla</span>
                    <span className="font-mono text-xs tabular-nums text-elevated/90">
                      · {formatTRY(pricing.total)}
                    </span>
                  </button>
                </div>

                <p
                  aria-live="polite"
                  aria-atomic="true"
                  className="visually-hidden"
                >
                  {step3Errors.liveAnnouncement}
                </p>
              </form>
            ) : null}
          </div>

          {/* Sticky Order Summary Column (sibling to step forms — zero nested forms) */}
          <aside
            aria-label="Sipariş özeti"
            className="border border-hairline bg-elevated p-5 sm:p-6 lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="flex items-baseline justify-between gap-3 border-b border-hairline pb-4">
              <h2 className="font-display text-lg font-medium tracking-tight text-ink">
                Sipariş Özeti
              </h2>
              <span className="font-mono text-xs tabular-nums text-ink-secondary">
                {pricing.itemCount} ürün
              </span>
            </div>

            {/* Free Shipping Progress */}
            <div className="mt-4 border border-hairline bg-surface p-3.5">
              <div className="flex items-center gap-2 text-xs text-ink">
                <Truck
                  className={`h-4 w-4 shrink-0 ${
                    pricing.hasFreeStandardShipping
                      ? "text-success"
                      : "text-ink-secondary"
                  }`}
                  aria-hidden="true"
                />
                <span>{pricing.freeShippingMessage}</span>
              </div>
              <div
                role="progressbar"
                aria-label="Ücretsiz standart kargo ilerlemesi"
                aria-valuemin={0}
                aria-valuemax={pricing.freeShippingThreshold}
                aria-valuenow={Math.min(
                  pricing.freeShippingThreshold,
                  pricing.discountedSubtotal
                )}
                className="mt-2.5 h-1.5 w-full overflow-hidden bg-hairline"
              >
                <div
                  className={`h-full transition-[width] duration-300 ${
                    pricing.hasFreeStandardShipping ? "bg-success" : "bg-ink"
                  }`}
                  style={{ width: `${pricing.freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Cart Lines */}
            <ul className="mt-4 divide-y divide-hairline border-b border-hairline">
              {pricing.lines.map((line) => (
                <li
                  key={`${line.product.slug}-${line.item.size}`}
                  className="flex items-start gap-3 py-3.5"
                >
                  <Link
                    href={`/urun/${line.product.slug}`}
                    className="relative aspect-[3/4] w-14 shrink-0 overflow-hidden border border-hairline bg-photo-bg"
                  >
                    <Image
                      src={line.product.image}
                      alt={line.product.imageAlt}
                      fill
                      loading="lazy"
                      sizes="56px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/urun/${line.product.slug}`}
                      className="text-sm font-medium text-ink underline-offset-4 hover:text-accent-earth hover:underline"
                    >
                      {line.product.name}
                    </Link>
                    <p className="mt-0.5 font-mono text-xs text-ink-secondary">
                      {line.item.size} × {line.item.quantity}
                    </p>
                  </div>
                  <p className="font-mono text-sm font-medium tabular-nums text-ink">
                    {formatTRY(line.lineTotal)}
                  </p>
                </li>
              ))}
            </ul>

            {/* Coupon Form (standalone form, never nested inside checkout step forms) */}
            <form
              onSubmit={handleCouponSubmit}
              noValidate
              className="mt-5 border-b border-hairline pb-5"
            >
              <label
                htmlFor="checkout-coupon"
                className="flex items-center gap-1.5 text-sm font-medium text-ink"
              >
                <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                Kupon kodu
              </label>
              <span
                id="checkout-coupon-hint"
                className="mt-1 block text-xs text-ink-muted"
              >
                Kodlar: HOSGELDIN10, KORA15 (min. ₺3.000), KARGO0
              </span>

              <div className="mt-2 flex gap-2">
                <input
                  id="checkout-coupon"
                  name="coupon"
                  type="text"
                  value={couponInput}
                  onChange={(event) => setCouponInput(event.target.value)}
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="done"
                  aria-describedby="checkout-coupon-hint"
                  aria-invalid="false"
                  placeholder="HOSGELDIN10"
                  className="min-w-0 flex-1 px-3 py-2 font-mono text-sm uppercase text-ink placeholder:text-ink-muted"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-[2px] border border-ink bg-elevated px-4 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-elevated"
                >
                  Uygula
                </button>
              </div>

              {couponCode ? (
                <div className="mt-3 flex items-center justify-between gap-2 border border-hairline bg-surface px-3 py-2 text-xs">
                  <span className="font-mono font-medium text-ink">
                    Aktif kod: {couponCode}
                  </span>
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    className="inline-flex min-h-7 items-center gap-1 font-medium text-ink-secondary underline-offset-4 hover:text-error hover:underline"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    Kaldır
                  </button>
                </div>
              ) : null}

              {visibleCouponNotice?.message ? (
                <p
                  role="status"
                  className={`mt-2.5 text-xs leading-relaxed ${
                    visibleCouponNotice.valid
                      ? "text-success"
                      : visibleCouponNotice.status === "threshold_not_met" ||
                          visibleCouponNotice.status === "express_incompatible"
                        ? "text-warning"
                        : "text-error"
                  }`}
                >
                  {visibleCouponNotice.message}
                </p>
              ) : null}
            </form>

            {/* Totals Breakdown */}
            <dl className="mt-5 space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-secondary">Ara Toplam</dt>
                <dd className="font-mono tabular-nums text-ink">
                  {formatTRY(pricing.subtotal)}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt
                  className={
                    pricing.discountAmount > 0
                      ? "text-success"
                      : "text-ink-secondary"
                  }
                >
                  İndirim
                </dt>
                <dd
                  className={`font-mono tabular-nums ${
                    pricing.discountAmount > 0 ? "text-success" : "text-ink"
                  }`}
                >
                  {pricing.discountAmount > 0
                    ? `-${formatTRY(pricing.discountAmount)}`
                    : formatTRY(0)}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-secondary">
                  Kargo ({shippingMethod === "express" ? "Ekspres" : "Standart"}
                  )
                </dt>
                <dd className="font-mono tabular-nums text-ink">
                  {pricing.shippingCost === 0
                    ? "Ücretsiz"
                    : formatTRY(pricing.shippingCost)}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-hairline pt-3 text-base font-medium">
                <dt className="text-ink">Toplam</dt>
                <dd className="font-mono tabular-nums text-ink">
                  {formatTRY(pricing.total)}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  );
}
