import { useState, useEffect, useRef } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import Marquee from "@/components/Marquee";
import MenuSection from "@/components/MenuSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import FloatingCartButton from "@/components/FloatingCartButton";
import SizePicker from "@/components/SizePicker";
import CartDrawer from "@/components/CartDrawer";
import AddedToCartFlash from "@/components/AddedToCartFlash";
import { CartItem, buildWhatsAppMessage } from "@/lib/cart-utils";

const WHATSAPP_NUMBER = "447000000000";

type MenuItem = {
  name: string;
  single: number;
  double: number | null;
  desc: string;
  tags: string[];
};

type SizePickerState = {
  item: MenuItem;
  anchorRect: DOMRect;
} | null;

export default function Home() {
  const [activeTab, setActiveTab] = useState("Smash Burgers");
  const [scrolled, setScrolled] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [sizePicker, setSizePicker] = useState<SizePickerState>(null);
  const [addedId, setAddedId] = useState<string | null>(null);
  const sizePickerRef = useRef<HTMLDivElement>(null);

  const totalQty = cart.reduce((s, c) => s + c.qty, 0);
  const totalPrice = cart.reduce((s, c) => s + c.price * c.qty, 0);

  useEffect(() => {
    document.documentElement.classList.add("dark");
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        sizePickerRef.current &&
        !sizePickerRef.current.contains(e.target as Node)
      ) {
        setSizePicker(null);
      }
    };
    if (sizePicker) document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [sizePicker]);

  function addToCart(item: MenuItem, size: "Single" | "Double") {
    const price =
      size === "Double" ? (item.double ?? item.single) : item.single;
    const id = `${item.name}::${size}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.id === id);
      if (existing)
        return prev.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c));
      return [...prev, { id, name: item.name, size, price, qty: 1 }];
    });
    setSizePicker(null);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 900);
  }

  function handleAddClick(
    item: MenuItem,
    e: React.MouseEvent<HTMLButtonElement>,
  ) {
    if (item.double === null) {
      addToCart(item, "Single");
    } else {
      const rect = e.currentTarget.getBoundingClientRect();
      setSizePicker({ item, anchorRect: rect });
    }
  }

  function changeQty(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0),
    );
  }

  function handleCheckout() {
    const msg = buildWhatsAppMessage(cart);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
      <Navigation
        scrolled={scrolled}
        totalQty={totalQty}
        onCartOpen={() => setCartOpen(true)}
      />

      <HeroSection />

      <Marquee />

      <MenuSection
        activeTab={activeTab}
        onTabChange={setActiveTab}
        cart={cart}
        onAddClick={handleAddClick}
      />

      <AboutSection />

      <Footer />

      <FloatingCartButton
        totalQty={totalQty}
        onCartOpen={() => setCartOpen(true)}
      />

      <SizePicker
        item={sizePicker?.item ?? null}
        anchorRect={sizePicker?.anchorRect ?? null}
        ref={sizePickerRef}
        onSingleClick={() => {
          if (sizePicker?.item) {
            addToCart(sizePicker.item, "Single");
          }
        }}
        onDoubleClick={() => {
          if (sizePicker?.item) {
            addToCart(sizePicker.item, "Double");
          }
        }}
      />

      <CartDrawer
        isOpen={cartOpen}
        cart={cart}
        totalQty={totalQty}
        totalPrice={totalPrice}
        onClose={() => setCartOpen(false)}
        onChangeQty={changeQty}
        onCheckout={handleCheckout}
        onClearCart={() => setCart([])}
      />

      <AddedToCartFlash addedId={addedId} />
    </div>
  );
}
