import { motion } from "framer-motion";
import imgHero from "@assets/menu-0.jpeg";

export default function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col md:flex-row items-center pt-24 overflow-hidden">
      <div className="absolute -bottom-10 -left-10 font-display text-[15vw] leading-none text-white/[0.02] whitespace-nowrap pointer-events-none select-none z-0">
        HALAL SMASH BURGERS
      </div>
      <div className="w-full md:w-1/2 px-6 md:pl-16 lg:pl-24 z-10 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/30 px-4 py-2 text-xs tracking-widest uppercase text-secondary mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
          100% Halal Certified
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-6xl md:text-8xl lg:text-[110px] leading-[0.9] tracking-wider mb-8"
        >
          THE BOLD <br />
          <span className="text-primary italic">STANDARD</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-muted-foreground text-lg max-w-md mb-10 leading-relaxed"
        >
          Unapologetic, premium Halal smash burgers. Raw energy, confident
          flavours, and satisfaction in every bite.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-6"
        >
          <button
            onClick={() =>
              document
                .getElementById("menu")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-primary text-primary-foreground px-8 py-4 text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all"
            data-testid="button-hero-order"
          >
            Order Now
          </button>
          <a
            href="#menu"
            className="flex items-center gap-3 text-sm font-medium tracking-widest uppercase text-muted-foreground hover:text-secondary transition-colors"
            data-testid="link-hero-menu"
          >
            <span className="w-10 h-10 rounded-full border border-current flex items-center justify-center">
              ↓
            </span>
            See Menu
          </a>
        </motion.div>
      </div>
      <div className="w-full md:w-1/2 h-[50vh] md:h-screen relative z-0">
        <img
          src={imgHero}
          alt="Burger Hub Premium Smash Burger"
          className="w-full h-full object-cover brightness-75 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent md:bg-gradient-to-t md:from-background md:via-transparent" />
      </div>
    </section>
  );
}
