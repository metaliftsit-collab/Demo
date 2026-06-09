import { Instagram } from "lucide-react";
import ig1 from "@/assets/ig-1.webp";
import ig2 from "@/assets/ig-2.webp";
import ig3 from "@/assets/ig-3.webp";
import ig4 from "@/assets/ig-4.webp";
import ig5 from "@/assets/ig-5.webp";
import ig6 from "@/assets/ig-6.webp";
import burger from "@/assets/food-burger.webp";
import fries from "@/assets/food-fries.webp";
import shake from "@/assets/food-shake.webp";
import combo from "@/assets/food-combo.webp";
import wrap from "@/assets/food-wrap.webp";
import interior from "@/assets/interior.webp";

const tiles = [
  { src: ig1, handle: "@aanyaeats" },
  { src: burger, handle: "@delhifoodclub" },
  { src: ig2, handle: "@kabirkhanna" },
  { src: shake, handle: "@snackswithsam" },
  { src: ig3, handle: "@latenightdelhi" },
  { src: fries, handle: "@pixeat.delhi" },
  { src: interior, handle: "@pixeat.delhi" },
  { src: ig4, handle: "@bitesbymeher" },
  { src: combo, handle: "@cravings.in" },
  { src: ig5, handle: "@nehaeats" },
  { src: wrap, handle: "@delhi.bites" },
  { src: ig6, handle: "@pixeat.delhi" },
];

export function LateNightFeed() {
  return (
    <section id="feed" className="relative py-32 sm:py-44 px-6 bg-[#0A0A0A]">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-amber-brand font-mono">
              <span className="h-px w-8 bg-amber-brand/60" /> Pix eat after dark
            </div>
            <h2
              className="mt-6 font-display font-light tracking-[-0.04em] leading-[1] max-w-xl"
              style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
            >
              Delhi's <em className="italic gold-text">late-night feed.</em>
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-5 py-2.5 text-xs font-mono uppercase tracking-[0.25em] text-white/80 hover:bg-white/[0.06] transition-colors self-start sm:self-auto"
          >
            <Instagram className="h-4 w-4 text-amber-brand" /> Tag us
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
          {tiles.map((t, i) => (
            <a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl bg-white/[0.02] border border-white/[0.04]"
            >
              <img
                src={t.src}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-2 left-2 right-2 text-[10px] font-mono uppercase tracking-[0.2em] text-white/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5">
                <Instagram className="h-3 w-3 text-amber-brand" /> {t.handle}
              </div>
            </a>
          ))}
        </div>

        <p className="mt-10 text-center text-[11px] font-mono uppercase tracking-[0.35em] text-white/40">
          Tag us @pixeat.delhi
        </p>
      </div>
    </section>
  );
}
