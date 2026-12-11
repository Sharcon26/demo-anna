"use client";

import { Amp } from "@/components/amp";
import { BookButton } from "@/components/book-modal";
import { LocaleSwitch } from "@/components/locale-switch";
import { Logo } from "@/components/logo";
import { getService, treatmentGroups, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

const allTreatments = tx("All treatments & prices", "Все процедуры и цены", "Todos los tratamientos y precios");

export function Header({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [seenPath, setSeenPath] = useState(pathname);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const home = pathname === href(locale);
  const header = useRef<HTMLElement>(null);
  const nav = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const sheetId = useId();

  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
    setMenu(false);
  }

  const links = [
    [t.nav.first, "/first-visit"],
    [t.nav.team, "/team"],
    [t.nav.contact, "/contact"],
  ] as const;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open && !menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (menu) {
        setMenu(false);
        trigger.current?.focus();
      } else {
        setOpen(false);
        burger.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (menu && !nav.current?.contains(event.target as Node)) setMenu(false);
      if (open && !header.current?.contains(event.target as Node) && !sheet.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, menu]);

  return (
    <>
    <header ref={header} className={`site-header day-header${home ? " day-header--home" : ""}${scrolled || open || menu ? " is-scrolled" : ""}`} onBlur={(event) => {
      const next = event.relatedTarget;
      if (open && !event.currentTarget.contains(next as Node) && !sheet.current?.contains(next as Node)) setOpen(false);
    }}>
      <a href="#content" className="skip">{t.nav.skip}</a>
      <div className="wrap day-header-inner">
        <Logo locale={locale} />
        <nav className="day-desktop-nav" aria-label={t.nav.menu}>
          <div
            ref={nav}
            className="day-treatment-nav"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
            }}
          >
            <button type="button" className="nav-link day-nav-trigger"
              data-current={pathname.startsWith(href(locale, "/services")) || undefined}
              ref={trigger} aria-expanded={menu} aria-controls={menuId} onClick={() => setMenu(!menu)}
            >
              {/* The full label wraps in RU/ES between the desktop-nav breakpoint and 1200px; show the short one there. */}
              <span className="day-nav-long max-[1200px]:hidden">{t.nav.services}</span>
              <span className="day-nav-short hidden max-[1200px]:inline">{t.nav.servicesShort}</span>
              <ChevronDown aria-hidden="true" size={13} />
            </button>
            <div className="day-mega" id={menuId} hidden={!menu}>
              <div className="wrap">
                <Link href={href(locale, "/services")} className="day-inline" onClick={() => setMenu(false)}>
                  {allTreatments[locale]}<ArrowUpRight aria-hidden="true" size={15} />
                </Link>
                <div className="day-mega-grid">
                  {treatmentGroups.map((group) => (
                    <div key={group.id}>
                      <Link className="day-mega-heading" href={href(locale, `/services#${group.id}`)} onClick={() => setMenu(false)}>
                        <Amp>{group.title[locale]}</Amp><ArrowUpRight aria-hidden="true" size={14} />
                      </Link>
                      <ul>
                        {group.slugs.map((slug) => {
                          const service = getService(slug);
                          return service ? (
                            <li key={slug}>
                              <Link href={href(locale, `/services/${slug}`)} onClick={() => setMenu(false)}>{service.name[locale]}</Link>
                            </li>
                          ) : null;
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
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
        <div className="day-header-tools">
          <LocaleSwitch label={t.nav.language} />
          <BookButton className="btn day-book">
            <span className="day-book-full">{t.nav.book}</span>
            <span className="day-book-short">{t.nav.bookShort}</span>
            <ArrowUpRight className="day-book-arrow" aria-hidden="true" size={12} />
          </BookButton>
        </div>
        <div className="day-header-mobile">
          <button
            type="button"
            className="burger"
            ref={burger}
            aria-expanded={open}
            aria-controls={sheetId}
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((value) => !value)}
          >
            <span className={open ? "is-open" : undefined} />
          </button>
        </div>
      </div>
    </header>
    <div ref={sheet} className={`day-nav-sheet${open ? " is-open" : ""}`} id={sheetId} aria-hidden={!open} inert={!open}>
        <nav className="wrap day-nav-sheet-inner" aria-label={t.nav.menu}>
          <Link className="display day-sheet-link" style={{ "--i": 0 }} href={href(locale, "/services")} onClick={() => setOpen(false)}>{t.nav.services}</Link>
          <ul className="day-sheet-groups day-sheet-link" style={{ "--i": 1 }}>
            {treatmentGroups.map((group) => (
              <li key={group.id}>
                <Link href={href(locale, `/services#${group.id}`)} onClick={() => setOpen(false)}>{group.title[locale]}</Link>
              </li>
            ))}
          </ul>
          {links.map(([label, path], index) => {
            const target = href(locale, path);
            const currentPage = pathname === target || pathname.startsWith(`${target}/`);
            return (
              <Link key={path} href={target} className="display day-sheet-link" style={{ "--i": index + 2 }} aria-current={currentPage ? "page" : undefined} onClick={() => setOpen(false)}>
                {label}
              </Link>
            );
          })}
          <div className="day-sheet-foot day-sheet-link" style={{ "--i": links.length + 2 }}>
            <LocaleSwitch label={t.nav.language} variant="sheet" />
          </div>
        </nav>
    </div>
    </>
  );
}
