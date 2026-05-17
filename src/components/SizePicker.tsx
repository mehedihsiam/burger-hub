import { motion, AnimatePresence } from "framer-motion";
import { formatPrice } from "@/lib/price-utils";

type SizePickerProps = {
  item: {
    name: string;
    single: number;
    double: number | null;
    desc: string;
    tags: string[];
  } | null;
  anchorRect: DOMRect | null;
  ref: React.RefObject<HTMLDivElement>;
  onSingleClick: () => void;
  onDoubleClick: () => void;
};

export default function SizePicker({
  item,
  anchorRect,
  ref,
  onSingleClick,
  onDoubleClick,
}: SizePickerProps) {
  return (
    <AnimatePresence>
      {item && anchorRect && (
        <>
          <div className="fixed inset-0 z-50" />
          <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            style={{
              position: "fixed",
              top: Math.min(anchorRect.top - 130, window.innerHeight - 160),
              left: Math.min(anchorRect.left, window.innerWidth - 260),
              zIndex: 60,
            }}
            className="bg-card border border-white/20 shadow-2xl p-4 w-56"
            data-testid="popover-size-picker"
          >
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">
              Choose size
            </p>
            <div className="flex flex-col gap-2">
              <button
                onClick={onSingleClick}
                data-testid="button-size-single"
                className="w-full flex justify-between items-center px-4 py-3 border border-white/10 hover:border-secondary hover:text-secondary transition-colors text-sm font-medium"
              >
                <span>Single</span>
                <span className="text-secondary font-bold">
                  {formatPrice(item.single)}
                </span>
              </button>
              <button
                onClick={onDoubleClick}
                data-testid="button-size-double"
                className="w-full flex justify-between items-center px-4 py-3 border border-white/10 hover:border-secondary hover:text-secondary transition-colors text-sm font-medium"
              >
                <span>Double</span>
                <span className="text-secondary font-bold">
                  {formatPrice(item.double!)}
                </span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
