import { getTranslations } from "next-intl/server";
import { ArrowUpRight, Briefcase, Compass, GraduationCap, HeartHandshake, Sparkles, Stethoscope, type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PRIMARY_PURPOSES, PURPOSES, type Purpose } from "@/config/purposes";
import { cn } from "@/lib/cn";

export const PURPOSE_ICONS: Record<Purpose, LucideIcon> = {
  vacation: Compass,
  medical: Stethoscope,
  education: GraduationCap,
  business: Briefcase,
  spirituality: Sparkles,
  family: HeartHandshake,
};

export async function PurposeGrid({ exclude, headingLevel = "h3" }: { exclude?: Purpose; headingLevel?: "h2" | "h3" }) {
  const t = await getTranslations("Purposes");
  const items = PURPOSES.filter((p) => p !== exclude);
  const Heading = headingLevel;
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => {
        const Icon = PURPOSE_ICONS[p];
        const primary = PRIMARY_PURPOSES.includes(p);
        return (
          <li key={p}>
            <Link
              href={`/purpose/${p}`}
              className={cn(
                "group flex h-full min-h-28 gap-4 rounded-[var(--radius-card)] border p-5 transition-colors",
                primary ? "border-border bg-surface hover:border-brand" : "border-transparent bg-bg-subtle hover:border-border",
              )}
              data-testid={`purpose-${p}`}
            >
              <span
                className={cn(
                  "flex size-12 shrink-0 items-center justify-center rounded-xl",
                  primary ? "bg-brand text-on-brand" : "bg-surface text-brand",
                )}
              >
                <Icon aria-hidden className="size-6" />
              </span>
              <span className="min-w-0 flex-1">
                <Heading className="flex items-start justify-between gap-2 text-lg font-semibold text-text">
                  {t(`${p}.title`)}
                  <ArrowUpRight
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-muted transition-colors group-hover:text-brand rtl:-scale-x-100"
                  />
                </Heading>
                <span className="mt-1 block text-[0.95rem] text-muted">{t(`${p}.short`)}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
