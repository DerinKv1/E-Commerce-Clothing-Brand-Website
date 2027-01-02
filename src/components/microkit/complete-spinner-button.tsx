"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

export type CompleteState = "idle" | "loading" | "done";

export const COMPLETE_SPINNER_LOADING_MS = 1600;
export const COMPLETE_SPINNER_DONE_MS = 1800;

interface CompleteSpinnerButtonProps {
  children?: ReactNode;
  state?: CompleteState;
  type?: "button" | "submit" | "reset";
  loadingLabel?: string;
  doneLabel?: string;
  fullWidth?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export function CompleteSpinnerButton({
  children = "Complete",
  state: controlledState,
  type = "button",
  loadingLabel = "Completing",
  doneLabel = "Completed",
  fullWidth = false,
  className = "",
  onClick,
}: CompleteSpinnerButtonProps) {
  const [internalState, setInternalState] = useState<CompleteState>("idle");
  const isControlled = controlledState !== undefined;
  const state = isControlled ? controlledState : internalState;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const button = buttonRef.current;
    const label = labelRef.current;
    const wrapper = wrapperRef.current;
    if (!button || !label) return;

    // Width only transitions between concrete pixel lengths, so keep the idle width updated on resize/font load.
    const measure = () => {
      const width = fullWidth && wrapper ? wrapper.getBoundingClientRect().width : label.offsetWidth;
      if (width > 0) {
        button.style.setProperty("--complete-width", `${width}px`);
      }
    };

    measure();
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (fullWidth && wrapper) observer?.observe(wrapper);
    else observer?.observe(label);

    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) measure();
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [fullWidth, children]);

  useEffect(() => {
    if (isControlled || state === "idle") return;
    const timer = window.setTimeout(
      () => setInternalState(state === "loading" ? "done" : "idle"),
      state === "loading" ? COMPLETE_SPINNER_LOADING_MS : COMPLETE_SPINNER_DONE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [isControlled, state]);

  const busy = state === "loading";
  const done = state === "done";

  return (
    <div
      ref={wrapperRef}
      className={fullWidth ? "flex w-full justify-center" : "inline-flex justify-center"}
    >
      <button
        ref={buttonRef}
        type={type}
        data-state={state}
        aria-busy={busy}
        aria-disabled={busy || done || undefined}
        aria-label={busy ? loadingLabel : done ? doneLabel : undefined}
        onClick={(event) => {
          if (state !== "idle") {
            event.preventDefault();
            return;
          }
          onClick?.(event);
          if (!isControlled && !event.defaultPrevented && type === "button") {
            setInternalState("loading");
          }
        }}
        className={`group grid min-h-[52px] h-[52px] w-[var(--complete-width,100%)] max-w-full cursor-pointer appearance-none items-center justify-center overflow-hidden rounded-[2px] border-0 bg-ink p-0 font-sans text-sm leading-none font-medium text-elevated data-[state=idle]:hover:bg-accent-earth data-[state=idle]:active:[transform:scale(.98)] data-[state=loading]:w-[52px] data-[state=loading]:cursor-default data-[state=loading]:rounded-[26px] data-[state=done]:w-[52px] data-[state=done]:cursor-default data-[state=done]:rounded-[26px] data-[state=done]:bg-success data-[state=done]:text-elevated focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-safe:[transition:width_.55s_cubic-bezier(.65,0,.35,1),border-radius_.45s_cubic-bezier(.65,0,.35,1),background-color_.35s_ease,transform_.2s_cubic-bezier(.16,1,.3,1)] motion-reduce:transition-colors ${className}`}
      >
        <span
          ref={labelRef}
          className="[grid-area:1/1] justify-self-center whitespace-nowrap px-6 group-data-[state=loading]:opacity-0 group-data-[state=loading]:[filter:blur(2px)] group-data-[state=loading]:[transform:scale(.9)] group-data-[state=done]:opacity-0 group-data-[state=done]:[filter:blur(2px)] group-data-[state=done]:[transform:scale(.9)] motion-safe:[transition:opacity_.25s_ease_.2s,filter_.25s_ease_.2s,transform_.45s_cubic-bezier(.16,1,.3,1)_.15s] motion-safe:group-data-[state=loading]:[transition-duration:.18s] motion-safe:group-data-[state=loading]:[transition-delay:0s] motion-safe:group-data-[state=done]:[transition-duration:.18s] motion-safe:group-data-[state=done]:[transition-delay:0s] motion-reduce:transition-opacity"
        >
          {children}
        </span>

        <span
          aria-hidden="true"
          data-testid="complete-spinner-loader"
          className="[grid-area:1/1] block size-[20px] justify-self-center opacity-0 [transform:scale(.5)] group-data-[state=loading]:opacity-100 group-data-[state=loading]:[transform:scale(1)] motion-safe:[transition:opacity_.2s_ease,transform_.3s_cubic-bezier(.16,1,.3,1)] motion-safe:group-data-[state=loading]:[transition-delay:.3s] motion-reduce:transition-opacity"
        >
          <svg
            className="block size-full animate-spin [animation-duration:.9s] motion-reduce:animate-none"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
          >
            <circle cx="10" cy="10" r="8.8" strokeOpacity="0.25" />
            <circle
              cx="10"
              cy="10"
              r="8.8"
              strokeLinecap="round"
              strokeDasharray="15.48 55.29"
            />
          </svg>
        </span>

        <svg
          aria-hidden="true"
          data-testid="complete-spinner-check"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="[grid-area:1/1] block size-[22px] justify-self-center opacity-0 [stroke-dasharray:1] [stroke-dashoffset:1] group-data-[state=done]:opacity-100 group-data-[state=done]:[stroke-dashoffset:0] motion-safe:[transition:opacity_.2s_ease,stroke-dashoffset_.4s_cubic-bezier(.65,0,.35,1)] motion-safe:group-data-[state=done]:[transition-delay:.12s] motion-reduce:transition-opacity"
        >
          <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} />
        </svg>
      </button>
    </div>
  );
}
