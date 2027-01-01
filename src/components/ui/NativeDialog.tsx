"use client";

import { useEffect, useRef } from "react";

export type NativeDialogVariant = "drawer-end" | "drawer-start" | "modal-center";

export interface NativeDialogProps {
  open: boolean;
  onClose: () => void;
  variant?: NativeDialogVariant;
  labelledBy?: string;
  ariaLabel?: string;
  className?: string;
  children: React.ReactNode;
}

const EXIT_FALLBACK_TIMEOUT_MS = 2000;

const VARIANT_CLASS: Record<NativeDialogVariant, string> = {
  "drawer-end": "kora-drawer-end",
  "drawer-start": "kora-drawer-start",
  "modal-center": "kora-modal-center",
};

let supportsDisplayTransitionCache: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransitionCache !== undefined) {
    return supportsDisplayTransitionCache;
  }
  if (
    typeof window === "undefined" ||
    typeof document === "undefined" ||
    !document.body ||
    typeof window.CSS?.supports !== "function" ||
    !window.CSS.supports("transition-behavior", "allow-discrete")
  ) {
    return false;
  }

  const probe = document.createElement("div");
  // Shorthand is intentional here so engines without allow-discrete drop it entirely.
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  const initialDisplay = getComputedStyle(probe).display;
  if (initialDisplay !== "block") {
    probe.remove();
    supportsDisplayTransitionCache = false;
    return false;
  }
  probe.style.display = "none";
  supportsDisplayTransitionCache = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransitionCache;
}

function supportsTopLayerExit(): boolean {
  if (typeof window === "undefined" || typeof window.CSS?.supports !== "function") {
    return false;
  }
  return window.CSS.supports("overlay", "auto") && canTransitionDisplay();
}

function closeTopLayer(dialog: HTMLDialogElement): void {
  if (!dialog.open) return;

  if (supportsTopLayerExit()) {
    dialog.removeAttribute("data-closing");
    dialog.close();
    return;
  }

  if (dialog.hasAttribute("data-closing")) {
    return;
  }

  dialog.setAttribute("data-closing", "");
  const animations =
    typeof dialog.getAnimations === "function"
      ? dialog.getAnimations({ subtree: true })
      : [];

  if (animations.length === 0) {
    dialog.removeAttribute("data-closing");
    dialog.close();
    return;
  }

  void Promise.race([
    Promise.allSettled(animations.map((animation) => animation.finished)),
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, EXIT_FALLBACK_TIMEOUT_MS);
    }),
  ]).then(() => {
    if (!dialog.hasAttribute("data-closing")) {
      return;
    }
    dialog.removeAttribute("data-closing");
    if (dialog.open) {
      dialog.close();
    }
  });
}

function isPointOutsideDialog(
  dialog: HTMLDialogElement,
  clientX: number,
  clientY: number
): boolean {
  const rect = dialog.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) {
    return false;
  }
  return (
    clientY < rect.top ||
    clientY > rect.top + rect.height ||
    clientX < rect.left ||
    clientX > rect.left + rect.width
  );
}

export function NativeDialog({
  open,
  onClose,
  variant = "modal-center",
  labelledBy,
  ariaLabel,
  className = "",
  children,
}: NativeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const openRef = useRef(open);
  const onCloseRef = useRef(onClose);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      dialog.removeAttribute("data-closing");
      // Close any other open modal immediately so deferred exit timeouts cannot steal focus later.
      for (const other of document.querySelectorAll<HTMLDialogElement>("dialog[open]")) {
        if (other !== dialog) {
          other.removeAttribute("data-closing");
          other.close();
        }
      }
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      closeTopLayer(dialog);
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeTopLayer(dialog);
      }
    };

    const handleClose = () => {
      dialog.returnValue = "";
      dialog.removeAttribute("data-closing");
      pressedOutsideRef.current = false;
      if (openRef.current) {
        onCloseRef.current();
      }
    };

    dialog.addEventListener("cancel", handleCancel);
    dialog.addEventListener("close", handleClose);

    const needsClosedByFallback =
      typeof HTMLDialogElement !== "undefined" &&
      !("closedBy" in HTMLDialogElement.prototype);

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutsideRef.current =
        event.target === dialog &&
        isPointOutsideDialog(dialog, event.clientX, event.clientY);
    };

    const handlePointerUp = (event: PointerEvent) => {
      const startedOutside = pressedOutsideRef.current;
      pressedOutsideRef.current = false;
      if (
        startedOutside &&
        event.target === dialog &&
        isPointOutsideDialog(dialog, event.clientX, event.clientY)
      ) {
        closeTopLayer(dialog);
      }
    };

    if (needsClosedByFallback) {
      dialog.addEventListener("pointerdown", handlePointerDown);
      dialog.addEventListener("pointerup", handlePointerUp);
    }

    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      dialog.removeEventListener("close", handleClose);
      if (needsClosedByFallback) {
        dialog.removeEventListener("pointerdown", handlePointerDown);
        dialog.removeEventListener("pointerup", handlePointerUp);
      }
    };
  }, []);

  const combinedClassName = [VARIANT_CLASS[variant], className]
    .filter(Boolean)
    .join(" ");

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      data-lenis-prevent=""
      aria-labelledby={labelledBy}
      aria-label={!labelledBy ? ariaLabel : undefined}
      className={combinedClassName}
    >
      {children}
    </dialog>
  );
}
