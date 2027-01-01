import type { Metadata } from "next";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Ödeme (Demo)",
  description:
    "KORA 3 adımlı demo ödeme akışı. Gerçek ödeme işlemi yapılmaz ve kart verisi sunucuya gönderilmez.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
