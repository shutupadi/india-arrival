import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <Container className="py-24 text-center">
      <h1 className="font-serif text-4xl font-medium">{t("title")}</h1>
      <p className="mt-4 text-lg text-muted">{t("body")}</p>
      <ButtonLink href="/" className="mt-8">
        {t("cta")}
      </ButtonLink>
    </Container>
  );
}
