import { AnimatePresence } from "framer-motion";
import MenuItem from "./MenuItem";
import MENU_DATA from "@/data/menu.json";
import { CartItem } from "@/lib/cart-utils";

type MenuSectionProps = {
  activeTab: string;
  onTabChange: (tab: string) => void;
  cart: CartItem[];
  onAddClick: (
    item: {
      name: string;
      single: number;
      double: number | null;
      desc: string;
      tags: string[];
    },
    e: React.MouseEvent<HTMLButtonElement>,
  ) => void;
};

export default function MenuSection({
  activeTab,
  onTabChange,
  cart,
  onAddClick,
}: MenuSectionProps) {
  const allCategories = Object.keys(MENU_DATA);

  return (
    <section id="menu" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <div className="flex items-center gap-4 text-secondary text-sm tracking-widest uppercase mb-4">
            <div className="w-8 h-px bg-secondary" />
            Our Menu
          </div>
          <h2 className="font-display text-5xl md:text-7xl tracking-wider">
            CRAFTED <span className="text-primary">CLASSICS</span>
          </h2>
        </div>
        <div className="bg-card border border-white/10 p-6 rounded-lg text-sm text-muted-foreground">
          <h4 className="text-white font-bold tracking-widest uppercase mb-2">
            Make it a Meal Deal
          </h4>
          <p className="mb-2">Add Fries + Drink:</p>
          <ul className="space-y-1">
            <li className="flex justify-between gap-8">
              <span>Small</span>
              <span className="text-secondary">£2.50</span>
            </li>
            <li className="flex justify-between gap-8">
              <span>Medium</span>
              <span className="text-secondary">£2.80</span>
            </li>
            <li className="flex justify-between gap-8">
              <span>Large</span>
              <span className="text-secondary">£2.99</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-12">
        {allCategories.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            data-testid={`tab-${tab.replace(/\s+/g, "-").toLowerCase()}`}
            className={`px-6 py-3 text-xs tracking-widest uppercase font-medium transition-all ${
              activeTab === tab
                ? "bg-secondary text-secondary-foreground border border-secondary"
                : "bg-transparent text-muted-foreground border border-white/10 hover:border-secondary hover:text-secondary"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Item grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
        <AnimatePresence>
          {MENU_DATA[activeTab as keyof typeof MENU_DATA].map((item, idx) => (
            <MenuItem
              key={`${activeTab}-${item.name}`}
              item={item}
              idx={idx}
              cart={cart}
              onAddClick={onAddClick}
            />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
