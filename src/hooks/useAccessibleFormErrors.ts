"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type ValidatableControl =
  | HTMLInputElement
  | HTMLSelectElement
  | HTMLTextAreaElement;

const CONTROL_SELECTOR = "input, select, textarea";
const ANNOUNCE_DELAY_MS = 500;

interface DirtyState {
  hasInteracted: boolean;
  hasBlurred: boolean;
}

function isValidatableControl(target: EventTarget | null): target is ValidatableControl {
  return (
    target instanceof HTMLElement &&
    (target instanceof HTMLInputElement ||
      target instanceof HTMLSelectElement ||
      target instanceof HTMLTextAreaElement)
  );
}

function supportsUserInvalidSelector(): boolean {
  try {
    return (
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("selector(:user-invalid)")
    );
  } catch {
    return false;
  }
}

function linkError(el: ValidatableControl, shown: boolean): void {
  const errorId = el.dataset.error;
  if (!errorId) return;

  const ids = (el.getAttribute("aria-describedby") || "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);

  if (shown) {
    ids.push(errorId);
  }

  if (ids.length > 0) {
    el.setAttribute("aria-describedby", ids.join(" "));
  } else {
    el.removeAttribute("aria-describedby");
  }
}

function spokenText(node: HTMLElement): string {
  const copy = node.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
    const label = n.getAttribute("aria-label") || "";
    n.replaceWith(`${label}: `);
  });
  return (copy.textContent || "").replace(/\s+/g, " ").trim();
}

function buildAnnouncement(el: ValidatableControl): string | null {
  const errorId = el.dataset.error;
  if (!errorId || typeof document === "undefined") return null;

  const errorNode = document.getElementById(errorId);
  if (!errorNode) return null;

  const errorText = spokenText(errorNode);
  if (!errorText) return null;

  const labelNode = el.labels?.[0];
  const labelPrefix = labelNode ? `${spokenText(labelNode)}: ` : "";
  return `${labelPrefix}${errorText}`;
}

export interface UseAccessibleFormErrorsResult {
  formRef: (node: HTMLFormElement | null) => void;
  liveAnnouncement: string;
  syncAll: (form?: HTMLFormElement | null) => void;
  validateForm: (form?: HTMLFormElement | null) => boolean;
  resetErrors: (form?: HTMLFormElement | null) => void;
}

