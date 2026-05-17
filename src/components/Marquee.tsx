import { motion } from "framer-motion";

export default function Marquee() {
  return (
    <div className="bg-secondary py-4 overflow-hidden flex">
      <motion.div
        animate={{ x: [0, -1035] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
        className="flex gap-12 whitespace-nowrap"
      >
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-12 text-secondary-foreground font-display text-2xl tracking-widest"
          >
            <span>100% HALAL</span>
            <span className="opacity-30">•</span>
            <span>SMASH BURGERS</span>
            <span className="opacity-30">•</span>
            <span>FRESH DAILY</span>
            <span className="opacity-30">•</span>
            <span>PREMIUM BEEF</span>
            <span className="opacity-30">•</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
