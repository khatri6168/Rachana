/**
 * Rachana Construction Co. logo.
 *
 * Mark: a cable-stayed bridge — A-pylon with fan cables over a deck —
 * the same structure animated in the home hero. Gold badge, ink linework.
 */

type MarkProps = {
  className?: string;
  /** "badge" = gold rounded square; "outline" = transparent with gold linework */
  variant?: "badge" | "outline";
};

export function LogoMark({ className = "h-11 w-11", variant = "badge" }: MarkProps) {
  const line = variant === "badge" ? "#0a0e13" : "#f5a623";
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      {variant === "badge" && <rect width="64" height="64" rx="15" fill="#f5a623" />}
      <g stroke={line} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        {/* Deck */}
        <path d="M7 41h50" />
        {/* A-pylon */}
        <path d="M25.5 41L31 13h2l5.5 28" />
        <path d="M28.4 30.5h7.2" />
        {/* Cable fan */}
        <path d="M32 17L14 39.5" strokeWidth="2.6" />
        <path d="M32 17L22 40" strokeWidth="2.6" />
        <path d="M32 17l10 23" strokeWidth="2.6" />
        <path d="M32 17l18 22.5" strokeWidth="2.6" />
        {/* Piers */}
        <path d="M15 41v7M49 41v7" />
        {/* Water */}
        <path d="M24 53h16" strokeWidth="2.6" />
      </g>
    </svg>
  );
}

type LogoProps = {
  /** Wordmark colours for dark backgrounds (default) or light */
  onLight?: boolean;
  markClassName?: string;
  className?: string;
};

export default function Logo({ onLight = false, markClassName = "h-11 w-11", className = "" }: LogoProps) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className={markClassName} />
      <span className="leading-tight">
        <span
          className={`font-display block text-[17px] font-bold tracking-wide ${onLight ? "text-ink" : "text-white"}`}
        >
          RACHANA
        </span>
        <span
          className={`block text-[10px] font-semibold uppercase tracking-[0.26em] ${
            onLight ? "text-slate-500" : "text-slate-400"
          }`}
        >
          Construction Co.
        </span>
      </span>
    </span>
  );
}
