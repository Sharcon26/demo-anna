"use client";

import { localeFromPath, switchLocale, type Locale } from "@/lib/locale";
import Link from "next/link";
import { usePathname } from "next/navigation";

const locales: Locale[] = ["en", "ru", "es"];

export function LocaleSwitch({ label }: { label: string }) {
  const pathname = usePathname();
  const current = localeFromPath(pathname);

  return (
    <nav className="locale-switch" aria-label={label}>
      {locales.map((locale) => (
        <Link
          key={locale}
          href={switchLocale(pathname, locale)}
          hrefLang={locale === "es" ? "es-US" : locale === "en" ? "en-US" : "ru"}
          aria-current={current === locale ? "page" : undefined}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
