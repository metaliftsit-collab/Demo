import { Instagram, MapPin, Clock } from "lucide-react";
import logo from "@/assets/pixeat-logo.webp";

export function SiteFooter() {
  return (
    <footer className="relative px-6 pt-20 pb-10 bg-[#070707] border-t border-white/[0.04]">
      <div className="mx-auto max-w-6xl">
        <div className="grid sm:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo} alt="PIXEAT" className="h-10 w-10 object-contain" />
              <span className="font-display text-2xl font-light tracking-tight gold-text">
                PIXEAT
              </span>
            </div>
            <p className="mt-5 font-display italic text-white/55 max-w-xs leading-relaxed">
              Crafted for late-night cravings in Malviya Nagar.
            </p>
          </div>
          <div className="space-y-3 text-sm">
            <div className="text-[10px] uppercase tracking-[0.35em] text-amber-brand font-mono mb-4">
              Visit
            </div>
            <p className="flex items-center gap-2 text-white/70">
              <MapPin className="h-4 w-4 text-amber-brand" /> Malviya Nagar, New Delhi 110017
            </p>
            <p className="flex items-center gap-2 text-white/70">
              <Clock className="h-4 w-4 text-amber-brand" /> 12 PM — 2 AM, all days
            </p>
          </div>
          <div className="space-y-3 text-sm">
            <div className="text-[10px] uppercase tracking-[0.35em] text-amber-brand font-mono mb-4">
              Follow
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-white/70 hover:text-amber-brand transition-colors"
            >
              <Instagram className="h-4 w-4 text-amber-brand" /> @pixeat.delhi
            </a>
            <a
              href="https://www.zomato.com"
              target="_blank"
              rel="noreferrer"
              className="block text-white/70 hover:text-amber-brand transition-colors"
            >
              Zomato →
            </a>
            <a
              href="https://www.swiggy.com"
              target="_blank"
              rel="noreferrer"
              className="block text-white/70 hover:text-amber-brand transition-colors"
            >
              Swiggy →
            </a>
          </div>
        </div>
        <div className="hairline mt-16" />
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-between items-center text-[10px] text-white/40 font-mono uppercase tracking-[0.35em]">
          <span>© {new Date().getFullYear()} PIXEAT</span>
          <span>Malviya Nagar · Delhi</span>
        </div>
      </div>
    </footer>
  );
}
