import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { FabricLabSection } from "../FabricLabSection";

beforeAll(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  );
});

describe("FabricLabSection", () => {
  it("defaults to 460-520 GSM French Terry and switches tabs with keyboard", () => {
    render(<FabricLabSection />);

    const terryTab = screen.getByRole("tab", { name: /460–520 GSM/i });
    const wovenTab = screen.getByRole("tab", { name: /340–420 GSM/i });
    const jerseyTab = screen.getByRole("tab", { name: /280–300 GSM/i });

    expect(terryTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("heading", { name: /Üç İplik Şardonsuz French Terry/i })
    ).toBeInTheDocument();

    fireEvent.keyDown(terryTab, { key: "ArrowRight" });
    expect(wovenTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("heading", { name: /Ağır Dokuma Twill & Gabardin/i })
    ).toBeInTheDocument();

    fireEvent.click(jerseyTab);
    expect(jerseyTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("heading", { name: /Penye Süprem/i })
    ).toBeInTheDocument();
  });

  it("toggles the FocusLens inspection mode button label", () => {
    render(<FabricLabSection />);

    const openBtn = screen.getByRole("button", { name: /Merceği Aç/i });
    expect(openBtn).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(openBtn);
    const closeBtn = screen.getByRole("button", { name: /Merceği Kapat/i });
    expect(closeBtn).toHaveAttribute("aria-pressed", "true");
  });
});
