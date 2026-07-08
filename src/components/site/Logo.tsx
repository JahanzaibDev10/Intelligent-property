import { Link } from "@tanstack/react-router";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="The Latest Homes home">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gold/40 bg-emerald-deep/60 transition-colors group-hover:border-gold">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 11.2 12 4l8 7.2"
            stroke="var(--color-gold)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9"
            stroke="var(--color-cream)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[0.95rem] font-medium tracking-[0.28em] text-cream">
            THE LATEST HOMES
          </span>
          <span className="mt-1 text-[0.55rem] font-semibold tracking-[0.42em] text-gold/80">
            PROPERTY BUREAU
          </span>
        </span>
      )}
    </Link>
  );
}
