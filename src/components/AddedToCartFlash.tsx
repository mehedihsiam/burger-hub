import { motion, AnimatePresence } from "framer-motion";

type AddedToCartFlashProps = {
  addedId: string | null;
};

export default function AddedToCartFlash({ addedId }: AddedToCartFlashProps) {
  return (
    <AnimatePresence>
      {addedId && (
        <motion.div
          key={addedId}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-secondary text-black px-6 py-3 text-sm font-bold tracking-widest uppercase shadow-xl z-40 pointer-events-none"
        >
          Added to order!
        </motion.div>
      )}
    </AnimatePresence>
  );
}
