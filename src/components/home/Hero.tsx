import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroArt } from "./HeroArt";

export async function Hero() {
  const t = await getTranslations("Home.hero");
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-text">{t("eyebrow")}</p>
          <h1
            id="hero-title"
            className="mt-4 font-serif text-5xl font-medium leading-[1.05] tracking-tight text-text sm:text-6xl lg:text-7xl"
          >
            {t("title")}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{t("subtitle")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/plan" className="sm:px-7">
              {t("primaryCta")}
              <ArrowRight aria-hidden className="size-5 rtl:rotate-180" />
            </ButtonLink>
            <ButtonLink href="/explore" variant="secondary" className="sm:px-7">
              {t("secondaryCta")}
            </ButtonLink>
          </div>
          <p className="mt-5 text-sm text-muted">{t("reassurance")}</p>
        </div>
        <div className="relative aspect-[6/5] w-full overflow-hidden rounded-[1.75rem] sm:aspect-[4/3] lg:aspect-[6/5]">
          <HeroArt className="absolute inset-0 h-full w-full" />
        </div>
      </Container>
    </section>
  );
}
