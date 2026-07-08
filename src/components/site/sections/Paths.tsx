import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Building2,
  BadgeCheck,
  Megaphone,
  LineChart,
  Compass,
  MapPinned,
  BellRing,
  Sparkles,
} from "lucide-react";
import { Reveal, RevealItem } from "../Reveal";

const paths = {
  agents: {
    label: "For Agents",
    heading: "Grow your brand, own your market.",
    copy: "Founding members shape the platform and lead their region — with tools built to win instructions, not just list them.",
    features: [
      {
        Icon: Megaphone,
        title: "Amplified exposure",
        body: "Your listings surfaced to matched, intent-led buyers first.",
      },
      {
        Icon: LineChart,
        title: "Real exposure data",
        body: "See exactly who's viewing, saving and enquiring — in real time.",
      },
      {
        Icon: BadgeCheck,
        title: "Founding perks",
        body: "Locked rates, priority placement and a permanent founding badge.",
      },
      {
        Icon: Building2,
        title: "Brand-first profiles",
        body: "Distinctive agent pages that make you stand out, not blend in.",
      },
    ],
  },
  movers: {
    label: "For Home Movers",
    heading: "A smarter way to find home.",
    copy: "Search that understands the market you're moving into — with local insight most portals never show you.",
    features: [
      {
        Icon: Compass,
        title: "Intelligent search",
        body: "Results ranked by what actually fits your life, not the highest bidder.",
      },
      {
        Icon: MapPinned,
        title: "Deep local insight",
        body: "Schools, transport, demand and value trends, street by street.",
      },
      {
        Icon: BellRing,
        title: "Instant match alerts",
        body: "Be the first to know when the right home reaches the market.",
      },
      {
        Icon: Sparkles,
        title: "Verified & clear",
        body: "Honest listings, transparent pricing, zero portal noise.",
      },
    ],
  },
};

type Key = keyof typeof paths;

export function Paths() {
  const [active, setActive] = useState<Key>("agents");
  const data = paths[active];

  return (
    <section
      id="paths"
      className="snap-section relative flex min-h-[100dvh] items-center bg-emerald-deep section-pad"
    >
      <div className="container-90">
        <Reveal className="flex flex-col items-center text-center">
          <RevealItem>
            <span className="eyebrow">Two paths, one platform</span>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-cream text-balance">
              Built for both sides of the move.
            </h2>
          </RevealItem>
        </Reveal>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full border border-border bg-card/60 p-1">
            {(Object.keys(paths) as Key[]).map((k) => (
              <button
                key={k}
                onClick={() => setActive(k)}
                className={`relative rounded-full px-6 py-2.5 text-sm font-semibold tracking-wide transition-colors ${
                  active === k ? "text-ink" : "text-cream/60 hover:text-cream"
                }`}
              >
                {active === k && (
                  <motion.span
                    layoutId="path-pill"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{paths[k].label}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid-two-col lg:mt-12"
          >
            <div className="flex flex-col justify-center">
              <h3 className="font-display text-3xl font-normal leading-tight text-cream text-balance">
                {data.heading}
              </h3>
              <div className="mt-5 h-px w-24 gold-divider" />
              <p className="mt-5 max-w-sm text-lg leading-relaxed text-cream/60">{data.copy}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {data.features.map((f) => (
                <div key={f.title} className="card-premium group p-6">
                  <f.Icon
                    size={22}
                    strokeWidth={1.6}
                    className="text-gold transition-transform group-hover:scale-110"
                  />
                  <h4 className="mt-4 font-bold text-cream">{f.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-cream/55">{f.body}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
