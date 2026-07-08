import { TrendingUp, EyeOff, Layers } from "lucide-react";
import { Reveal, RevealItem } from "../Reveal";
import { Counter } from "../Counter";

const points = [
  {
    Icon: TrendingUp,
    value: <Counter to={40} suffix="%+" />,
    title: "Rising portal costs",
    body: "Legacy portals raise fees year after year while agents absorb the squeeze — paying more to reach the same buyers.",
  },
  {
    Icon: Layers,
    value: <Counter to={1} suffix=" of many" />,
    title: "Zero differentiation",
    body: "Every listing looks identical in a sea of tiles. Great agents and standout homes disappear into the template.",
  },
  {
    Icon: EyeOff,
    value: <Counter to={0} prefix="~" suffix="%" />,
    title: "Opaque exposure",
    body: "No clarity on who sees your property, when, or why. Decisions get made in the dark, without the data that matters.",
  },
];

export function Problem() {
  return (
    <section
      id="problem"
      className="snap-section relative flex min-h-[100dvh] items-center bg-emerald-deep section-pad"
    >
      <div className="container-90">
        <Reveal className="max-w-3xl">
          <RevealItem>
            <span className="eyebrow">The old model is broken</span>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.6rem)] font-normal leading-[1.05] tracking-[-0.02em] text-cream text-balance">
              The portal era priced out agents and{" "}
              <span className="text-gold">underserved everyone.</span>
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/60">
              For two decades the industry paid rising fees for a shrinking edge. We started from a
              simple question: what would a property platform look like if it were built now?
            </p>
          </RevealItem>
        </Reveal>

        <Reveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {points.map((p) => (
            <RevealItem key={p.title}>
              <article className="card-premium group h-full p-7 md:p-8">
                <div className="grid h-12 w-12 place-items-center rounded-xl border border-gold/30 bg-emerald text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                  <p.Icon size={22} strokeWidth={1.6} />
                </div>
                <div className="mt-8 font-display text-4xl font-medium text-gold">{p.value}</div>
                <h3 className="mt-3 text-lg font-bold text-cream">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/55">{p.body}</p>
              </article>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
