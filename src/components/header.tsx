"use client";

import { BookButton } from "@/components/book-modal";
import { LocaleSwitch } from "@/components/locale-switch";
import { Logo } from "@/components/logo";
import { clinic } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import { Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Header({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [seenPath, setSeenPath] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);

  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  const links = [
    [t.nav.services, "/services"],
    [t.nav.first, "/first-visit"],
    [t.nav.team, "/team"],
    [t.nav.contact, "/contact"],
  ] as const;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a href="#content" className="skip">
        {t.nav.skip}
      </a>
      <div className="wrap flex h-full w-full items-center gap-6">
        <Logo locale={locale} />
        <nav className="desktop-nav ml-4 flex items-center gap-6" aria-label="Primary">
          {links.map(([label, path]) => {
            const target = href(locale, path);
            const currentPage = pathname === target || pathname.startsWith(`${target}/`);
            return (
              <Link key={path} href={target} className="nav-link" aria-current={currentPage ? "page" : undefined}>
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="desktop-tools ml-auto flex items-center gap-6">
          <LocaleSwitch label={t.nav.language} />
          <a href={clinic.phoneHref} className="header-phone">
            {clinic.phone}
          </a>
          <BookButton className="btn header-book">{t.nav.book}</BookButton>
        </div>
        <div className="header-mobile-actions ml-auto lg:hidden">
          <a href={clinic.phoneHref} className="header-call" aria-label={t.nav.call}>
            <Phone aria-hidden="true" size={19} strokeWidth={1.75} />
          </a>
          <button
            type="button"
            className="burger"
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((value) => !value)}
          >
            <span className={open ? "is-open" : undefined} />
          </button>
        </div>
      </div>
      {open ? (
        <div className="nav-sheet lg:hidden">
          <div className="wrap nav-sheet-inner">
            <nav className="nav-sheet-links" aria-label="Primary">
              {links.map(([label, path]) => (
                <Link
                  key={path}
                  href={href(locale, path)}
                  className="display"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="nav-sheet-foot">
              <a
                href={clinic.phoneHref}
                className="nav-sheet-phone"
                onClick={() => setOpen(false)}
              >
                {clinic.phone}
              </a>
              <div className="nav-sheet-lang">
                <p className="nav-sheet-lang-label">{t.nav.language}</p>
                <LocaleSwitch label={t.nav.language} variant="sheet" />
              </div>
              <BookButton className="btn nav-sheet-book" onOpen={() => setOpen(false)}>
                {t.nav.book}
              </BookButton>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
