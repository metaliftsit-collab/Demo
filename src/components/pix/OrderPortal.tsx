import { AnimatePresence, motion } from "framer-motion";
import { Phone, X, ArrowUpRight } from "lucide-react";

export function OrderPortal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] grid place-items-center px-6"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
          <motion.div
            initial={{ scale: 0.85, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-[#FFD95A]/30 bg-[#0a0a0a] p-7 shadow-[0_0_80px_rgba(246,178,26,0.35)]"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/5 hover:bg-white/10 grid place-items-center"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="text-[10px] uppercase tracking-[0.35em] text-[#FFD95A] font-mono">
              You're inside PIXEAT
            </div>
            <h3 className="mt-3 font-display text-3xl font-light italic gold-text">
              How will you order?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Pick your favourite app — we'll have it plated and out in under 30 mins.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href="https://www.zomato.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between rounded-full bg-[color:var(--zomato)] text-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] hover:scale-[1.02] transition-transform"
              >
                Order on Zomato <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://www.swiggy.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between rounded-full bg-[color:var(--swiggy)] text-black px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] hover:scale-[1.02] transition-transform"
              >
                Order on Swiggy <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+911100000000"
                className="inline-flex items-center justify-between rounded-full border border-[#FFD95A]/40 text-[#FFD95A] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#FFD95A] hover:text-black transition-colors"
              >
                Call the cafe <Phone className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
