import { ExternalLink as ExternalIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/cn";

export async function ExternalLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const t = await getTranslations("Common");
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex items-center gap-1 underline-offset-4 hover:underline", className)}
    >
      {children}
      <ExternalIcon aria-hidden className="size-3.5 shrink-0" />
      <span className="sr-only">{t("opensInNewTab")}</span>
    </a>
  );
}
