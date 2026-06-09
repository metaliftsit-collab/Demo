import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="relative min-h-[100svh] grid place-items-center px-6 bg-black overflow-hidden">
      {/* warm radial spot */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(246,178,26,0.08), transparent 60%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative text-center max-w-5xl"
      >
        <div className="text-[10px] uppercase tracking-[0.5em] text-amber-brand/80 font-mono">
          Still scrolling?
        </div>
        <h2
          className="mt-8 font-display font-light tracking-[-0.045em] leading-[0.95] text-white"
          style={{ fontSize: "clamp(2.5rem, 7vw, 6.5rem)" }}
        >
          Your food could
          <br />
          <em className="italic gold-text">already be on the way.</em>
        </h2>

        <a
          href="https://www.zomato.com"
          target="_blank"
          rel="noreferrer"
          className="mt-16 inline-flex items-center justify-center gap-3 rounded-full bg-amber-brand text-black px-10 sm:px-14 py-5 sm:py-6 text-sm sm:text-base font-bold uppercase tracking-[0.25em] hover:scale-[1.04] transition-transform"
          style={{
            boxShadow: "0 30px 90px rgba(246,178,26,0.35), 0 0 0 1px rgba(255,255,255,0.06) inset",
          }}
        >
          Order on Zomato <ArrowUpRight className="h-5 w-5" />
        </a>

        <div className="mt-6">
          <a
            href="https://www.swiggy.com"
            target="_blank"
            rel="noreferrer"
            className="text-[11px] font-mono uppercase tracking-[0.35em] text-white/40 hover:text-amber-brand transition-colors"
          >
            or Swiggy →
          </a>
        </div>
      </motion.div>
    </section>
  );
}