export function useAccessibleFormErrors(): UseAccessibleFormErrorsResult {
  const [formNode, setFormNode] = useState<HTMLFormElement | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const nodeRef = useRef<HTMLFormElement | null>(null);
  const flaggedRef = useRef(new WeakSet<ValidatableControl>());
  const announcedRef = useRef(new WeakSet<ValidatableControl>());
  const dirtyRef = useRef(new WeakMap<ValidatableControl, DirtyState>());
  const announcedFieldRef = useRef<ValidatableControl | null>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const formRef = useCallback((node: HTMLFormElement | null) => {
    nodeRef.current = node;
    setFormNode(node);
  }, []);

  const clearAnnouncementTimer = useCallback(() => {
    if (announceTimerRef.current !== null) {
      clearTimeout(announceTimerRef.current);
      announceTimerRef.current = null;
    }
  }, []);

  const scheduleAnnouncement = useCallback(
    (el: ValidatableControl) => {
      const message = buildAnnouncement(el);
      if (!message) return;

      clearAnnouncementTimer();
      setLiveAnnouncement("");
      announcedFieldRef.current = el;

      // Delay slightly so screen readers finish announcing the newly focused field.
      announceTimerRef.current = setTimeout(() => {
        setLiveAnnouncement(message);
        announceTimerRef.current = null;
      }, ANNOUNCE_DELAY_MS);
    },
    [clearAnnouncementTimer]
  );

  const isControlUserInvalid = useCallback(
    (el: ValidatableControl, useNativeSelector: boolean): boolean => {
      if (useNativeSelector) {
        try {
          if (el.matches(":user-invalid")) {
            return true;
          }
        } catch {
          // Safe fallback when CSS selector engine (e.g. jsdom) rejects :user-invalid.
        }
      }

      return el.classList.contains("user-invalid-fallback");
    },
    []
  );

  const syncControl = useCallback(
    (el: ValidatableControl, announce = false, forceInvalid?: boolean) => {
      const useNative = supportsUserInvalidSelector();
      const invalid =
        forceInvalid !== undefined
          ? forceInvalid
          : isControlUserInvalid(el, useNative);

      if (invalid) {
        if (announce && !announcedRef.current.has(el)) {
          scheduleAnnouncement(el);
          announcedRef.current.add(el);
        }
        if (!useNative) {
          el.classList.add("user-invalid-fallback");
          el.classList.remove("user-valid-fallback");
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flaggedRef.current.add(el);
      } else if (
        flaggedRef.current.has(el) ||
        el.getAttribute("aria-invalid") !== "true"
      ) {
        el.classList.remove("user-invalid-fallback");
        if (!useNative && dirtyRef.current.get(el)?.hasInteracted && el.validity.valid) {
          el.classList.add("user-valid-fallback");
        }
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flaggedRef.current.delete(el);
        announcedRef.current.delete(el);

        if (announcedFieldRef.current === el) {
          clearAnnouncementTimer();
          announcedFieldRef.current = null;
          setLiveAnnouncement("");
        }
      }
    },
    [clearAnnouncementTimer, isControlUserInvalid, scheduleAnnouncement]
  );

  const syncAll = useCallback(
    (form?: HTMLFormElement | null) => {
      const target = form ?? nodeRef.current;
      if (!target) return;

      target
        .querySelectorAll<ValidatableControl>(CONTROL_SELECTOR)
        .forEach((el) => {
          syncControl(el, false);
        });
    },
    [syncControl]
  );

  const validateForm = useCallback(
    (form?: HTMLFormElement | null): boolean => {
      const target = form ?? nodeRef.current;
      if (!target) return true;

      const controls = Array.from(
        target.querySelectorAll<ValidatableControl>(CONTROL_SELECTOR)
      ).filter((el) => !el.disabled && el.type !== "hidden");

      let firstInvalid: ValidatableControl | null = null;

      for (const control of controls) {
        const isValid = control.checkValidity();
        if (!isValid) {
          dirtyRef.current.set(control, {
            hasInteracted: true,
            hasBlurred: true,
          });
          // Only the first invalid control is focused immediately; others still announce on blur if edited.
          syncControl(control, false, true);
          if (!firstInvalid) {
            firstInvalid = control;
          }
        } else {
          syncControl(control, false, false);
        }
      }

      if (firstInvalid) {
        announcedRef.current.add(firstInvalid);
        firstInvalid.focus();
        return false;
      }

      return true;
    },
    [syncControl]
  );

  const resetErrors = useCallback(
    (form?: HTMLFormElement | null) => {
      clearAnnouncementTimer();
      announcedFieldRef.current = null;
      setLiveAnnouncement("");

      const target = form ?? nodeRef.current;
      if (!target) return;

      target
        .querySelectorAll<ValidatableControl>(CONTROL_SELECTOR)
        .forEach((el) => {
          dirtyRef.current.delete(el);
          flaggedRef.current.delete(el);
          announcedRef.current.delete(el);
          el.classList.remove("user-invalid-fallback", "user-valid-fallback");
          el.setAttribute("aria-invalid", "false");
          linkError(el, false);
        });
    },
    [clearAnnouncementTimer]
  );

  useEffect(() => {
    const target = formNode;
    if (!target) return;

    const useNative = supportsUserInvalidSelector();

    // Start every field at aria-invalid="false" to avoid premature announcements in Firefox/Safari.
    target
      .querySelectorAll<ValidatableControl>(CONTROL_SELECTOR)
      .forEach((el) => {
        if (!el.hasAttribute("aria-invalid")) {
          el.setAttribute("aria-invalid", "false");
        }
        syncControl(el, false);
      });

    const handleBlur = (event: Event) => {
      if (!isValidatableControl(event.target)) return;
      const el = event.target;
      if (useNative) {
        syncControl(el, true);
        return;
      }

      const state = dirtyRef.current.get(el) ?? {
        hasInteracted: false,
        hasBlurred: false,
      };
      state.hasBlurred = true;
      dirtyRef.current.set(el, state);
      if (state.hasInteracted) {
        syncControl(el, true, !el.validity.valid);
      }
    };

    const handleInput = (event: Event) => {
      if (!isValidatableControl(event.target)) return;
      const el = event.target;
      if (useNative) {
        if (el.hasAttribute("aria-invalid")) {
          syncControl(el, false);
        }
        return;
      }

      const state = dirtyRef.current.get(el) ?? {
        hasInteracted: false,
        hasBlurred: false,
      };
      state.hasInteracted = true;
      dirtyRef.current.set(el, state);
      if (state.hasBlurred) {
        syncControl(el, false, !el.validity.valid);
      }
    };

    const handleChange = (event: Event) => {
      if (!isValidatableControl(event.target)) return;
      const el = event.target;
      if (useNative) {
        syncControl(el, true);
        return;
      }

      const state = dirtyRef.current.get(el) ?? {
        hasInteracted: false,
        hasBlurred: false,
      };
      state.hasInteracted = true;
      dirtyRef.current.set(el, state);
      if (state.hasBlurred) {
        syncControl(el, true, !el.validity.valid);
      }
    };

    const handleInvalid = (event: Event) => {
      if (!isValidatableControl(event.target)) return;
      const el = event.target;
      dirtyRef.current.set(el, { hasInteracted: true, hasBlurred: true });
      announcedRef.current.add(el);
      syncControl(el, false, true);
    };

    const handleReset = () => {
      if (resetTimerRef.current !== null) {
        clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = setTimeout(() => {
        resetErrors(target);
        resetTimerRef.current = null;
      }, 0);
    };

    target.addEventListener("blur", handleBlur, true);
    target.addEventListener("input", handleInput, true);
    target.addEventListener("change", handleChange, true);
    target.addEventListener("invalid", handleInvalid, true);
    target.addEventListener("reset", handleReset, true);

    return () => {
      target.removeEventListener("blur", handleBlur, true);
      target.removeEventListener("input", handleInput, true);
      target.removeEventListener("change", handleChange, true);
      target.removeEventListener("invalid", handleInvalid, true);
      target.removeEventListener("reset", handleReset, true);
      clearAnnouncementTimer();
      if (resetTimerRef.current !== null) {
        clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
    };
  }, [clearAnnouncementTimer, formNode, resetErrors, syncControl]);

  return {
    formRef,
    liveAnnouncement,
    syncAll,
    validateForm,
    resetErrors,
  };
}
