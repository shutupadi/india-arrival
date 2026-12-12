import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

export function FeatureCard({
  icon: Icon,
  title,
  body,
  href,
  cta,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="flex h-full flex-col">
      <Icon aria-hidden className="size-7 text-brand" />
      <h3 className="mt-4 text-xl font-semibold text-text">{title}</h3>
      <p className="mt-2 flex-1 text-muted">{body}</p>
      <Link
        href={href}
        className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start font-medium text-brand hover:underline underline-offset-4"
      >
        {cta}
        <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
      </Link>
    </div>
  );
}
