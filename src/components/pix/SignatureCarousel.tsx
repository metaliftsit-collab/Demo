import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import burger from "@/assets/food-burger.webp";
import fries from "@/assets/food-fries.webp";
import shake from "@/assets/food-shake.webp";
import combo from "@/assets/food-combo.webp";

const items = [
  { src: burger, name: "Signature Burger", price: "₹179" },
  { src: fries, name: "Loaded Fries", price: "₹149" },
  { src: shake, name: "Thick Shake", price: "₹139" },
  { src: combo, name: "The Combo", price: "₹299" },
];

export function SignatureCarousel({ onOrder }: { onOrder: () => void }) {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (hovering) return;
    const id = setInterval(() => setActive((a) => (a + 1) % items.length), 5000);
    return () => clearInterval(id);
  }, [hovering]);

  const positionFor = (i: number) => {
    const n = items.length;
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d; // -2,-1,0,1,2
  };

  return (
    <section id="menu" className="relative py-28 sm:py-40 px-6 bg-[#0A0A0A] overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-amber-brand font-mono">
            <span className="h-px w-8 bg-amber-brand/60" /> Signature shelf
          </div>
          <h2
            className="mt-6 font-display font-light tracking-[-0.04em] leading-[1]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
          >
            The <em className="italic gold-text">favourites.</em>
          </h2>
        </div>

        <div
          className="mt-16 relative h-[520px] sm:h-[600px]"
          style={{ perspective: "1600px" }}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          {items.map((it, i) => {
            const d = positionFor(i);
            const abs = Math.abs(d);
            if (abs > 2) return null;
            const isCenter = d === 0;
            const scale = abs === 0 ? 1 : abs === 1 ? 0.78 : 0.6;
            const blur = abs === 0 ? 0 : abs === 1 ? 2 : 5;
            const opacity = abs === 0 ? 1 : abs === 1 ? 0.75 : 0.4;
            const x = d * 320;
            const z = -abs * 200;

            return (
              <motion.button
                key={it.name}
                onClick={() => setActive(i)}
                animate={{ x, scale, opacity, rotateY: d * -8, z }}
                transition={{ type: "spring", stiffness: 120, damping: 22 }}
                style={{ filter: `blur(${blur}px)`, transformStyle: "preserve-3d" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 outline-none"
                aria-label={`Show ${it.name}`}
              >
                <div className="relative" style={{ width: "min(380px, 70vw)" }}>
                  <div className="aspect-square relative">
                    <img
                      src={it.src}
                      alt={it.name}
                      width={760}
                      height={760}
                      loading="lazy"
                      draggable={false}
                      className="absolute inset-0 h-full w-full object-contain"
                      style={{
                        filter:
                          "drop-shadow(0 60px 80px rgba(0,0,0,0.6)) drop-shadow(0 0 80px rgba(246,178,26,0.18))",
                      }}
                    />
                    {/* steam — only on center hover */}
                    {isCenter && hovering && (
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-3 pointer-events-none">
                        {[0, 1, 2].map((s) => (
                          <span
                            key={s}
                            className="block h-10 w-2 rounded-full bg-white/20 blur-md"
                            style={{
                              animation: `float-slow 2.${s + 4}s ease-in-out infinite`,
                              animationDelay: `${s * 0.3}s`,
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                  {/* reflection */}
                  <div
                    className="absolute top-full left-0 right-0 aspect-square overflow-hidden pointer-events-none"
                    style={{
                      maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.35), transparent 55%)",
                    }}
                  >
                    <img
                      src={it.src}
                      alt=""
                      aria-hidden
                      draggable={false}
                      className="absolute inset-0 h-full w-full object-contain"
                      style={{ transform: "scaleY(-1)", opacity: 0.18, filter: "blur(8px)" }}
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}

          {/* center info overlay */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
              className="absolute bottom-2 left-0 right-0 flex flex-col items-center gap-3 z-20 pointer-events-none"
            >
              <div className="text-[10px] uppercase tracking-[0.4em] text-amber-brand font-mono">
                Now showing
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-light tracking-tight">
                {items[active].name}
              </h3>
              <div className="font-mono text-amber-brand text-lg">{items[active].price}</div>
              <button
                onClick={onOrder}
                className="pointer-events-auto mt-2 inline-flex items-center gap-2 rounded-full bg-amber-brand text-black px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] hover:scale-[1.04] transition-transform"
              >
                Order <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* nav dots */}
        <div className="mt-4 flex justify-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-1 rounded-full transition-all ${i === active ? "w-10 bg-amber-brand" : "w-2 bg-white/20 hover:bg-white/40"}`}
              aria-label={`Show item ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
