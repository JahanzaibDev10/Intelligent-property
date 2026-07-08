import { Link } from "@tanstack/react-router";
import { ArrowRight, MouseIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { HeroNodes } from "../HeroNodes";
import heroAerial from "@/assets/hero-aerial.jpg";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="snap-section relative flex min-h-[100dvh] w-full items-center overflow-hidden"
    >
      <div className="absolute inset-0 img-zoom">
        <img
          src={heroAerial}
          alt="Aerial view of a British town at dusk"
          width={1920}
          height={1200}
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-emerald-deep/70 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,transparent,var(--color-ink))]" />
      </div>

      <div className="absolute inset-0 hidden md:block">
        <HeroNodes />
      </div>
      <div className="absolute right-[-20%] top-[-10%] h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.28),transparent_70%)] blur-2xl md:hidden" />

      <div className="container-90 relative z-10 w-full py-24 md:py-28">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-4xl flex-col items-center justify-center text-center lg:max-w-5xl"
        >
          <motion.span
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow"
          >
            The UK's Property Intelligence Platform
          </motion.span>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-[clamp(2.4rem,6.5vw,5.75rem)] font-normal leading-[0.98] tracking-[-0.02em] text-cream text-balance text-shadow-deep md:mt-6"
          >
            Changing how Britain <span className="italic text-gold">moves house.</span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/70 md:mt-7 md:text-lg"
          >
            Live market intelligence, buyer–seller matching and agent-grade tools — in one platform
            built for how property actually works.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4"
          >
            <Link to="/" hash="platform" className="btn-gold group">
              Explore the Platform
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/programme" className="btn-outline">
              Join as a Founding Agent
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/50 md:bottom-8"
        aria-hidden="true"
      >
        <MouseIcon size={20} strokeWidth={1.4} />
        {!reduceMotion && (
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="text-[0.6rem] tracking-[0.3em]"
          >
            SCROLL
          </motion.div>
        )}
        {reduceMotion && <div className="text-[0.6rem] tracking-[0.3em]">SCROLL</div>}
      </motion.div>
    </section>
  );
}
