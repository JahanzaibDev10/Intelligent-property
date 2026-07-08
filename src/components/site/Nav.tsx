import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { label: "Platform", to: "/", hash: "platform" },
  { label: "For Agents", to: "/", hash: "paths" },
  { label: "Momentum", to: "/", hash: "momentum" },
  { label: "The Programme", to: "/programme", hash: undefined },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".snap-root") ?? window;
    const target = root === window ? window : (root as HTMLElement);
    const onScroll = () => {
      const y = target === window ? window.scrollY : (target as HTMLElement).scrollTop;
      setScrolled(y > 40);
    };
    target.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => target.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border bg-ink/85 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(0,0,0,0.45)]"
          : "border-b border-transparent"
      }`}
    >
      <div className="container-90 flex h-[4.5rem] items-center justify-between md:h-20">
        <Logo />

        <nav className="hidden items-center gap-8 lg:gap-9 md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="link-hover text-[0.8rem] font-medium tracking-wide text-cream/70"
            >
              {l.label}
            </Link>
          ))}
          <Link to="/programme" className="btn-gold px-5 py-2.5 text-[0.8rem]">
            Founding Agent
          </Link>
        </nav>

        <button
          className="grid h-11 w-11 place-items-center rounded-lg border border-border text-cream transition-colors hover:border-gold hover:text-gold md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <nav className="container-90 flex flex-col gap-1 py-4">
              {links.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3.5 text-cream/80 transition-colors hover:bg-secondary hover:text-gold"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/programme"
                onClick={() => setOpen(false)}
                className="btn-gold mt-2 justify-center py-3.5"
              >
                Apply as a Founding Agent
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
