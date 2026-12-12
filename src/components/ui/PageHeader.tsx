import { Container } from "./Container";

export function PageHeader({ title, subtitle, eyebrow }: { title: string; subtitle?: string; eyebrow?: React.ReactNode }) {
  return (
    <header className="border-b border-border bg-bg-subtle">
      <Container className="py-12 sm:py-16">
        {eyebrow ? <div className="mb-3">{eyebrow}</div> : null}
        <h1 className="font-serif text-4xl font-medium tracking-tight text-text sm:text-5xl">{title}</h1>
        {subtitle ? <p className="mt-4 max-w-2xl text-lg text-muted">{subtitle}</p> : null}
      </Container>
    </header>
  );
}
