import { getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";

/** Simple text page driven entirely by a messages namespace. */
export async function InfoPage({
  namespace,
  paragraphs = [],
  points = [],
  footnote,
}: {
  namespace: string;
  paragraphs?: string[];
  points?: string[];
  footnote?: string;
}) {
  const t = await getTranslations(namespace);
  return (
    <>
      <PageHeader title={t("title")} subtitle={t.has("intro") ? t("intro") : undefined} />
      <Container className="max-w-3xl py-12">
        {paragraphs.map((p) => (
          <p key={p} className="mb-5 text-lg leading-relaxed text-text">
            {t(p)}
          </p>
        ))}
        {points.length > 0 && (
          <ul className="space-y-4">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-lg text-text">
                <Check aria-hidden className="mt-1 size-5 shrink-0 text-brand" />
                <span>{t(`points.${p}`)}</span>
              </li>
            ))}
          </ul>
        )}
        {footnote && <p className="mt-8 text-sm text-muted">{t(footnote)}</p>}
      </Container>
    </>
  );
}
