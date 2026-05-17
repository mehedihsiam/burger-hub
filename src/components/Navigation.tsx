type NavigationProps = {
  scrolled: boolean;
  totalQty: number;
  onCartOpen: () => void;
};

export default function Navigation({
  scrolled,
  totalQty,
  onCartOpen,
}: NavigationProps) {
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur-md py-4 border-b border-white/5" : "py-6"}`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div
          className="font-display text-3xl tracking-widest"
          data-testid="text-logo"
        >
          BURGER <span className="text-secondary">HUB</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#menu"
            className="text-sm font-medium tracking-widest uppercase text-muted-foreground hover:text-secondary transition-colors"
            data-testid="link-menu"
          >
            Menu
          </a>
          <a
            href="#about"
            className="text-sm font-medium tracking-widest uppercase text-muted-foreground hover:text-secondary transition-colors"
            data-testid="link-about"
          >
            About
          </a>
          <button
            onClick={() => {
              document
                .getElementById("menu")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-secondary text-secondary-foreground px-6 py-2.5 text-xs font-bold tracking-widest uppercase hover:bg-white transition-colors"
            data-testid="button-order-nav"
          >
            Order Now
          </button>
        </div>
        {/* Mobile cart icon in nav */}
        <button
          onClick={onCartOpen}
          className="md:hidden relative p-2"
          data-testid="button-cart-mobile-nav"
        >
          <svg
            className="w-6 h-6 text-secondary"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9M9 21a1 1 0 100-2 1 1 0 000 2zm10 0a1 1 0 100-2 1 1 0 000 2z"
            />
          </svg>
          {totalQty > 0 && (
            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {totalQty}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
