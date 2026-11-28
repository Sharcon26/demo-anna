"use client";

import { Logo } from "@/components/logo";
import { getCopy } from "@/lib/copy";
import { href, localeFromPath, switchLocale, type Locale } from "@/lib/locale";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const locales: Locale[] = ["en", "ru", "es"];

export function Header({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const current = localeFromPath(pathname);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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

  function setMode(next: "light" | "dark") {
    if (next === "dark") document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    localStorage.setItem("mys-theme", next);
    setTheme(next);
  }

  const links = [
    [t.nav.home ?? "Home", "/"],
    [t.nav.services, "/services"],
    [t.nav.pricing, "/pricing"],
    [t.nav.contact, "/contact"],
  ] as const;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="site-bar flex h-[4.25rem] items-center gap-2 px-4 md:px-8">
        <Logo locale={locale} />
        <nav className="ml-8 hidden items-center gap-6 md:flex" aria-label="Primary">
          {links.map(([label, path]) => {
            const target = href(locale, path);
            const currentPage = path === "/" ? pathname === target : pathname === target || pathname.startsWith(`${target}/`);
            return (
              <Link key={path} href={target} className="nav-link" aria-current={currentPage ? "page" : undefined}>
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <select
            className="lang hidden md:block"
            value={current}
            aria-label={t.nav.language}
            onChange={(event) => router.push(switchLocale(pathname, event.target.value as Locale))}
          >
            {locales.map((item) => (
              <option key={item} value={item}>
                {item.toUpperCase()}
              </option>
            ))}
          </select>
          <button type="button" className="chip hidden md:inline-flex" onClick={() => setMode(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
          </button>
          <Link href={href(locale, "/book")} className="btn hidden md:inline-flex">
            {t.nav.book}
          </Link>
          <button
            type="button"
            className="burger md:hidden"
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((value) => !value)}
          >
            <span className={open ? "is-open" : undefined} />
          </button>
        </div>
      </div>
      {open ? (
        <div className="nav-sheet site-bar fixed inset-x-0 top-[4.25rem] bottom-0 overflow-y-auto border-t px-6 py-8 md:hidden">
          <nav className="mx-auto flex max-w-[1440px] flex-col gap-3" aria-label="Primary">
            {links.map(([label, path]) => (
              <Link key={path} href={href(locale, path)} onClick={() => setOpen(false)} className="display text-4xl md:text-6xl">
                {label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col items-start gap-3 md:hidden">
            <select
              className="lang"
              value={current}
              aria-label={t.nav.language}
              onChange={(event) => router.push(switchLocale(pathname, event.target.value as Locale))}
            >
              {locales.map((item) => (
                <option key={item} value={item}>
                  {item.toUpperCase()}
                </option>
              ))}
            </select>
            <button type="button" className="chip" onClick={() => setMode(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
            </button>
            <Link href={href(locale, "/book")} className="btn" onClick={() => setOpen(false)}>
              {t.nav.book}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
