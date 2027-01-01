"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type ToastTone = "info" | "success" | "warning" | "error";

export interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
}

export interface ToastContextValue {
  toast: ToastItem | null;
  announcement: string;
  paused: boolean;
  showToast: (message: string, tone?: ToastTone) => void;
  dismissToast: () => void;
  setPaused: (paused: boolean) => void;
}

const AUTO_DISMISS_MS = 4500;
const ANNOUNCE_RESET_MS = 20;

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastItem | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [paused, setPausedState] = useState(false);

  const nextIdRef = useRef(0);
  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearDismissTimer = useCallback(() => {
    if (dismissTimerRef.current !== null) {
      clearTimeout(dismissTimerRef.current);
      dismissTimerRef.current = null;
    }
  }, []);

  const clearAnnounceTimer = useCallback(() => {
    if (announceTimerRef.current !== null) {
      clearTimeout(announceTimerRef.current);
      announceTimerRef.current = null;
    }
  }, []);

  const dismissToast = useCallback(() => {
    clearDismissTimer();
    setPausedState(false);
    setToast(null);
  }, [clearDismissTimer]);

  const setPaused = useCallback((nextPaused: boolean) => {
    setPausedState(nextPaused);
  }, []);

  const showToast = useCallback(
    (message: string, tone: ToastTone = "info") => {
      const trimmed = message.trim();
      if (!trimmed) return;

      nextIdRef.current += 1;
      clearDismissTimer();
      clearAnnounceTimer();
      setPausedState(false);
      setToast({ id: nextIdRef.current, message: trimmed, tone });

      // Clear and re-inject so screen readers announce repeated identical actions.
      setAnnouncement("");
      announceTimerRef.current = setTimeout(() => {
        setAnnouncement(trimmed);
        announceTimerRef.current = null;
      }, ANNOUNCE_RESET_MS);
    },
    [clearAnnounceTimer, clearDismissTimer]
  );

  useEffect(() => {
    if (!toast || paused) {
      clearDismissTimer();
      return;
    }

    dismissTimerRef.current = setTimeout(() => {
      setToast(null);
      setPausedState(false);
      dismissTimerRef.current = null;
    }, AUTO_DISMISS_MS);

    return clearDismissTimer;
  }, [clearDismissTimer, paused, toast]);

  useEffect(() => {
    return () => {
      clearDismissTimer();
      clearAnnounceTimer();
    };
  }, [clearAnnounceTimer, clearDismissTimer]);

  const value = useMemo<ToastContextValue>(
    () => ({
      toast,
      announcement,
      paused,
      showToast,
      dismissToast,
      setPaused,
    }),
    [announcement, dismissToast, paused, setPaused, showToast, toast]
  );

  return (
    <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}
