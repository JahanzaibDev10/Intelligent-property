import { Reveal, RevealItem } from "../Reveal";
import { Counter } from "../Counter";

const regions = [
  { name: "Hampshire", x: 130, y: 250 },
  { name: "Surrey", x: 220, y: 200 },
  { name: "Sussex", x: 250, y: 300 },
  { name: "Kent", x: 340, y: 220 },
];

export function Momentum() {
  return (
    <section
      id="momentum"
      className="snap-section relative flex min-h-[100dvh] items-center bg-emerald-deep section-pad"
    >
      <div className="container-90">
        <Reveal className="grid-two-col">
          <div>
            <RevealItem>
              <span className="eyebrow">Momentum</span>
            </RevealItem>
            <RevealItem>
              <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-cream text-balance">
                Building in the open, launching in the{" "}
                <span className="text-gold">South East.</span>
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-cream/60">
                A growing community, a platform in active beta, and a first region going live —
                Hampshire, Surrey, Sussex and Kent lead the rollout.
              </p>
            </RevealItem>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { v: <Counter to={12} suffix="k+" />, l: "Community following" },
                { v: <span>Beta</span>, l: "Platform status" },
                { v: <Counter to={2026} />, l: "Launch year" },
              ].map((s, i) => (
                <RevealItem key={i}>
                  <div className="card-premium p-5">
                    <div className="font-display text-3xl font-medium text-gold">{s.v}</div>
                    <div className="mt-2 text-[0.7rem] uppercase tracking-wide text-cream/45">
                      {s.l}
                    </div>
                  </div>
                </RevealItem>
              ))}
            </div>
          </div>

          <RevealItem>
            <div className="relative mx-auto max-w-md">
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.14),transparent_65%)] blur-2xl" />
              <svg viewBox="0 0 460 440" className="relative w-full">
                {/* Abstract South-East England outline */}
                <path
                  d="M70 180 Q120 120 200 130 Q290 100 360 150 Q420 180 400 260 Q380 340 300 360 Q220 400 150 350 Q80 320 70 250 Z"
                  fill="rgba(245,241,232,0.03)"
                  stroke="rgba(245,241,232,0.18)"
                  strokeWidth="1.4"
                />
                {/* connecting network */}
                {regions.map((r, i) =>
                  regions
                    .slice(i + 1)
                    .map((s, j) => (
                      <line
                        key={`${i}-${j}`}
                        x1={r.x}
                        y1={r.y}
                        x2={s.x}
                        y2={s.y}
                        stroke="rgba(201,162,75,0.25)"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                      />
                    )),
                )}
                {regions.map((r) => (
                  <g key={r.name}>
                    <circle cx={r.x} cy={r.y} r="16" fill="rgba(201,162,75,0.12)">
                      <animate
                        attributeName="r"
                        values="12;20;12"
                        dur="3s"
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle cx={r.x} cy={r.y} r="5" fill="#C9A24B" />
                    <text
                      x={r.x}
                      y={r.y - 22}
                      textAnchor="middle"
                      fill="#F5F1E8"
                      fontSize="13"
                      fontFamily="Manrope, sans-serif"
                      fontWeight="600"
                    >
                      {r.name}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
