import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Check, Crown, Lock, Rocket, HandCoins, Users, LineChart } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Reveal, RevealItem } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";
import { useSmoothScroll } from "@/components/site/useSmoothScroll";
import platformProperty from "@/assets/platform-property.jpg";

export const Route = createFileRoute("/programme")({
  head: () => ({
    meta: [
      { title: "The Founding Agent Programme — The Latest Homes" },
      {
        name: "description",
        content:
          "Join 20 Founding Agents shaping the UK's property intelligence platform. Locked lifetime pricing, priority placement and a permanent founding badge.",
      },
      { property: "og:title", content: "The Founding Agent Programme — The Latest Homes" },
      {
        property: "og:description",
        content:
          "Only 20 Founding Agents. Locked rates for life, priority exposure and a direct line to the founders.",
      },
    ],
  }),
  component: ProgrammePage,
});

const benefits = [
  {
    Icon: Crown,
    title: "Founding status, forever",
    body: "A permanent founding badge and recognition as one of the first 20 agents to build with us.",
  },
  {
    Icon: Lock,
    title: "Locked lifetime rate",
    body: "Your founding price never rises. Everyone after you pays the standard rate.",
  },
  {
    Icon: Rocket,
    title: "Priority placement",
    body: "First access to intelligent matching and top-of-market exposure in your region.",
  },
  {
    Icon: HandCoins,
    title: "Shape the roadmap",
    body: "Direct line to the founders — the features you need, prioritised because you asked.",
  },
  {
    Icon: Users,
    title: "Regional exclusivity",
    body: "A limited number of founding seats per region protects your competitive edge.",
  },
  {
    Icon: LineChart,
    title: "Full exposure analytics",
    body: "Real-time data on who's viewing, saving and enquiring on every listing.",
  },
];

const steps = [
  {
    n: "01",
    title: "Apply",
    body: "Tell us about your agency and the region you cover. It takes two minutes.",
  },
  {
    n: "02",
    title: "Conversation",
    body: "We speak with every applicant. Founding partnerships are built on fit, not forms.",
  },
  {
    n: "03",
    title: "Onboard",
    body: "Get set up with the platform, your founding rate and priority placement before launch.",
  },
];

function ProgrammePage() {
  useSmoothScroll();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", agency: "", email: "", region: "" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSubmitted(true);
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="bg-background">
      <Nav />

      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-[4.5rem] md:pt-20">
        <div className="absolute inset-0 img-zoom">
          <img
            src={platformProperty}
            alt="Luxury British property at twilight"
            width={1200}
            height={1408}
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-emerald-deep/40" />
        </div>

        <div className="container-90 relative z-10 w-full py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="eyebrow">The Founding Agent Programme</span>
            <h1 className="mt-6 font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-normal leading-[0.98] tracking-[-0.02em] text-cream text-balance">
              Be one of the first <span className="italic text-gold">20 agents.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream/70">
              We're partnering with a select group of agents to launch the platform. Founding
              members set the standard — and keep the advantages for life.
            </p>
            <a href="#apply" className="btn-gold group mt-8 sm:mt-10">
              Apply now
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Stat strip */}
      <section className="border-y border-border bg-emerald-deep py-10 md:py-12">
        <div className="container-90 grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {[
            { v: <Counter to={20} />, l: "Founding seats" },
            { v: <Counter to={4} />, l: "Launch regions" },
            { v: <span>∞</span>, l: "Locked rate" },
            { v: <Counter to={2026} />, l: "Go live" },
          ].map((s, i) => (
            <div key={i}>
              <div className="font-display text-4xl font-medium text-gold">{s.v}</div>
              <div className="mt-2 text-[0.7rem] uppercase tracking-wide text-cream/45">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="section-pad">
        <div className="container-90">
          <Reveal className="max-w-2xl">
            <RevealItem>
              <span className="eyebrow">Why found with us</span>
            </RevealItem>
            <RevealItem>
              <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-cream text-balance">
                Advantages that <span className="text-gold">compound.</span>
              </h2>
            </RevealItem>
          </Reveal>

          <Reveal className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {benefits.map((b) => (
              <RevealItem key={b.title}>
                <article className="card-premium group h-full p-7 md:p-8">
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-gold/30 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                    <b.Icon size={22} strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-cream">{b.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/55">{b.body}</p>
                </article>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-border bg-emerald-deep section-pad">
        <div className="container-90">
          <Reveal className="max-w-2xl">
            <RevealItem>
              <span className="eyebrow">How it works</span>
            </RevealItem>
            <RevealItem>
              <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-cream text-balance">
                Three steps to founding.
              </h2>
            </RevealItem>
          </Reveal>

          <Reveal className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-12">
            {steps.map((s) => (
              <RevealItem key={s.n}>
                <div className="relative">
                  <span className="font-display text-6xl font-normal text-gold/25">{s.n}</span>
                  <h3 className="mt-3 text-xl font-bold text-cream">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/55">{s.body}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="section-pad">
        <div className="container-90">
          <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-card/60 p-7 sm:p-10 md:p-12">
            <span className="eyebrow">Apply</span>
            <h2 className="mt-5 font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-normal leading-tight text-cream text-balance">
              Request your founding seat.
            </h2>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 flex items-center gap-4 rounded-2xl border border-gold/40 bg-gold/10 p-6"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold text-ink">
                    <Check size={18} />
                  </span>
                  <div>
                    <p className="font-bold text-cream">Application received.</p>
                    <p className="mt-1 text-sm text-cream/60">
                      Thank you, {form.name || "there"}. We'll be in touch within two working days.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  exit={{ opacity: 0 }}
                  className="mt-8 grid gap-5 sm:grid-cols-2"
                >
                  {[
                    { k: "name" as const, label: "Full name", type: "text", req: true },
                    { k: "agency" as const, label: "Agency", type: "text", req: false },
                    { k: "email" as const, label: "Email", type: "email", req: true },
                    { k: "region" as const, label: "Region covered", type: "text", req: false },
                  ].map((f) => (
                    <label key={f.k} className="flex flex-col gap-2 text-sm">
                      <span className="text-cream/60">
                        {f.label}
                        {f.req && <span className="text-gold"> *</span>}
                      </span>
                      <input
                        type={f.type}
                        required={f.req}
                        value={form[f.k]}
                        onChange={set(f.k)}
                        className="rounded-xl border border-border bg-emerald-deep/60 px-4 py-3 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
                      />
                    </label>
                  ))}
                  <button type="submit" className="btn-gold group mt-2 sm:col-span-2">
                    Submit application
                    <ArrowRight size={17} />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
