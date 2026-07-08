import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Activity, Search, Users, MapPin, ArrowUpRight, Home } from "lucide-react";
import { Reveal, RevealItem } from "../Reveal";

const features = [
  {
    Icon: Activity,
    title: "Live market signals",
    body: "Price movement, demand and days-to-sell updating in real time across every postcode.",
  },
  {
    Icon: Users,
    title: "Buyer–seller matching",
    body: "Intelligent matching surfaces the right buyers for each home before it ever hits the open market.",
  },
  {
    Icon: Search,
    title: "Agent dashboard",
    body: "One command centre for listings, exposure analytics and enquiries — clarity, finally.",
  },
];

function DashboardMock() {
  return (
    <div className="rounded-2xl border border-border bg-ink/90 shadow-panel transition-shadow duration-500 hover:shadow-gold">
      {/* browser chrome */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-cream/20" />
        <span className="h-3 w-3 rounded-full bg-cream/20" />
        <span className="h-3 w-3 rounded-full bg-gold/60" />
        <div className="ml-4 flex flex-1 items-center gap-2 rounded-md border border-border bg-emerald-deep/60 px-3 py-1.5 text-[0.65rem] text-cream/40">
          <Search size={11} /> app.thelatesthomes.co.uk / intelligence
        </div>
      </div>

      <div className="grid gap-4 p-5 sm:grid-cols-[1.3fr_1fr]">
        {/* Map panel */}
        <div className="relative overflow-hidden rounded-xl border border-border bg-emerald-deep p-4">
          <div className="flex items-center justify-between">
            <span className="text-[0.7rem] font-semibold tracking-wide text-cream/70">
              Surrey · Live demand
            </span>
            <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[0.6rem] font-semibold text-gold">
              ● LIVE
            </span>
          </div>
          <div className="relative mt-4 h-40 w-full">
            <svg viewBox="0 0 300 160" className="h-full w-full">
              <defs>
                <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path
                    d="M24 0H0V24"
                    fill="none"
                    stroke="rgba(245,241,232,0.06)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="300" height="160" fill="url(#grid)" />
              <path
                d="M20 120 Q80 40 150 80 T280 50"
                fill="none"
                stroke="rgba(201,162,75,0.5)"
                strokeWidth="1.5"
              />
              {[
                [60, 90],
                [150, 80],
                [220, 60],
                [110, 120],
                [250, 110],
              ].map(([x, y], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r="10" fill="rgba(201,162,75,0.12)" />
                  <circle cx={x} cy={y} r="3.5" fill="#C9A24B" />
                </g>
              ))}
            </svg>
            <div className="absolute right-2 top-2 flex items-center gap-1 rounded-md bg-ink/70 px-2 py-1 text-[0.6rem] text-cream/70">
              <MapPin size={10} className="text-gold" /> 342 active buyers
            </div>
          </div>
        </div>

        {/* Data cards */}
        <div className="grid gap-3">
          {[
            { label: "Avg. days to sell", value: "18", delta: "-24%", up: true },
            { label: "New matches today", value: "27", delta: "+12", up: true },
            { label: "Listing views", value: "4.1k", delta: "+38%", up: true },
          ].map((c) => (
            <div
              key={c.label}
              className="flex items-center justify-between rounded-xl border border-border bg-card/70 px-4 py-3"
            >
              <div>
                <div className="text-[0.62rem] uppercase tracking-wide text-cream/40">
                  {c.label}
                </div>
                <div className="mt-1 font-display text-2xl font-medium text-cream">{c.value}</div>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-gold/15 px-2 py-1 text-[0.62rem] font-semibold text-gold">
                <ArrowUpRight size={11} /> {c.delta}
              </span>
            </div>
          ))}
          <div className="flex items-center gap-3 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3">
            <Home size={16} className="text-gold" />
            <span className="text-[0.72rem] font-semibold text-cream">
              Hawthorne House matched to 3 verified buyers
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Platform() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section
      id="platform"
      ref={ref}
      className="snap-section relative flex min-h-[100dvh] items-center bg-background section-pad"
    >
      <div className="container-90 grid-two-col">
        <Reveal>
          <RevealItem>
            <span className="eyebrow">The Platform</span>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-cream text-balance">
              Intelligence, not just <span className="text-gold">listings.</span>
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-cream/60">
              Every home, buyer and market moves through one intelligent layer — so decisions are
              made on signal, not guesswork.
            </p>
          </RevealItem>

          <div className="mt-9 space-y-6">
            {features.map((f) => (
              <RevealItem key={f.title}>
                <div className="flex gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gold/30 text-gold">
                    <f.Icon size={19} strokeWidth={1.6} />
                  </div>
                  <div>
                    <h3 className="font-bold text-cream">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-cream/55">{f.body}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </div>
        </Reveal>

        <motion.div style={{ y }} className="relative">
          <div className="absolute -inset-6 rounded-3xl bg-[radial-gradient(circle_at_70%_20%,rgba(201,162,75,0.18),transparent_60%)] blur-xl" />
          <div className="relative">
            <DashboardMock />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
