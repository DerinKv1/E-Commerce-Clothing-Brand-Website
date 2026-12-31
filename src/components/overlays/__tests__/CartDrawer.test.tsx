import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartDrawer } from "@/components/overlays/CartDrawer";
import {
  OverlayProvider,
  useOverlay,
} from "@/components/providers/OverlayProvider";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { ToastProvider } from "@/components/providers/ToastProvider";
import type { CartItem } from "@/lib/pricing";
import { STORAGE_KEYS } from "@/lib/storage";

vi.mock("next/image", () => ({
  default: function MockImage({
    src,
    alt,
    width,
    height,
    loading,
    className,
  }: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    loading?: "lazy" | "eager";
    className?: string;
  }) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        className={className}
      />
    );
  },
}));

function TestHarness({ onCloseObserve }: { onCloseObserve?: () => void }) {
  const { openCart, closeOverlay, activeOverlay } = useOverlay();

  return (
    <div>
      <button type="button" onClick={openCart}>
        Sepeti Aç
      </button>
      <button
        type="button"
        onClick={() => {
          closeOverlay();
          onCloseObserve?.();
        }}
      >
        Dışarıdan Kapat
      </button>
      <span data-testid="active-overlay">{activeOverlay ?? "none"}</span>
    </div>
  );
}

function seedCart(items: CartItem[], coupon?: string) {
  window.localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items));
  if (coupon) {
    window.localStorage.setItem(STORAGE_KEYS.COUPON, JSON.stringify(coupon));
  }
}

function renderCartDrawer(onCloseObserve?: () => void) {
  return render(
    <StoreProvider>
      <ToastProvider>
        <OverlayProvider>
          <TestHarness onCloseObserve={onCloseObserve} />
          <CartDrawer />
        </OverlayProvider>
      </ToastProvider>
    </StoreProvider>
  );
}

