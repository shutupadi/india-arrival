import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getAllCoverage } from "@/i18n/coverage";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { LanguageSelector } from "./LanguageSelector";
import { CurrencySelector } from "./CurrencySelector";
import { MobileMenu } from "./MobileMenu";

export async function Header() {
  const t = await getTranslations("Nav");
  const coverage = getAllCoverage();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/75">
      <Container className="flex h-16 items-center gap-2">
        <Link href="/" className="me-auto flex min-h-11 items-center rounded-lg lg:me-0" aria-label={`${t("home")}`}>
          <Logo />
        </Link>
        <nav aria-label={t("primaryLabel")} className="mx-auto hidden lg:block">
          <NavLinks />
        </nav>
        <div className="flex items-center gap-0.5">
          <div className="hidden sm:block">
            <LanguageSelector coverage={coverage} />
          </div>
          <div className="sm:hidden">
            <LanguageSelector coverage={coverage} compact />
          </div>
          <div className="hidden lg:block">
            <CurrencySelector />
          </div>
          <Link
            href="/trips"
            className="hidden min-h-11 items-center rounded-lg px-3 text-[0.95rem] font-medium text-muted hover:text-text lg:flex"
          >
            {t("myTrips")}
          </Link>
          <Link
            href="/sign-in"
            className="ms-1 hidden min-h-10 items-center rounded-[var(--radius-control)] border border-border px-4 text-[0.95rem] font-medium text-text hover:border-brand hover:text-brand lg:flex"
          >
            {t("signIn")}
          </Link>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
