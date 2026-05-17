import { formatPrice } from "./price-utils";
import MENU_DATA from "@/data/menu.json";

export type CartItem = {
  id: string;
  name: string;
  size: "Single" | "Double";
  price: number;
  qty: number;
};

export function buildWhatsAppMessage(cart: CartItem[]): string {
  const lines = cart.map(
    (c) =>
      `• ${c.name}${
        c.size === "Double"
          ? " (Double)"
          : c.size === "Single" &&
              MENU_DATA[
                Object.keys(MENU_DATA).find((cat) =>
                  MENU_DATA[cat as keyof typeof MENU_DATA].some(
                    (m) => m.name === c.name,
                  ),
                ) as keyof typeof MENU_DATA
              ].find((m) => m.name === c.name)?.double !== null
            ? " (Single)"
            : ""
      } x${c.qty} — ${formatPrice(c.price * c.qty)}`,
  );
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const msg = [
    "Hello Burger Hub! 👋 I'd like to place an order:",
    "",
    ...lines,
    "",
    `Total: ${formatPrice(total)}`,
    "",
    "Please confirm my order. Thank you!",
  ].join("\n");
  return encodeURIComponent(msg);
}
