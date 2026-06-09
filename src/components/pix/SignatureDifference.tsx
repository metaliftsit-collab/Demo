import { motion } from "framer-motion";

const statements = [
  ["Made Fresh.", "Never Reheated."],
  ["Packed Hot.", "Delivered Fast."],
  ["Built For Cravings.", "Not Convenience."],
];

export function SignatureDifference() {
  return (
    <section className="relative py-32 sm:py-44 px-6 bg-[#070707] border-y border-white/[0.04]">
      <div className="mx-auto max-w-6xl">
        <div className="text-[10px] uppercase tracking-[0.4em] text-amber-brand font-mono text-center">
          The Signature Difference
        </div>

        <ul className="mt-20 space-y-20 sm:space-y-28">
          {statements.map(([a, b], i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              className="text-center"
            >
              <h3
                className="font-display font-light tracking-[-0.045em] leading-[0.95] text-white"
                style={{ fontSize: "clamp(2.5rem, 7vw, 6.5rem)" }}
              >
                {a}
                <br />
                <em className="italic gold-text">{b}</em>
              </h3>
              {i < statements.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
                  style={{ transformOrigin: "center" }}
                  className="mt-20 sm:mt-28 mx-auto h-px w-full max-w-3xl bg-gradient-to-r from-transparent via-amber-brand/40 to-transparent"
                />
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
