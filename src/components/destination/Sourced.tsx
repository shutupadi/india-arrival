import type { SourcedText, Source } from "@/content/schema";

/** Text followed by numbered links to its sources at the bottom of the page. */
export function Sourced({ value, sources, className }: { value: SourcedText; sources: Source[]; className?: string }) {
  return (
    <p className={className} lang="en">
      {value.text}
      {value.sourceIds.map((id) => {
        const n = sources.findIndex((s) => s.id === id) + 1;
        return (
          <sup key={id} className="ms-0.5">
            <a href={`#source-${id}`} className="rounded px-0.5 text-xs font-medium text-brand hover:underline" aria-label={`Source ${n}`}>
              [{n}]
            </a>
          </sup>
        );
      })}
    </p>
  );
}
