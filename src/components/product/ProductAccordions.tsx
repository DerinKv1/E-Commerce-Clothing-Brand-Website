import type { ReactNode } from "react";
import type { Product } from "@/lib/catalog";

export interface ProductAccordionsProps {
  product: Product;
  sizeGuideAction?: ReactNode;
}

export function ProductAccordions({
  product,
  sizeGuideAction,
}: ProductAccordionsProps) {
  return (
    <section aria-label="Ürün bilgileri" className="kora-accordion mt-8">
      <details>
        <summary>
          <span>Kumaş &amp; Gramaj</span>
        </summary>
        <div className="space-y-2 pb-5 text-sm leading-relaxed text-ink-secondary">
          <p className="font-mono text-xs text-ink">
            {product.fabricLabel} · {product.gsmLabel}
          </p>
          <p>{product.composition}</p>
          {product.detailCaption ? (
            <p className="text-xs text-ink-muted">{product.detailCaption}</p>
          ) : null}
        </div>
      </details>

      <details>
        <summary>
          <span>Beden &amp; Kalıp</span>
        </summary>
        <div className="space-y-2 pb-5 text-sm leading-relaxed text-ink-secondary">
          <p className="font-medium text-ink">Kalıp: {product.fit}</p>
          <p>{product.fitNotes}</p>
          {sizeGuideAction ? <div>{sizeGuideAction}</div> : null}
        </div>
      </details>

      <details>
        <summary>
          <span>Bakım Talimatları</span>
        </summary>
        <div className="pb-5 text-sm leading-relaxed text-ink-secondary">
          <ul className="list-disc space-y-1.5 pl-5">
            {product.careInstructions.map((instruction) => (
              <li key={instruction}>{instruction}</li>
            ))}
          </ul>
        </div>
      </details>

      <details>
        <summary>
          <span>Kargo &amp; İade</span>
        </summary>
        <div className="space-y-2 pb-5 text-sm leading-relaxed text-ink-secondary">
          <p>{product.shippingNote}</p>
          <ul className="space-y-1 text-xs text-ink-muted">
            <li>Standart Kargo: ₺149 (₺2.500 üzeri veya KARGO0 ile ücretsiz)</li>
            <li>Ekspres Kargo: ₺249</li>
            <li>Tüm işlemler demo amaçlıdır; gerçek gönderim veya iade alınmaz.</li>
          </ul>
        </div>
      </details>
    </section>
  );
}
