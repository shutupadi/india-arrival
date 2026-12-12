import { getFormatter, getTranslations } from "next-intl/server";
import { BadgeCheck } from "lucide-react";
import { OFFICIAL_RESOURCES, type OfficialResourceId } from "@/config/official-resources";
import { ExternalLink } from "./ExternalLink";

export async function OfficialResourceList({ ids }: { ids: OfficialResourceId[] }) {
  const t = await getTranslations();
  const format = await getFormatter();
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface">
      {ids.map((id) => {
        const r = OFFICIAL_RESOURCES[id];
        return (
          <li key={id} className="flex gap-4 p-5">
            <BadgeCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" />
            <div className="min-w-0">
              <ExternalLink href={r.url} className="font-medium text-brand">
                {t(`Resources.${id}.title`)}
              </ExternalLink>
              <p className="mt-1 text-sm text-muted">{t(`Resources.${id}.description`)}</p>
              <p className="mt-2 text-xs text-muted">
                {t("Common.source", { publisher: r.publisher })} ·{" "}
                {t("Common.lastVerified", { date: format.dateTime(new Date(r.lastVerified), { dateStyle: "medium" }) })}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
