import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import logo from "@/assets/pixeat-logo.webp";
import { ClientOnly } from "@/components/pix/ClientOnly";
import { CinematicHero } from "@/components/pix/CinematicHero";
import { SignatureCarousel } from "@/components/pix/SignatureCarousel";
import { WhyTimeline } from "@/components/pix/WhyTimeline";
import { SignatureDifference } from "@/components/pix/SignatureDifference";
import { DeliveryMap } from "@/components/pix/DeliveryMap";
import { LateNightFeed } from "@/components/pix/LateNightFeed";
import { FinalCTA } from "@/components/pix/FinalCTA";
import { SiteFooter } from "@/components/pix/SiteFooter";
import { OrderPortal } from "@/components/pix/OrderPortal";
import { SmoothScroll } from "@/components/pix/SmoothScroll";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PIX EAT — Loaded Burgers, Thick Shakes · Malviya Nagar, Delhi" },
      {
        name: "description",
        content:
          "Crafted for late-night cravings. Loaded burgers, thick shakes and real flavor delivered across Malviya Nagar, Delhi. Order on Zomato or Swiggy.",
      },
      { property: "og:title", content: "PIX EAT — Crafted for late-night cravings" },
      {
        property: "og:description",
        content: "Loaded burgers, thick shakes, real flavor. Malviya Nagar, Delhi.",
      },
      { property: "og:image", content: logo },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", type: "image/webp", href: logo },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;1,400;1,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [orderOpen, setOrderOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden text-foreground bg-[#0A0A0A]">
      <ClientOnly>
        <SmoothScroll />
      </ClientOnly>

      <Nav onOrder={() => setOrderOpen(true)} />

      <CinematicHero onOrder={() => setOrderOpen(true)} />
      <SignatureCarousel onOrder={() => setOrderOpen(true)} />
      <WhyTimeline />
      <SignatureDifference />
      <DeliveryMap />
      <LateNightFeed />
      <FinalCTA />
      <SiteFooter />

      <OrderPortal open={orderOpen} onClose={() => setOrderOpen(false)} />
    </main>
  );
}

function Nav({ onOrder }: { onOrder: () => void }) {
  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
      <div className="mx-auto max-w-6xl glass-pill rounded-full px-3 py-2.5 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 pl-1">
          <img src={logo} alt="PIXEAT" className="h-8 w-8 object-contain" />
          <span className="hidden sm:inline font-display text-xl font-medium tracking-tight gold-text">
            PIXEAT
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-[12px] uppercase tracking-[0.18em] text-white/55 font-mono">
          <a href="#menu" className="hover:text-white transition-colors">
            Menu
          </a>
          <a href="#why" className="hover:text-white transition-colors">
            Why
          </a>
          <a href="#location" className="hover:text-white transition-colors">
            Delivery
          </a>
          <a href="#feed" className="hover:text-white transition-colors">
            Feed
          </a>
        </nav>
        <button
          onClick={onOrder}
          className="inline-flex items-center gap-1.5 rounded-full bg-amber-brand text-black px-4 py-2 text-xs font-semibold tracking-wide uppercase hover:scale-105 transition-transform"
        >
          Order <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </header>
  );
}
