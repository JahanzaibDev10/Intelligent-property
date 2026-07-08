import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Crown, Lock, Rocket, HandCoins } from "lucide-react";
import { Reveal, RevealItem } from "../Reveal";

const benefits = [
  {
    Icon: Crown,
    n: "01",
    title: "Founding status, forever",
    body: "A permanent founding badge and a seat at the table as the platform is built around real agents.",
  },
  {
    Icon: Lock,
    n: "02",
    title: "Locked founding rate",
    body: "Lifetime pricing that never rises — while everyone who joins later pays the standard rate.",
  },
  {
    Icon: Rocket,
    n: "03",
    title: "Priority placement",
    body: "First access to intelligent matching and top-of-market exposure in your region.",
  },
  {
    Icon: HandCoins,
    n: "04",
    title: "Shape the roadmap",
    body: "Direct line to the founders. The features you need, prioritised — because you helped design them.",
  },
];

export function Programme() {
  const [emblaRef, embla] = useEmblaCarousel({ align: "start", loop: false });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!embla) return;
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
  }, [embla, onSelect]);

  return (
    <section
      id="programme"
      className="snap-section relative flex min-h-[100dvh] items-center bg-background section-pad"
    >
      <div className="container-90">
        <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <RevealItem>
              <span className="eyebrow">The Founding Agent Programme</span>
            </RevealItem>
            <RevealItem>
              <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.05] tracking-[-0.02em] text-cream text-balance">
                Only <span className="text-gold">20 Founding Agents.</span> Then the door closes.
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="mt-5 text-lg leading-relaxed text-cream/60">
                We're partnering with a select group of agents to launch. Founding members define
                the standard — and keep the advantages for life.
              </p>
            </RevealItem>
          </div>

          <RevealItem>
            <div className="flex gap-3">
              <button
                onClick={() => embla?.scrollPrev()}
                disabled={!canPrev}
                aria-label="Previous"
                className="grid h-12 w-12 place-items-center rounded-full border border-border text-cream transition-colors hover:border-gold hover:text-gold disabled:opacity-30"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                onClick={() => embla?.scrollNext()}
                disabled={!canNext}
                aria-label="Next"
                className="grid h-12 w-12 place-items-center rounded-full border border-border text-cream transition-colors hover:border-gold hover:text-gold disabled:opacity-30"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </RevealItem>
        </Reveal>

        <div className="mt-12 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {benefits.map((b) => (
              <article
                key={b.n}
                className="card-premium group relative min-w-0 flex-[0_0_85%] p-7 sm:flex-[0_0_46%] lg:flex-[0_0_31%] md:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-gold/30 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                    <b.Icon size={22} strokeWidth={1.6} />
                  </div>
                  <span className="font-display text-3xl font-normal text-cream/15">{b.n}</span>
                </div>
                <h3 className="mt-8 text-xl font-bold text-cream">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/55">{b.body}</p>
              </article>
            ))}
          </div>
        </div>

        <Reveal className="mt-12">
          <RevealItem>
            <Link to="/programme" className="btn-gold group">
              Apply as a Founding Agent
              <ArrowRight size={17} />
            </Link>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
