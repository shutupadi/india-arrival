import { getTranslations } from "next-intl/server";
import { ChevronDown } from "lucide-react";

const FAQ_KEYS = ["free", "account", "sources", "official", "languages"] as const;

export async function Faq() {
  const t = await getTranslations("Home.faq.items");
  return (
    <div className="divide-y divide-border rounded-[var(--radius-card)] border border-border bg-surface">
      {FAQ_KEYS.map((key) => (
        <details key={key} className="group px-5">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-start text-lg font-medium text-text [&::-webkit-details-marker]:hidden">
            {t(`${key}.q`)}
            <ChevronDown aria-hidden className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
          </summary>
          <p className="pb-5 text-muted">{t(`${key}.a`)}</p>
        </details>
      ))}
    </div>
  );
}
