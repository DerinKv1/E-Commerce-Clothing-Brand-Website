import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
  COMPLETE_SPINNER_DONE_MS,
  COMPLETE_SPINNER_LOADING_MS,
  CompleteSpinnerButton,
} from "../complete-spinner-button";
import { Footer } from "@/components/layout/Footer";
import { ToastProvider } from "@/components/providers/ToastProvider";

beforeAll(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  vi.useRealTimers();
});

describe("CompleteSpinnerButton", () => {
  it("transitions idle -> loading -> done -> idle in uncontrolled mode", () => {
    vi.useFakeTimers();
    render(<CompleteSpinnerButton>Tamamla</CompleteSpinnerButton>);

    const button = screen.getByRole("button", { name: "Tamamla" });
    expect(button).toHaveAttribute("data-state", "idle");
    expect(button).toHaveAttribute("aria-busy", "false");

    fireEvent.click(button);
    expect(button).toHaveAttribute("data-state", "loading");
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).toHaveAttribute("aria-label", "Completing");

    act(() => {
      vi.advanceTimersByTime(COMPLETE_SPINNER_LOADING_MS);
    });
    expect(button).toHaveAttribute("data-state", "done");
    expect(button).toHaveAttribute("aria-busy", "false");
    expect(button).toHaveAttribute("aria-label", "Completed");

    act(() => {
      vi.advanceTimersByTime(COMPLETE_SPINNER_DONE_MS);
    });
    expect(button).toHaveAttribute("data-state", "idle");
  });

  it("does not spin on invalid Footer newsletter submit, and completes on valid email", () => {
    vi.useFakeTimers();
    render(
      <ToastProvider>
        <Footer />
      </ToastProvider>,
    );

    const input = screen.getByLabelText(/E-posta adresi/i);
    const button = screen.getByRole("button", { name: "Abone ol (Demo)" });

    fireEvent.change(input, { target: { value: "gecersiz" } });
    fireEvent.click(button);
    expect(button).toHaveAttribute("data-state", "idle");
    expect(input).toHaveAttribute("aria-invalid", "true");

    fireEvent.change(input, { target: { value: "test@kora.studio" } });
    fireEvent.click(button);
    expect(button).toHaveAttribute("data-state", "loading");
    expect(button).toHaveAttribute("aria-label", "Abone olunuyor");

    // Repeated submit while loading must be ignored.
    fireEvent.click(button);
    expect(button).toHaveAttribute("data-state", "loading");

    act(() => {
      vi.advanceTimersByTime(COMPLETE_SPINNER_LOADING_MS);
    });
    expect(button).toHaveAttribute("data-state", "done");
    expect(button).toHaveAttribute("aria-label", "Abone olundu");
    expect(screen.getByRole("status")).toHaveTextContent(
      /Demo bülten kaydınız alındı/i,
    );

    act(() => {
      vi.advanceTimersByTime(COMPLETE_SPINNER_DONE_MS);
    });
    expect(button).toHaveAttribute("data-state", "idle");
  });
});
