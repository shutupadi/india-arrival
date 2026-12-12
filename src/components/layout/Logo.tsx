import { brand } from "@/config/brand";

/** Original mark: an arched window (jharokha) with a rising sun. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <rect width="32" height="32" rx="9" fill="var(--color-brand)" />
      <path
        d="M9 25V15.5C9 11.36 12.13 8 16 8s7 3.36 7 7.5V25"
        fill="none"
        stroke="var(--color-on-brand)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="19" r="3" fill="var(--color-accent)" />
      <path d="M7 25h18" stroke="var(--color-on-brand)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-8 shrink-0" />
      <span className="text-[1.05rem] font-semibold tracking-tight text-text">{brand.name}</span>
    </span>
  );
}
