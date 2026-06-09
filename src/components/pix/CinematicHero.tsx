import { motion } from "framer-motion";
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import heroFeast from "@/assets/pix-hero-feast.jpg";

export function CinematicHero({ onOrder }: { onOrder: () => void }) {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-background" id="top">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
          className="absolute inset-y-0 right-0 w-full lg:w-[80vw]"
        >
          <img
            src={heroFeast}
            alt="Loaded PIXEAT cheeseburger with fries and thick shake"
            width={1536}
            height={1536}
            fetchPriority="high"
            className="h-full w-full object-cover object-[62%_52%] select-none brightness-[1.08] contrast-[1.08] saturate-[1.08]"
          />
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-noise opacity-[0.25] pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, var(--background) 0%, oklch(0.035 0.004 60 / 0.95) 29%, oklch(0.035 0.004 60 / 0.48) 48%, transparent 72%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.035 0.004 60 / 0.58), transparent 24%, var(--background) 99%)",
        }}
      />
      <div className="absolute right-[8vw] top-[18svh] hidden h-[42svh] w-[42svh] rounded-full bg-primary/20 blur-[90px] lg:block" />

      <div className="relative z-20 flex min-h-[100svh] items-end px-5 pb-[8svh] pt-28 sm:px-8 lg:px-14">
        <div className="max-w-[36rem]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="mb-5 flex flex-wrap items-center gap-2.5 text-[10px] uppercase tracking-[0.26em] text-muted-foreground font-mono"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-2 backdrop-blur-xl">
              <MapPin className="h-3 w-3 text-primary" /> Malviya Nagar
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-2 backdrop-blur-xl">
              <Clock3 className="h-3 w-3 text-primary" /> Open till 3 AM
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
            className="font-display font-light leading-[0.9] tracking-[-0.035em] text-foreground"
            style={{ fontSize: "clamp(3rem, 6.4vw, 6.25rem)" }}
          >
            Built for <em className="italic gold-text">cravings.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.42 }}
            className="mt-5 max-w-md text-base leading-7 text-muted-foreground sm:text-lg"
          >
            Charred patties, melted cheese, loaded fries and thick shakes — packed hot, delivered
            fast.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.5 }}
            className="mt-6 grid max-w-md grid-cols-3 border-y border-border py-4 text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground"
          >
            <span>Charred</span>
            <span>Loaded</span>
            <span>Hot</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.58 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="https://www.zomato.com"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] shadow-amber transition-transform hover:scale-[1.035]"
            >
              Order now{" "}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={onOrder}
              className="glass-pill inline-flex items-center justify-center rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-card"
            >
              View platforms
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
