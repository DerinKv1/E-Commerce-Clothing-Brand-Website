const TRY_FORMATTER = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatTRY(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) || 0 : 0;
  return TRY_FORMATTER.format(safe);
}

/**
 * ASCII-safe coupon normalization.
 * Never use .toLocaleUpperCase("tr-TR") here because "hosgeldin10" turns into "HOSGELDİN10".
 */
export function normalizeCouponCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/İ/g, "I").replace(/Ş/g, "S");
}

/**
 * Turkish-aware search folding so queries match with or without diacritics.
 */
export function foldTurkish(raw: string): string {
  return raw
    .toLocaleLowerCase("tr-TR")
    .replace(/\u0307/g, "")
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .trim();
}
