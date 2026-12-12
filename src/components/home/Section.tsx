import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

export function Section({
  id,
  title,
  subtitle,
  tone = "default",
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  tone?: "default" | "subtle";
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-title`} className={cn("py-14 sm:py-20", tone === "subtle" && "bg-bg-subtle")}>
      <Container>
        <h2 id={`${id}-title`} className="font-serif text-3xl font-medium tracking-tight text-text sm:text-4xl">
          {title}
        </h2>
        {subtitle && <p className="mt-3 max-w-2xl text-lg text-muted">{subtitle}</p>}
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}
