import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { UserRound } from "lucide-react";
import type { Locale } from "@/i18n/locales";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";

export async function generateMetadata({ params }: PageProps<"/[locale]/sign-in">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "SignIn" });
  return buildMetadata({ locale: locale as Locale, path: "/sign-in", title: t("metaTitle"), noIndex: true });
}

export default async function SignInPage({ params }: PageProps<"/[locale]/sign-in">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <Container className="max-w-xl py-16 text-center">
      <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
        <UserRound aria-hidden className="size-7" />
      </span>
      <h1 className="mt-6 font-serif text-4xl font-medium tracking-tight text-text">{t("SignIn.title")}</h1>
      <Badge tone="accent" className="mt-4">
        {t("Common.phase", { phase: 6 })}
      </Badge>
      <p className="mt-5 text-lg text-muted">{t("SignIn.body")}</p>
      <ButtonLink href="/plan" className="mt-8">
        {t("SignIn.cta")}
      </ButtonLink>
    </Container>
  );
}
