import { motion, AnimatePresence } from "framer-motion";

type FloatingCartButtonProps = {
  totalQty: number;
  onCartOpen: () => void;
};

export default function FloatingCartButton({
  totalQty,
  onCartOpen,
}: FloatingCartButtonProps) {
  return (
    <AnimatePresence>
      {totalQty > 0 && (
        <motion.button
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          onClick={onCartOpen}
          className="fixed bottom-6 right-6 z-40 bg-primary text-white px-6 py-4 font-bold tracking-widest uppercase text-sm flex items-center gap-3 shadow-2xl hover:bg-white hover:text-black transition-colors"
          data-testid="button-cart-float"
        >
          <svg
            className="w-5 h-5"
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
          View Order
          <span className="bg-white text-primary text-xs font-black w-6 h-6 rounded-full flex items-center justify-center">
            {totalQty}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
