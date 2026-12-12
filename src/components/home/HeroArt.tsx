/**
 * Original illustration (placeholder until licensed photography is sourced):
 * layered hills, a chhatri pavilion and a low sun, in brand colours.
 */
export function HeroArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 460" role="presentation" aria-hidden className={className} preserveAspectRatio="xMidYMid slice">
      <rect width="560" height="460" fill="var(--color-bg-subtle)" />
      <circle cx="400" cy="170" r="74" fill="var(--color-accent)" opacity="0.85" />
      <path d="M0 300 C 90 240 170 250 250 280 S 420 240 560 270 V460 H0Z" fill="var(--color-brand)" opacity="0.18" />
      <path d="M0 340 C 120 300 220 320 320 340 S 480 310 560 330 V460 H0Z" fill="var(--color-brand)" opacity="0.32" />
      {/* Chhatri: plinth, pillars, eave and dome */}
      <g fill="var(--color-brand)">
        <rect x="118" y="318" width="164" height="14" rx="3" />
        <rect x="132" y="304" width="136" height="14" rx="3" />
        <rect x="142" y="236" width="10" height="68" />
        <rect x="248" y="236" width="10" height="68" />
        <rect x="195" y="236" width="10" height="68" />
        <path d="M126 236 L274 236 L262 222 L138 222 Z" />
        <path d="M150 222 C 150 176 250 176 250 222 Z" />
        <rect x="197" y="160" width="6" height="24" rx="3" />
        <circle cx="200" cy="157" r="5" />
      </g>
      <path d="M0 380 C 140 350 260 372 380 380 S 520 362 560 368 V460 H0Z" fill="var(--color-brand)" />
      <path
        d="M40 410 h120 M220 424 h90 M380 404 h120"
        stroke="var(--color-bg-subtle)"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}
