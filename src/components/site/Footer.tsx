import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Linkedin, Phone, Mail } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="snap-section border-t border-border bg-ink">
      <div className="container-90 section-pad">
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/60 md:mt-6">
              The UK's property intelligence platform. Live market signals, smarter search and
              agent-grade tools — reshaping how Britain moves house.
            </p>
            <div className="mt-5 flex gap-3 md:mt-6">
              {[
                { Icon: Instagram, label: "Instagram", href: "https://instagram.com" },
                { Icon: Facebook, label: "Facebook", href: "https://facebook.com" },
                { Icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border text-cream/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="eyebrow">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/70 md:mt-5">
              <li>
                <Link to="/" className="link-hover">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/programme" className="link-hover">
                  The Programme
                </Link>
              </li>
              <li>
                <Link to="/programme" className="link-hover">
                  Founding Agents
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/70 md:mt-5">
              <li>
                <a href="tel:+441234567890" className="link-hover flex items-center gap-3">
                  <Phone size={15} className="shrink-0 text-gold" /> +44 (0) 1234 567 890
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@thelatesthomes.co.uk"
                  className="link-hover flex items-center gap-3"
                >
                  <Mail size={15} className="shrink-0 text-gold" /> hello@thelatesthomes.co.uk
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 h-px w-full gold-divider opacity-40 md:mt-12" />

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-center text-xs text-cream/50 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} The Latest Homes · Founded by Patrick Kneath</p>
          <p>
            This website is powered by{" "}
            <a
              href="https://theinnovations.tech/"
              target="_blank"
              rel="noreferrer"
              className="link-hover font-semibold text-gold"
            >
              The Innovations
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
