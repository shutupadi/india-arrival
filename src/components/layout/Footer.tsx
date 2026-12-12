import { getTranslations } from "next-intl/server";
import { Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { brand } from "@/config/brand";
import { PURPOSES } from "@/config/purposes";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { PRIMARY_NAV } from "./nav-items";

export async function Footer() {
  const t = await getTranslations();
  const linkClass = "inline-flex min-h-9 items-center text-sm text-muted hover:text-text";
  return (
    <footer className="mt-auto border-t border-border bg-bg-subtle">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted">{t("Footer.tagline")}</p>
            <a href="tel:112" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-danger">
              <Phone aria-hidden className="size-4" />
              {t("Footer.emergency")}
            </a>
          </div>
          <nav aria-label={t("Footer.explore")}>
            <h2 className="text-sm font-semibold text-text">{t("Footer.explore")}</h2>
            <ul className="mt-3 space-y-1">
              {PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {t(`Nav.${item.key}`)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/trips" className={linkClass}>
                  {t("Nav.myTrips")}
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label={t("Footer.purposes")}>
            <h2 className="text-sm font-semibold text-text">{t("Footer.purposes")}</h2>
            <ul className="mt-3 space-y-1">
              {PURPOSES.map((p) => (
                <li key={p}>
                  <Link href={`/purpose/${p}`} className={linkClass}>
                    {t(`Purposes.${p}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t("Footer.company")}>
            <h2 className="text-sm font-semibold text-text">{t("Footer.company")}</h2>
            <ul className="mt-3 space-y-1">
              <li>
                <Link href="/about" className={linkClass}>
                  {t("Footer.about")}
                </Link>
              </li>
              <li>
                <Link href="/editorial-standards" className={linkClass}>
                  {t("Footer.editorial")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className={linkClass}>
                  {t("Footer.privacy")}
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className={linkClass}>
                  {t("Footer.accessibility")}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-xs text-muted">
          <p className="max-w-3xl">{t("Common.notOfficial")}</p>
          <p className="mt-2">{t("Footer.rights", { year: new Date().getFullYear(), brand: brand.name })}</p>
        </div>
      </Container>
    </footer>
  );
}
