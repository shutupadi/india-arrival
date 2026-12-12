"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { NavLinks } from "./NavLinks";
import { CurrencySelector } from "./CurrencySelector";

export function MobileMenu() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);

  // Close when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t("Common.closeMenu") : t("Common.openMenu")}
        onClick={() => setOpen((v) => !v)}
        className="flex size-11 items-center justify-center rounded-lg text-text"
        data-testid="mobile-menu-button"
      >
        {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
      </button>
      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t("Common.menu")}
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-border bg-bg px-5 pb-10 pt-4"
        >
          <nav aria-label={t("Nav.primaryLabel")}>
            <NavLinks orientation="vertical" onNavigate={close} />
          </nav>
          <div className="mt-4 flex flex-col gap-1 border-t border-border pt-4">
            <Link href="/trips" onClick={close} className="flex min-h-12 items-center rounded-lg px-3 text-lg font-medium text-text">
              {t("Nav.myTrips")}
            </Link>
            <Link href="/sign-in" onClick={close} className="flex min-h-12 items-center rounded-lg px-3 text-lg font-medium text-text">
              {t("Nav.signIn")}
            </Link>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-border px-3 pt-4">
            <span className="text-sm text-muted">{t("Currency.label")}</span>
            <CurrencySelector />
          </div>
        </div>
      )}
    </div>
  );
}
