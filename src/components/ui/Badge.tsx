import { cn } from "@/lib/cn";

type Tone = "neutral" | "brand" | "accent";
const tones: Record<Tone, string> = {
  neutral: "bg-bg-subtle text-muted",
  brand: "bg-brand-soft text-brand",
  accent: "bg-accent-soft text-accent-text",
};

export function Badge({ tone = "neutral", className, children }: { tone?: Tone; className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", tones[tone], className)}>
      {children}
    </span>
  );
}
