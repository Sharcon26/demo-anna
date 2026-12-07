"use client";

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

const treatments = tx("Treatments", "Процедуры", "Tratamientos");
const allTreatments = tx("All treatments", "Все процедуры", "Todos los tratamientos");

export function Header({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [seenPath, setSeenPath] = useState(pathname);
  const [menu, setMenu] = useState(false);
  const header = useRef<HTMLElement>(null);
  const nav = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const sheetId = useId();

  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
    setMenu(false);
  }

  const links = [
    [t.nav.pricing, "/pricing"],
    [t.nav.first, "/first-visit"],
    [t.nav.team, "/team"],
    [t.nav.contact, "/contact"],
  ] as const;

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
      if (open && !header.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, menu]);

  return (
    <header ref={header} className="site-header day-header" onBlur={(event) => {
      if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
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
              {treatments[locale]}<ChevronDown aria-hidden="true" size={13} />
            </button>
            <div className="day-mega" id={menuId} hidden={!menu}>
              <div className="wrap">
                <Link href={href(locale, "/services")} className="day-inline" onClick={() => setMenu(false)}>
                  {allTreatments[locale]}<ArrowUpRight aria-hidden="true" size={15} />
                </Link>
                <div className="day-mega-grid">
                  {treatmentGroups.map((group) => (
                    <div key={group.id}>
                      <Link className="day-mega-heading" href={href(locale, `/services?group=${group.id}`)} onClick={() => setMenu(false)}>
                        {group.title[locale]}<ArrowUpRight aria-hidden="true" size={14} />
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
      <div className="day-nav-sheet" id={sheetId} hidden={!open}>
        <nav className="wrap day-nav-sheet-inner" aria-label={t.nav.menu}>
          <Link className="display" href={href(locale, "/services")} onClick={() => setOpen(false)}>{treatments[locale]}</Link>
          <ul className="day-sheet-groups">
            {treatmentGroups.map((group) => (
              <li key={group.id}>
                <Link href={href(locale, `/services?group=${group.id}`)} onClick={() => setOpen(false)}>{group.title[locale]}</Link>
              </li>
            ))}
          </ul>
          {links.map(([label, path]) => (
            <Link key={path} href={href(locale, path)} className="display" onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
