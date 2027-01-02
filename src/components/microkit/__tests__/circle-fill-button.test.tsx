import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CircleFillButton } from "../circle-fill-button";

describe("CircleFillButton", () => {
  it("renders a Next.js link with expanding fill layer when href is provided", () => {
    render(<CircleFillButton href="/magaza">Tüm Koleksiyon</CircleFillButton>);

    const link = screen.getByRole("link", { name: "Tüm Koleksiyon" });
    expect(link).toHaveAttribute("href", "/magaza");
    expect(link.className).toContain("border-accent-earth");
    expect(link.className).toContain("hover:scale-[1.03]");

    const fill = screen.getByTestId("circle-fill-bg");
    expect(fill).toHaveAttribute("aria-hidden", "true");
    expect(fill.className).toContain("bg-accent-earth");
  });

  it("renders a button and handles clicks with ink variant", () => {
    const onClick = vi.fn();
    render(
      <CircleFillButton variant="ink" onClick={onClick}>
        Keşfet
      </CircleFillButton>,
    );

    const button = screen.getByRole("button", { name: "Keşfet" });
    expect(button.className).toContain("border-ink");
    expect(screen.getByTestId("circle-fill-bg").className).toContain("bg-ink");

    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
