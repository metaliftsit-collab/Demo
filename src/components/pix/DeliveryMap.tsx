import { motion } from "framer-motion";
import { MapPin, Clock, Zap } from "lucide-react";

const zones = [
  { name: "Saket", x: 320, y: 180 },
  { name: "Hauz Khas", x: 180, y: 130 },
  { name: "Greater Kailash", x: 360, y: 90 },
  { name: "GK-2", x: 410, y: 150 },
  { name: "Khirki", x: 270, y: 220 },
  { name: "Shivalik", x: 140, y: 220 },
];
const ORIGIN = { x: 250, y: 175 };

export function DeliveryMap() {
  return (
    <section id="location" className="relative py-32 sm:py-44 px-6 bg-[#0A0A0A] overflow-hidden">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-amber-brand font-mono">
            <span className="h-px w-8 bg-amber-brand/60" /> Delivery zone
          </div>
          <h2
            className="mt-6 font-display font-light tracking-[-0.04em] leading-[1]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
          >
            We deliver
            <br />
            <em className="italic gold-text">your block.</em>
          </h2>

          <div className="mt-8 glass-pill rounded-3xl p-6 max-w-sm">
            <div className="text-[10px] uppercase tracking-[0.3em] text-amber-brand font-mono">
              30 min radius
            </div>
            <div className="hairline my-4" />
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-white/80 font-mono">
              {zones.map((z) => (
                <li key={z.name} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-amber-brand" /> {z.name}
                </li>
              ))}
            </ul>
            <div className="hairline my-4" />
            <p className="flex items-center gap-2 text-sm text-white/70">
              <MapPin className="h-4 w-4 text-amber-brand" /> Malviya Nagar, 110017
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-white/70">
              <Clock className="h-4 w-4 text-amber-brand" /> 12 PM — 2 AM
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-white/70">
              <Zap className="h-4 w-4 text-amber-brand" /> Under 30 min
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 relative">
          <svg
            viewBox="0 0 500 360"
            className="w-full h-auto"
            role="img"
            aria-label="Delivery radar"
          >
            <defs>
              <radialGradient id="radarBg" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="rgba(246,178,26,0.12)" />
                <stop offset="60%" stopColor="rgba(246,178,26,0.02)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0)" />
              </radialGradient>
              <radialGradient id="originGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255,217,90,0.9)" />
                <stop offset="100%" stopColor="rgba(255,217,90,0)" />
              </radialGradient>
            </defs>

            {/* radar bg */}
            <circle cx={ORIGIN.x} cy={ORIGIN.y} r={200} fill="url(#radarBg)" />

            {/* stylized Delhi outline */}
            <path
              d="M40,180 C40,90 130,40 250,40 C380,40 460,100 460,200 C460,290 380,330 250,330 C140,330 40,280 40,180 Z"
              fill="none"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="1"
            />

            {/* grid rings */}
            {[60, 110, 160, 210].map((r) => (
              <circle
                key={r}
                cx={ORIGIN.x}
                cy={ORIGIN.y}
                r={r}
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="2 4"
              />
            ))}

            {/* pulsing rings */}
            {[0, 1, 2].map((i) => (
              <motion.circle
                key={i}
                cx={ORIGIN.x}
                cy={ORIGIN.y}
                r={40}
                fill="none"
                stroke="rgba(246,178,26,0.6)"
                strokeWidth="1"
                initial={{ r: 30, opacity: 0.7 }}
                animate={{ r: 200, opacity: 0 }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 1.3, ease: "easeOut" }}
              />
            ))}

            {/* delivery paths */}
            {zones.map((z, i) => (
              <motion.line
                key={z.name}
                x1={ORIGIN.x}
                y1={ORIGIN.y}
                x2={z.x}
                y2={z.y}
                stroke="rgba(246,178,26,0.5)"
                strokeWidth="1"
                strokeDasharray="3 5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 0.9, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
              />
            ))}

            {/* zone dots */}
            {zones.map((z) => (
              <g key={z.name}>
                <motion.circle
                  cx={z.x}
                  cy={z.y}
                  r="4"
                  fill="rgba(246,178,26,0.85)"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                />
                <text
                  x={z.x + 8}
                  y={z.y + 4}
                  fill="rgba(255,255,255,0.65)"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="1"
                >
                  {z.name.toUpperCase()}
                </text>
              </g>
            ))}

            {/* origin pin */}
            <circle cx={ORIGIN.x} cy={ORIGIN.y} r="22" fill="url(#originGlow)" />
            <circle cx={ORIGIN.x} cy={ORIGIN.y} r="7" fill="#FFD95A" />
            <circle cx={ORIGIN.x} cy={ORIGIN.y} r="3" fill="#0A0A0A" />
            <text
              x={ORIGIN.x}
              y={ORIGIN.y - 16}
              textAnchor="middle"
              fill="#FFD95A"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="2"
            >
              PIX EAT
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
