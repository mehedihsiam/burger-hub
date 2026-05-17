import { motion } from "framer-motion";
import { displayPrice } from "@/lib/price-utils";
import MENU_DATA from "@/data/menu.json";
import { CartItem } from "@/lib/cart-utils";

type MenuItemProps = {
  item: {
    name: string;
    single: number;
    double: number | null;
    desc: string;
    tags: string[];
  };
  idx: number;
  cart: CartItem[];
  onAddClick: (
    item: MenuItemProps["item"],
    e: React.MouseEvent<HTMLButtonElement>,
  ) => void;
};

export default function MenuItem({
  item,
  idx,
  cart,
  onAddClick,
}: MenuItemProps) {
  const cartSingle = cart.find((c) => c.id === `${item.name}::Single`);
  const cartDouble = cart.find((c) => c.id === `${item.name}::Double`);
  const inCart = (cartSingle?.qty ?? 0) + (cartDouble?.qty ?? 0) > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, delay: idx * 0.04 }}
      className={`bg-card border p-8 flex flex-col group relative overflow-hidden transition-colors ${inCart ? "border-secondary/40" : "border-white/5"}`}
      data-testid={`card-menu-item-${idx}`}
    >
      <div
        className={`absolute bottom-0 left-0 right-0 h-1 bg-primary origin-left transition-transform duration-300 ${inCart ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
      />

      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-2 flex-wrap">
          {item.tags.includes("NEW") && (
            <span className="bg-primary/20 text-primary border border-primary/30 px-2 py-1 text-[10px] tracking-widest uppercase">
              NEW
            </span>
          )}
          {item.tags.includes("HOT") && (
            <span className="bg-orange-500/20 text-orange-500 border border-orange-500/30 px-2 py-1 text-[10px] tracking-widest uppercase">
              HOT
            </span>
          )}
        </div>
        <span className="font-display text-xl text-secondary shrink-0 ml-2">
          {displayPrice(item)}
        </span>
      </div>

      <h3 className="font-display text-3xl tracking-wide mb-2 group-hover:text-primary transition-colors">
        {item.name}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-6">
        {item.desc}
      </p>

      {item.double !== null && (
        <p className="text-[10px] text-muted-foreground/60 tracking-widest uppercase mb-3">
          Single / Double
        </p>
      )}

      <button
        onClick={(e) => onAddClick(item, e)}
        data-testid={`button-add-${item.name.replace(/\s+/g, "-").toLowerCase()}`}
        className="mt-auto w-full py-3 text-xs font-bold tracking-widest uppercase border border-secondary text-secondary hover:bg-secondary hover:text-black transition-all flex items-center justify-center gap-2"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4v16m8-8H4"
          />
        </svg>
        Add to Order
      </button>

      {/* In-cart indicator */}
      {inCart && (
        <div className="mt-2 text-center text-[11px] text-secondary tracking-widest">
          {[cartSingle, cartDouble].filter(Boolean).map((c) => (
            <span key={c!.id} className="mr-3">
              {c!.size === "Double"
                ? "Double"
                : item.double !== null
                  ? "Single"
                  : ""}{" "}
              ×{c!.qty}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
