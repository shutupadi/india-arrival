"use client";

import { useTranslations } from "next-intl";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { toggleSavedPlace, useSavedPlaces } from "@/lib/preferences/saved-places";
import { cn } from "@/lib/cn";

export function SaveButton({ id, name, destination, size = "md" }: { id: string; name: string; destination: string; size?: "sm" | "md" }) {
  const t = useTranslations("Destination");
  const saved = useSavedPlaces().some((p) => p.id === id);
  const Icon = saved ? BookmarkCheck : Bookmark;
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => toggleSavedPlace({ id, name, destination })}
      className={cn(
        "inline-flex items-center gap-2 rounded-[var(--radius-control)] border font-medium transition-colors",
        size === "md" ? "min-h-12 px-5" : "min-h-11 px-4 text-sm",
        saved ? "border-brand bg-brand-soft text-brand" : "border-border bg-surface text-text hover:border-brand hover:text-brand",
      )}
      data-testid={`save-${id.replace("/", "-")}`}
    >
      <Icon aria-hidden className="size-4" />
      {saved ? t("saved") : t("save")}
      <span className="sr-only">: {name}</span>
    </button>
  );
}
