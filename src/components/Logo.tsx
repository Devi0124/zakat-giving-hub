export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-xl font-semibold ${className}`}>
      <svg viewBox="0 0 64 64" className="size-8 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="14" className="fill-primary" />
        <g fill="none" strokeWidth="4" strokeLinejoin="round" className="stroke-gold">
          <rect x="18" y="18" width="28" height="28" />
          <rect x="18" y="18" width="28" height="28" transform="rotate(45 32 32)" />
        </g>
        <circle cx="32" cy="32" r="5" className="fill-gold" />
      </svg>
      ZakatKu
    </span>
  );
}
