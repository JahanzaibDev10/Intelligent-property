import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, RevealItem } from "../Reveal";

export function FinalCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="waitlist"
      className="snap-section relative flex min-h-[100dvh] items-center overflow-hidden bg-ink section-pad-lg"
    >
      <div className="absolute left-1/2 top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.16),transparent_65%)] blur-3xl" />

      <div className="container-90 relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <RevealItem>
            <span className="eyebrow">Join the movement</span>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,6vw,5rem)] font-normal leading-[1] tracking-[-0.02em] text-gold text-balance">
              Be first through the door.
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 text-lg leading-relaxed text-cream/70">
              Join the waitlist for early access to the platform and the Founding Agent Programme.
            </p>
          </RevealItem>

          <RevealItem>
            <div className="mx-auto mt-10 max-w-md">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center justify-center gap-3 rounded-full border border-gold/40 bg-gold/10 px-6 py-4 text-cream"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-gold text-ink">
                      <Check size={16} />
                    </span>
                    You're on the list — we'll be in touch.
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-3 sm:flex-row"
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.co.uk"
                      className="w-full flex-1 rounded-full border border-border bg-card/60 px-6 py-4 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
                    />
                    <button type="submit" className="btn-gold group">
                      Request access
                      <ArrowRight size={17} />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
              <p className="mt-4 text-xs text-cream/40">
                No spam. Founding places are limited to 20 agents.
              </p>
            </div>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
