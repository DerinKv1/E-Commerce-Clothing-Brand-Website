import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LandingNewsletterForm } from "../LandingNewsletterForm";

describe("LandingNewsletterForm", () => {
  it("shows validation error for invalid email after submit", () => {
    render(<LandingNewsletterForm />);

    const input = screen.getByLabelText(/Yeni kapsül ve üretim notları/i);
    fireEvent.change(input, { target: { value: "gecersiz-eposta" } });
    fireEvent.click(screen.getByRole("button", { name: /Katıl/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      /Lütfen geçerli bir e-posta adresi girin/i
    );
  });

  it("renders honest demo confirmation for valid email", () => {
    render(<LandingNewsletterForm />);

    const input = screen.getByLabelText(/Yeni kapsül ve üretim notları/i);
    fireEvent.change(input, { target: { value: "test@kora.studio" } });
    fireEvent.click(screen.getByRole("button", { name: /Katıl/i }));

    expect(screen.getByRole("status")).toHaveTextContent(
      /Demo modu aktif olduğu için/i
    );
    expect(screen.getByRole("status")).toHaveTextContent("test@kora.studio");
  });
});
