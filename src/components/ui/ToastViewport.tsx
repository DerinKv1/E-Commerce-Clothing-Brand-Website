"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useOverlay } from "@/components/providers/OverlayProvider";
import { useToast, type ToastTone } from "@/components/providers/ToastProvider";

const TONE_BORDER_CLASS: Record<ToastTone, string> = {
  info: "border-l-ink",
  success: "border-l-success",
  warning: "border-l-warning",
  error: "border-l-error",
};

const TONE_LABEL: Record<ToastTone, string> = {
  info: "Bilgi",
  success: "Tamamlandı",
  warning: "Uyarı",
  error: "Hata",
};

export function ToastViewport() {
  const { toast, announcement, dismissToast, setPaused } = useToast();
  const { isAnyOverlayOpen } = useOverlay();
  const priorFocusRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isAnyOverlayOpen) {
      setPaused(false);
    }
  }, [isAnyOverlayOpen, setPaused]);

  const showVisualToast = Boolean(toast) && !isAnyOverlayOpen;

  const handleClose = () => {
    const returnTarget = priorFocusRef.current;
    priorFocusRef.current = null;
    dismissToast();
    if (returnTarget && returnTarget.isConnected) {
      returnTarget.focus();
    }
  };

  return (
    <div
      role="region"
      aria-label="Bildirimler"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-40 flex flex-col items-end sm:inset-x-auto sm:right-6 sm:bottom-6"
    >
      <div aria-live="polite" aria-atomic="true" className="visually-hidden">
        {announcement}
      </div>

      {showVisualToast && toast ? (
        <div
          ref={cardRef}
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => {
            if (
              cardRef.current &&
              document.activeElement &&
              cardRef.current.contains(document.activeElement)
            ) {
              return;
            }
            setPaused(false);
          }}
          onFocus={(event) => {
            if (
              event.relatedTarget instanceof HTMLElement &&
              !event.currentTarget.contains(event.relatedTarget)
            ) {
              priorFocusRef.current = event.relatedTarget;
            }
            setPaused(true);
          }}
          onBlur={(event) => {
            if (
              event.relatedTarget instanceof Node &&
              event.currentTarget.contains(event.relatedTarget)
            ) {
              return;
            }
            priorFocusRef.current = null;
            setPaused(false);
          }}
          className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-[2px] border border-hairline border-l-2 bg-elevated px-4 py-3 text-ink ${TONE_BORDER_CLASS[toast.tone]}`}
        >
          <div className="min-w-0 flex-1 py-0.5">
            <p className="font-mono text-xs tracking-[0.06em] text-ink-muted uppercase">
              {TONE_LABEL[toast.tone]}
            </p>
            <p className="mt-0.5 text-sm leading-snug text-ink">
              {toast.message}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Bildirimi kapat"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[2px] text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
