import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { Photo } from "@/content/schema";
import { cn } from "@/lib/cn";

/** Shows a licensed photo with its credit, or a calm placeholder until one is supplied. */
export function PhotoSlot({
  photo,
  pendingLabel,
  creditLabel,
  className,
  priority,
}: {
  photo?: Photo;
  pendingLabel: string;
  creditLabel?: string;
  className?: string;
  priority?: boolean;
}) {
  if (!photo) {
    return (
      <div
        className={cn("flex items-center justify-center border border-dashed border-border bg-surface/60 text-muted", className)}
        data-testid="photo-pending"
      >
        <span className="flex flex-col items-center gap-2 text-sm">
          <ImageIcon aria-hidden className="size-6" />
          {pendingLabel}
        </span>
      </div>
    );
  }
  return (
    <figure className={cn("relative overflow-hidden", className)}>
      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 1100px, 100vw" className="object-cover" priority={priority} />
      {creditLabel && (
        <figcaption className="absolute bottom-2 end-2 rounded bg-black/55 px-2 py-0.5 text-xs text-white">{creditLabel}</figcaption>
      )}
    </figure>
  );
}
