import { motion, AnimatePresence } from "framer-motion";
import { formatPrice } from "@/lib/price-utils";
import { CartItem } from "@/lib/cart-utils";
import MENU_DATA from "@/data/menu.json";

type CartDrawerProps = {
  isOpen: boolean;
  cart: CartItem[];
  totalQty: number;
  totalPrice: number;
  onClose: () => void;
  onChangeQty: (id: string, delta: number) => void;
  onCheckout: () => void;
  onClearCart: () => void;
};

export default function CartDrawer({
  isOpen,
  cart,
  totalQty,
  totalPrice,
  onClose,
  onChangeQty,
  onCheckout,
  onClearCart,
}: CartDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm"
            data-testid="overlay-cart"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-card border-l border-white/10 z-50 flex flex-col"
            data-testid="drawer-cart"
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <div>
                <h2 className="font-display text-3xl tracking-wider">
                  YOUR ORDER
                </h2>
                <p className="text-muted-foreground text-xs tracking-widest uppercase mt-1">
                  {totalQty} item{totalQty !== 1 ? "s" : ""}
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-white/30 transition-colors text-muted-foreground hover:text-white"
                data-testid="button-close-cart"
              >
                ✕
              </button>
            </div>

            {/* Cart items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                  <svg
                    className="w-16 h-16 mb-4 opacity-20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9M9 21a1 1 0 100-2 1 1 0 000 2zm10 0a1 1 0 100-2 1 1 0 000 2z"
                    />
                  </svg>
                  <p className="font-display text-2xl tracking-wider mb-2">
                    EMPTY
                  </p>
                  <p className="text-sm">
                    Add items from the menu to get started.
                  </p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cart.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center gap-4 bg-background/40 border border-white/5 p-4"
                      data-testid={`cart-item-${item.id}`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm leading-tight">
                          {item.name}
                        </p>
                        {(item.size === "Double" ||
                          (item.size === "Single" &&
                            MENU_DATA[
                              Object.keys(MENU_DATA).find((cat) =>
                                MENU_DATA[cat as keyof typeof MENU_DATA].some(
                                  (m) => m.name === item.name,
                                ),
                              ) as keyof typeof MENU_DATA
                            ].find((m) => m.name === item.name)?.double !==
                              null)) && (
                          <p className="text-[11px] text-muted-foreground tracking-widest uppercase mt-0.5">
                            {item.size}
                          </p>
                        )}
                        <p className="text-secondary text-sm font-bold mt-1">
                          {formatPrice(item.price * item.qty)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => onChangeQty(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center border border-white/10 hover:border-primary hover:text-primary transition-colors text-lg leading-none"
                          data-testid={`button-decrease-${item.id}`}
                        >
                          −
                        </button>
                        <span
                          className="w-6 text-center font-bold text-sm"
                          data-testid={`qty-${item.id}`}
                        >
                          {item.qty}
                        </span>
                        <button
                          onClick={() => onChangeQty(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center border border-white/10 hover:border-secondary hover:text-secondary transition-colors text-lg leading-none"
                          data-testid={`button-increase-${item.id}`}
                        >
                          +
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Drawer footer */}
            {cart.length > 0 && (
              <div className="px-6 py-6 border-t border-white/10 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm tracking-widest uppercase">
                    Total
                  </span>
                  <span className="font-display text-3xl text-secondary">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <button
                  onClick={onCheckout}
                  className="w-full bg-[#25D366] text-white py-4 font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-3 hover:brightness-110 transition-all"
                  data-testid="button-checkout-whatsapp"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Order via WhatsApp
                </button>
                <button
                  onClick={onClearCart}
                  className="w-full py-2 text-xs text-muted-foreground hover:text-white tracking-widest uppercase transition-colors"
                  data-testid="button-clear-cart"
                >
                  Clear Order
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