describe("CartDrawer", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("opens native dialog with Sepetim heading and without role=dialog or aria-modal", async () => {
    const user = userEvent.setup();
    renderCartDrawer();

    const dialog = document.querySelector("dialog");
    expect(dialog).not.toBeNull();
    expect(dialog).not.toHaveAttribute("open");

    await user.click(screen.getByRole("button", { name: "Sepeti Aç" }));

    expect(dialog).toHaveAttribute("open");
    expect(dialog).not.toHaveAttribute("role");
    expect(dialog).not.toHaveAttribute("aria-modal");
    expect(dialog).toHaveAttribute("aria-labelledby", "cart-drawer-title");
    expect(
      screen.getByRole("heading", { level: 2, name: "Sepetim" })
    ).toBeInTheDocument();
  });

  it("renders empty state and Magazayi Kesfet link when cart is empty", async () => {
    const user = userEvent.setup();
    renderCartDrawer();

    await user.click(screen.getByRole("button", { name: "Sepeti Aç" }));

    expect(screen.getByText("Sepetiniz şu anda boş.")).toBeInTheDocument();
    const exploreLink = screen.getByRole("link", { name: "Mağazayı Keşfet" });
    expect(exploreLink).toHaveAttribute("href", "/magaza");
    expect(
      screen.queryByRole("link", { name: "Ödemeye Geç" })
    ).not.toBeInTheDocument();
  });

  it("shows item details, shipping progress, increments/decrements, caps at max stock, and removes item", async () => {
    const user = userEvent.setup();
    // Kemik 280 Boxy Tişört: ₺1.190, XL stock = 2
    seedCart([{ slug: "kemik-280-boxy-tee", size: "XL", quantity: 1 }]);
    renderCartDrawer();

    await user.click(screen.getByRole("button", { name: "Sepeti Aç" }));

    expect(screen.getByText("Kemik 280 Boxy Tişört")).toBeInTheDocument();
    expect(screen.getByText(/Kemik · XL · 280 GSM/)).toBeInTheDocument();
    expect(
      screen.getByText("Ücretsiz standart kargoya ₺1.310 kaldı.")
    ).toBeInTheDocument();

    const progress = screen.getByLabelText("Ücretsiz standart kargo ilerlemesi");
    expect(progress).toHaveAttribute("max", "2500");
    expect(progress).toHaveAttribute("value", "1190");

    const incrementBtn = screen.getByRole("button", {
      name: "Kemik 280 Boxy Tişört (XL) adedini artır",
    });
    const decrementBtn = screen.getByRole("button", {
      name: "Kemik 280 Boxy Tişört (XL) adedini azalt",
    });

    // Increment from 1 to 2 (max stock for XL)
    expect(incrementBtn).not.toBeDisabled();
    await user.click(incrementBtn);

    expect(screen.getByLabelText("Adet: 2")).toHaveTextContent("2");
    expect(incrementBtn).toBeDisabled();
    expect(screen.getByText("Maks. stok (2 adet)")).toBeInTheDocument();
    expect(
      screen.getByText("Ücretsiz standart kargoya ₺120 kaldı.")
    ).toBeInTheDocument();

    // Decrement back to 1 re-enables increment
    await user.click(decrementBtn);
    expect(screen.getByLabelText("Adet: 1")).toHaveTextContent("1");
    expect(incrementBtn).not.toBeDisabled();

    // Remove item returns to empty state
    await user.click(
      screen.getByRole("button", {
        name: "Kemik 280 Boxy Tişört (XL) ürününü sepetten kaldır",
      })
    );
    expect(screen.getByText("Sepetiniz şu anda boş.")).toBeInTheDocument();
  });

  it("applies lowercase hosgeldin10 and updates shipping when discounted subtotal drops below 2500", async () => {
    const user = userEvent.setup();
    // Sıcak Taş 460 Oversize Hoodie: ₺2.690, L stock = 5
    seedCart([{ slug: "tas-460-oversize-hoodie", size: "L", quantity: 1 }]);
    renderCartDrawer();

    await user.click(screen.getByRole("button", { name: "Sepeti Aç" }));

    // Initially free standard shipping (₺2.690 >= ₺2.500)
    expect(
      screen.getByText("Ücretsiz standart kargo kazandınız.")
    ).toBeInTheDocument();
    expect(screen.getByText("Ücretsiz")).toBeInTheDocument();

    const couponInput = screen.getByLabelText("Kupon kodu");
    await user.type(couponInput, "hosgeldin10");
    await user.click(screen.getByRole("button", { name: "Kupon Uygula" }));

    // ₺2.690 - ₺269 (10%) = ₺2.421 < ₺2.500 -> standard shipping becomes ₺149, total ₺2.570
    expect(screen.getByRole("status")).toHaveTextContent(
      "HOSGELDIN10 kuponu uygulandı."
    );
    expect(
      screen.getByText("Ücretsiz standart kargoya ₺79 kaldı.")
    ).toBeInTheDocument();

    const summary = screen.getByText("Ara Toplam").closest("dl");
    expect(summary).not.toBeNull();
    expect(within(summary as HTMLElement).getByText("₺2.690")).toBeInTheDocument();
    expect(within(summary as HTMLElement).getByText("−₺269")).toBeInTheDocument();
    expect(within(summary as HTMLElement).getByText("₺149")).toBeInTheDocument();
    expect(within(summary as HTMLElement).getByText("₺2.570")).toBeInTheDocument();
  });

  it("rejects empty/invalid coupons and enforces and dynamically suspends KORA15 threshold", async () => {
    const user = userEvent.setup();
    seedCart([{ slug: "tas-460-oversize-hoodie", size: "L", quantity: 1 }]);
    renderCartDrawer();

    await user.click(screen.getByRole("button", { name: "Sepeti Aç" }));

    const couponInput = screen.getByLabelText("Kupon kodu");
    const applyBtn = screen.getByRole("button", { name: "Kupon Uygula" });

    // Empty submission
    await user.click(applyBtn);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Lütfen bir kupon kodu girin."
    );

    // Invalid code
    await user.type(couponInput, "YANLISKOD");
    await user.click(applyBtn);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Geçersiz kupon kodu. Lütfen kontrol edip tekrar deneyin."
    );

    // KORA15 below ₺3.000
    await user.clear(couponInput);
    await user.type(couponInput, "KORA15");
    await user.click(applyBtn);
    expect(screen.getByRole("status")).toHaveTextContent(
      "KORA15 kodu en az ₺3.000 sepet tutarında geçerlidir."
    );

    // Increase qty to 2 -> subtotal ₺5.380 (>= ₺3.000), KORA15 succeeds
    await user.click(
      screen.getByRole("button", {
        name: "Sıcak Taş 460 Oversize Hoodie (L) adedini artır",
      })
    );
    await user.click(applyBtn);
    expect(screen.getByRole("status")).toHaveTextContent(
      "KORA15 kuponu uygulandı."
    );

    const summary = screen.getByText("Ara Toplam").closest("dl") as HTMLElement;
    // 15% of 5380 = 807, total = 4573
    expect(within(summary).getByText("−₺807")).toBeInTheDocument();
    expect(within(summary).getByText("₺4.573")).toBeInTheDocument();

    // Decrement back to 1 -> subtotal ₺2.690 (< ₺3.000), KORA15 dynamically suspended
    await user.click(
      screen.getByRole("button", {
        name: "Sıcak Taş 460 Oversize Hoodie (L) adedini azalt",
      })
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "KORA15 kodu en az ₺3.000 sepet tutarında geçerlidir."
    );
    expect(within(summary).queryByText(/İndirim/)).not.toBeInTheDocument();
    expect(
      within(summary).getByText("Ara Toplam").nextElementSibling
    ).toHaveTextContent("₺2.690");
    expect(
      within(summary).getByText("Toplam").nextElementSibling
    ).toHaveTextContent("₺2.690");
  });

  it("removes applied coupon cleanly and resets totals", async () => {
    const user = userEvent.setup();
    seedCart(
      [{ slug: "tas-460-oversize-hoodie", size: "L", quantity: 1 }],
      "HOSGELDIN10"
    );
    renderCartDrawer();

    await user.click(screen.getByRole("button", { name: "Sepeti Aç" }));

    const summary = screen.getByText("Ara Toplam").closest("dl") as HTMLElement;
    expect(within(summary).getByText("−₺269")).toBeInTheDocument();
    expect(within(summary).getByText("₺2.570")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "HOSGELDIN10 kuponunu kaldır" })
    );

    expect(screen.getByRole("status")).toHaveTextContent("Kupon kaldırıldı.");
    expect(within(summary).queryByText(/İndirim/)).not.toBeInTheDocument();
    expect(
      within(summary).getByText("Tahmini Standart Kargo").nextElementSibling
    ).toHaveTextContent("Ücretsiz");
    expect(
      within(summary).getByText("Ara Toplam").nextElementSibling
    ).toHaveTextContent("₺2.690");
    expect(
      within(summary).getByText("Toplam").nextElementSibling
    ).toHaveTextContent("₺2.690");
  });

  it("closes cleanly via Kapat button and via checkout navigation link", async () => {
    const user = userEvent.setup();
    seedCart([{ slug: "kemik-280-boxy-tee", size: "M", quantity: 1 }]);
    renderCartDrawer();

    const dialog = document.querySelector("dialog") as HTMLDialogElement;

    await user.click(screen.getByRole("button", { name: "Sepeti Aç" }));
    expect(dialog).toHaveAttribute("open");
    expect(screen.getByTestId("active-overlay")).toHaveTextContent("cart");

    await user.click(screen.getByRole("button", { name: "Kapat" }));
    expect(dialog).not.toHaveAttribute("open");
    expect(screen.getByTestId("active-overlay")).toHaveTextContent("none");

    // Verify checkout CTA navigates to /odeme and closes drawer
    await user.click(screen.getByRole("button", { name: "Sepeti Aç" }));
    const checkoutLink = screen.getByRole("link", { name: "Ödemeye Geç" });
    expect(checkoutLink).toHaveAttribute("href", "/odeme");
    checkoutLink.addEventListener("click", (event) => event.preventDefault());
    await user.click(checkoutLink);
    expect(dialog).not.toHaveAttribute("open");
    expect(screen.getByTestId("active-overlay")).toHaveTextContent("none");
  });
});
