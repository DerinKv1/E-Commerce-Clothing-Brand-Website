"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useOverlay } from "@/components/providers/OverlayProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { NativeDialog } from "@/components/ui/NativeDialog";
import { formatTRY } from "@/lib/format";

interface InlineNotice {
  text: string;
  tone: "success" | "warning" | "error" | "info";
}

export function CartDrawer() {
  const { activeOverlay, closeOverlay } = useOverlay();
  const {
    couponCode,
    hydrated,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
    getPricing,
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [inlineNotice, setInlineNotice] = useState<InlineNotice | null>(null);
  const emptyHeadingRef = useRef<HTMLParagraphElement | null>(null);
  const shouldFocusEmptyRef = useRef(false);

  const isOpen = activeOverlay === "cart";
  const pricing = getPricing("standard");
  const isEmpty = pricing.lines.length === 0;

  useEffect(() => {
    if (isEmpty && shouldFocusEmptyRef.current) {
      shouldFocusEmptyRef.current = false;
      emptyHeadingRef.current?.focus();
    }
  }, [isEmpty]);

  const dynamicCouponNotice: InlineNotice | null =
    pricing.coupon && !pricing.coupon.valid && pricing.coupon.message
      ? {
          text: pricing.coupon.message,
          tone:
            pricing.coupon.status === "threshold_not_met" ||
            pricing.coupon.status === "express_incompatible"
              ? "warning"
              : "error",
        }
      : null;

  const activeNotice = inlineNotice ?? dynamicCouponNotice;

  const handleCouponSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const evaluation = applyCoupon(couponInput, "standard");

    if (evaluation.valid) {
      setCouponInput("");
      setInlineNotice({
        text: evaluation.message ?? `${evaluation.code} kuponu uygulandı.`,
        tone: "success",
      });
      return;
    }

    setInlineNotice({
      text:
        evaluation.message ??
        "Geçersiz kupon kodu. Lütfen kontrol edip tekrar deneyin.",
      tone:
        evaluation.status === "threshold_not_met" ||
        evaluation.status === "express_incompatible"
          ? "warning"
          : "error",
    });
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setInlineNotice({
      text: "Kupon kaldırıldı.",
      tone: "info",
    });
  };

  const handleDecrement = (
    slug: string,
    size: (typeof pricing.lines)[number]["item"]["size"],
    nextQty: number,
    name: string
  ) => {
    if (nextQty <= 0) {
      if (pricing.lines.length === 1) {
        shouldFocusEmptyRef.current = true;
      }
      setInlineNotice({
        text: `${name} (${size}) sepetten kaldırıldı.`,
        tone: "info",
      });
    } else {
      setInlineNotice(null);
    }
    updateQuantity(slug, size, nextQty);
  };

  const handleIncrement = (slug: string, size: (typeof pricing.lines)[number]["item"]["size"], currentQty: number, stock: number) => {
    if (currentQty >= stock) {
      setInlineNotice({
        text: `Bu beden için maksimum stok adedine (${stock}) ulaşıldı.`,
        tone: "warning",
      });
      return;
    }
    setInlineNotice(null);
    updateQuantity(slug, size, currentQty + 1);
  };

  const handleRemoveItem = (slug: string, size: (typeof pricing.lines)[number]["item"]["size"], name: string) => {
    if (pricing.lines.length === 1) {
      shouldFocusEmptyRef.current = true;
    }
    setInlineNotice({
      text: `${name} (${size}) sepetten kaldırıldı.`,
      tone: "info",
    });
    removeItem(slug, size);
  };

  return (
    <NativeDialog
      open={isOpen}
      onClose={closeOverlay}
      variant="drawer-end"
      labelledBy="cart-drawer-title"
      className="bg-elevated"
    >
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
        <div className="flex items-baseline gap-2.5">
          <h2
            id="cart-drawer-title"
            className="font-display text-lg font-semibold tracking-tight text-ink"
          >
            Sepetim
          </h2>
          {hydrated && pricing.itemCount > 0 ? (
            <span className="font-mono text-xs text-ink-secondary tabular-nums">
              ({pricing.itemCount} ürün)
            </span>
          ) : null}
        </div>
        <button
          type="button"
          autoFocus
          onClick={closeOverlay}
          aria-label="Kapat"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[2px] text-ink transition-colors hover:bg-surface"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {isEmpty ? (
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
          {inlineNotice ? (
            <p
              role="status"
              className="mb-4 rounded-[2px] border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary"
            >
              {inlineNotice.text}
            </p>
          ) : null}
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[2px] border border-hairline bg-surface text-ink-secondary">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
          </div>
          <p
            ref={emptyHeadingRef}
            tabIndex={-1}
            className="font-display text-base font-medium text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            Sepetiniz şu anda boş.
          </p>
          <p className="mt-1.5 max-w-[30ch] text-sm text-ink-secondary">
            Ağır gramajlı günlük formları inceleyerek koleksiyonunuzu oluşturabilirsiniz.
          </p>
          <Link
            href="/magaza"
            onClick={closeOverlay}
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-[2px] bg-ink px-6 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth"
          >
            Mağazayı Keşfet
          </Link>
        </div>
      ) : (
        <>
          <div className="border-b border-hairline bg-canvas px-5 py-3.5">
            <div className="flex items-baseline justify-between gap-3 text-xs">
              <p
                className={
                  pricing.hasFreeStandardShipping
                    ? "font-medium text-success"
                    : "font-medium text-ink"
                }
              >
                {pricing.freeShippingMessage}
              </p>
              <span className="shrink-0 font-mono text-ink-secondary tabular-nums">
                {formatTRY(Math.min(pricing.freeShippingThreshold, pricing.discountedSubtotal))}
                {" / "}
                {formatTRY(pricing.freeShippingThreshold)}
              </span>
            </div>
            <progress
              max={pricing.freeShippingThreshold}
              value={Math.min(
                pricing.freeShippingThreshold,
                pricing.discountedSubtotal
              )}
              aria-label="Ücretsiz standart kargo ilerlemesi"
              className={`mt-2 block h-1.5 w-full appearance-none overflow-hidden rounded-none bg-surface [&::-webkit-progress-bar]:bg-surface [&::-webkit-progress-value]:transition-[width] [&::-webkit-progress-value]:duration-300 [&::-moz-progress-bar]:transition-[width] [&::-moz-progress-bar]:duration-300 ${
                pricing.hasFreeStandardShipping
                  ? "[&::-webkit-progress-value]:bg-success [&::-moz-progress-bar]:bg-success"
                  : "[&::-webkit-progress-value]:bg-ink [&::-moz-progress-bar]:bg-ink"
              }`}
            />
          </div>

          <div className="flex-1 overflow-y-auto px-5">
            <ul className="divide-y divide-hairline">
              {pricing.lines.map(({ item, product, unitPrice, lineTotal, stock }) => {
                const atMaxStock = item.quantity >= stock;

                return (
                  <li
                    key={`${item.slug}-${item.size}`}
                    className="flex gap-3.5 py-4"
                  >
                    <Link
                      href={`/urun/${product.slug}`}
                      onClick={closeOverlay}
                      className="shrink-0 overflow-hidden border border-hairline bg-photo-bg"
                      aria-label={product.name}
                    >
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        width={72}
                        height={96}
                        loading="lazy"
                        className="h-24 w-[72px] object-cover"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/urun/${product.slug}`}
                          onClick={closeOverlay}
                          className="font-display text-sm font-medium leading-snug text-ink transition-colors hover:text-accent-earth"
                        >
                          {product.name}
                        </Link>
                        <span className="shrink-0 font-mono text-sm font-medium text-ink tabular-nums">
                          {formatTRY(lineTotal)}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-ink-secondary">
                        {product.colorLabel} · {item.size} · {product.gsmLabel}
                      </p>

                      {item.quantity > 1 ? (
                        <p className="mt-0.5 font-mono text-[0.75rem] text-ink-muted tabular-nums">
                          Birim: {formatTRY(unitPrice)}
                        </p>
                      ) : null}

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2.5">
                        <div className="inline-flex items-center border border-border-control bg-canvas">
                          <button
                            type="button"
                            onClick={() =>
                              handleDecrement(
                                item.slug,
                                item.size,
                                item.quantity - 1,
                                product.name
                              )
                            }
                            aria-label={`${product.name} (${item.size}) adedini azalt`}
                            className="inline-flex min-h-11 min-w-11 items-center justify-center text-ink transition-colors hover:bg-surface"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span
                            className="min-w-8 text-center font-mono text-sm text-ink tabular-nums"
                            aria-label={`Adet: ${item.quantity}`}
                          >
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={atMaxStock}
                            onClick={() =>
                              handleIncrement(
                                item.slug,
                                item.size,
                                item.quantity,
                                stock
                              )
                            }
                            aria-label={`${product.name} (${item.size}) adedini artır`}
                            className="inline-flex min-h-11 min-w-11 items-center justify-center text-ink transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:text-ink-muted/60 disabled:hover:bg-transparent"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleRemoveItem(item.slug, item.size, product.name)
                          }
                          aria-label={`${product.name} (${item.size}) ürününü sepetten kaldır`}
                          className="inline-flex min-h-11 items-center gap-1 rounded-[2px] px-2 text-xs text-ink-secondary transition-colors hover:bg-surface hover:text-error"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kaldır</span>
                        </button>
                      </div>

                      {atMaxStock ? (
                        <p className="mt-1.5 text-xs font-medium text-warning">
                          Maks. stok ({stock} adet)
                        </p>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border-t border-hairline bg-canvas px-5 py-4">
            <form onSubmit={handleCouponSubmit} noValidate className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="cart-coupon"
                  className="text-xs font-medium text-ink"
                >
                  Kupon kodu
                </label>
                <span
                  id="cart-coupon-hint"
                  className="font-mono text-[0.6875rem] text-ink-muted"
                >
                  HOSGELDIN10 · KORA15 · KARGO0
                </span>
              </div>

              <div className="flex gap-2">
                <input
                  id="cart-coupon"
                  type="text"
                  value={couponInput}
                  onChange={(event) => {
                    setCouponInput(event.target.value);
                    if (inlineNotice) {
                      setInlineNotice(null);
                    }
                  }}
                  aria-describedby="cart-coupon-hint"
                  placeholder="Ör. HOSGELDIN10"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  className="min-w-0 flex-1 px-3 text-sm text-ink placeholder:text-ink-muted"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-[2px] border border-ink bg-canvas px-4 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-elevated"
                >
                  Kupon Uygula
                </button>
              </div>

              {couponCode ? (
                <div className="flex items-center justify-between gap-2 border border-hairline bg-elevated px-3 py-2 text-xs">
                  <span className="flex items-center gap-2 text-ink">
                    <span className="font-mono font-medium">{couponCode}</span>
                    <span
                      className={
                        pricing.coupon?.valid
                          ? "text-success"
                          : "text-warning"
                      }
                    >
                      {pricing.coupon?.valid ? "Uygulandı" : "Koşul bekleniyor"}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    aria-label={`${couponCode} kuponunu kaldır`}
                    className="min-h-8 px-1.5 font-medium text-ink-secondary underline underline-offset-2 transition-colors hover:text-ink"
                  >
                    Kaldır
                  </button>
                </div>
              ) : null}

              {activeNotice ? (
                <p
                  role={activeNotice.tone === "error" ? "alert" : "status"}
                  className={`text-xs font-medium ${
                    activeNotice.tone === "error"
                      ? "text-error"
                      : activeNotice.tone === "warning"
                        ? "text-warning"
                        : activeNotice.tone === "success"
                          ? "text-success"
                          : "text-ink-secondary"
                  }`}
                >
                  {activeNotice.text}
                </p>
              ) : null}
            </form>

            <dl className="mt-4 space-y-1.5 border-t border-hairline pt-3.5 text-sm">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-ink-secondary">Ara Toplam</dt>
                <dd className="font-mono text-ink tabular-nums">
                  {formatTRY(pricing.subtotal)}
                </dd>
              </div>

              {pricing.discountAmount > 0 ? (
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-ink-secondary">
                    İndirim{couponCode ? ` (${couponCode})` : ""}
                  </dt>
                  <dd className="font-mono font-medium text-success tabular-nums">
                    −{formatTRY(pricing.discountAmount)}
                  </dd>
                </div>
              ) : null}

              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-ink-secondary">Tahmini Standart Kargo</dt>
                <dd
                  className={`font-mono tabular-nums ${
                    pricing.shippingCost === 0
                      ? "font-medium text-success"
                      : "text-ink"
                  }`}
                >
                  {pricing.shippingCost === 0
                    ? "Ücretsiz"
                    : formatTRY(pricing.shippingCost)}
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-3 border-t border-hairline pt-2.5 text-base font-semibold">
                <dt className="font-display text-ink">Toplam</dt>
                <dd className="font-mono text-ink tabular-nums">
                  {formatTRY(pricing.total)}
                </dd>
              </div>
            </dl>

            <Link
              href="/odeme"
              onClick={closeOverlay}
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-[2px] bg-ink px-5 text-sm font-medium text-elevated transition-colors hover:bg-accent-earth"
            >
              Ödemeye Geç
            </Link>

            <p className="mt-2.5 text-center text-xs text-ink-muted">
              Demo sipariş akışıdır; gerçek ödeme alınmaz.
            </p>
          </div>
        </>
      )}
    </NativeDialog>
  );
}
