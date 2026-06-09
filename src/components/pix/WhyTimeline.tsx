import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  { n: "01", line: "Fresh ingredients sourced daily." },
  { n: "02", line: "Cooked only after your order." },
  { n: "03", line: "Sealed while still hot." },
  { n: "04", line: "At your door before cravings fade." },
];

export function WhyTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 30%"] });
  const fillHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="why" ref={ref} className="relative py-32 sm:py-44 px-6 bg-[#0A0A0A]">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-amber-brand font-mono">
              <span className="h-px w-8 bg-amber-brand/60" /> Why pixeat
            </div>
            <h2
              className="mt-6 font-display font-light tracking-[-0.04em] leading-[1]"
              style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
            >
              How a craving
              <br />
              <em className="italic gold-text">becomes a meal.</em>
            </h2>
            <p className="mt-6 text-white/55 max-w-md text-[17px] leading-[1.6]">
              Four moments. No shortcuts. The reason Malviya Nagar keeps coming back at 1 AM.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 relative">
          {/* track */}
          <div className="absolute left-[14px] top-2 bottom-2 w-px bg-white/10" />
          <motion.div
            style={{ height: fillHeight }}
            className="absolute left-[14px] top-2 w-px bg-gradient-to-b from-amber-brand to-transparent"
          />

          <ul className="space-y-20 sm:space-y-28">
            {steps.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
                className="relative pl-14"
              >
                <span className="absolute left-0 top-3 h-7 w-7 rounded-full bg-[#0A0A0A] border border-amber-brand/60 grid place-items-center text-[9px] font-mono text-amber-brand">
                  {s.n}
                </span>
                <p
                  className="font-display font-light tracking-[-0.02em] text-white leading-[1.1]"
                  style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)" }}
                >
                  {s.line}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
