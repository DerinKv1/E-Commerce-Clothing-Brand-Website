import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { GlidePillTabs, type GlidePillTabItem } from "../glide-pill-tabs";

const ITEMS: readonly GlidePillTabItem[] = [
  { key: "magaza", label: "Mağaza", href: "/magaza" },
  { key: "tisort", label: "Baskılı", href: "/magaza?kategori=tisort" },
  { key: "hoodie", label: "Hoodie", href: "/magaza?kategori=hoodie" },
  { key: "lookbook", label: "Lookbook", href: "/lookbook" },
];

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

describe("GlidePillTabs", () => {
  it("renders semantic navigation links with aria-current on the active item", () => {
    render(<GlidePillTabs items={ITEMS} activeKey="hoodie" />);

    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();

    const activeLink = screen.getByRole("link", { name: "Hoodie" });
    const inactiveLink = screen.getByRole("link", { name: "Mağaza" });

    expect(activeLink).toHaveAttribute("aria-current", "page");
    expect(activeLink).toHaveAttribute("href", "/magaza?kategori=hoodie");
    expect(inactiveLink).not.toHaveAttribute("aria-current");
    expect(screen.getByTestId("glide-pill-indicator")).toHaveAttribute(
      "data-visible",
      "",
    );
  });

  it("hides active indicator when activeKey is null and fades in on hover/focus", () => {
    const { rerender } = render(
      <GlidePillTabs items={ITEMS} activeKey={null} />,
    );

    const indicator = screen.getByTestId("glide-pill-indicator");
    const glide = screen.getByTestId("glide-pill-hover");
    const lookbookLink = screen.getByRole("link", { name: "Lookbook" });

    expect(indicator).not.toHaveAttribute("data-visible");
    expect(glide).not.toHaveAttribute("data-visible");

    fireEvent.focusIn(lookbookLink);
    expect(glide).toHaveAttribute("data-visible", "");

    fireEvent.focusOut(lookbookLink, { relatedTarget: document.body });
    expect(glide).not.toHaveAttribute("data-visible");

    rerender(<GlidePillTabs items={ITEMS} activeKey="lookbook" />);
    expect(indicator).toHaveAttribute("data-visible", "");
    expect(lookbookLink).toHaveAttribute("aria-current", "page");
  });

  it("ignores touch pointerover so mobile taps do not leave a sticky hover pill", () => {
    render(<GlidePillTabs items={ITEMS} activeKey="magaza" />);

    const glide = screen.getByTestId("glide-pill-hover");
    const tisortLink = screen.getByRole("link", { name: "Baskılı" });

    const touchEvent = new Event("pointerover", { bubbles: true });
    Object.defineProperty(touchEvent, "pointerType", { value: "touch" });
    tisortLink.dispatchEvent(touchEvent);

    expect(glide).not.toHaveAttribute("data-visible");
  });
});
