"use client";

import { getService, treatmentGroups } from "@/lib/content";
import { localeFromPath, switchLocale, type Locale } from "@/lib/locale";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";

const options: { locale: Locale; label: string; short: string }[] = [
  { locale: "en", label: "English", short: "EN" },
  { locale: "ru", label: "Русский", short: "RU" },
  { locale: "es", label: "Español", short: "ES" },
];

export function LocaleSwitch({
  label,
  variant = "dropdown",
}: {
  label: string;
  variant?: "dropdown" | "sheet";
}) {
  const pathname = usePathname();
  const router = useRouter();
  const search = useSearchParams();
  const current = localeFromPath(pathname);
  const active = options.find((item) => item.locale === current) ?? options[0];
  const [open, setOpen] = useState(false);
  const [seenPath, setSeenPath] = useState(pathname);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const route = switchLocale(pathname, "en");
  const group = search.get("group");
  const service = search.get("service");
  const query = route === "/services" && treatmentGroups.some((item) => item.id === group)
    ? `?group=${group}`
    : route === "/book" && service && getService(service)
      ? `?service=${encodeURIComponent(service)}`
      : "";

  /** On the menu page, carry the section the reader is looking at (#laser) into the other language. */
  const keepHash = (event: ReactMouseEvent<HTMLAnchorElement>, target: string) => {
    const hash = window.location.hash;
    if (route !== "/services" || !/^#[\w-]+$/.test(hash)) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    router.push(`${target}${hash}`);
  };

  if (seenPath !== pathname) {
    setSeenPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open || variant === "sheet") return;

    const onPointer = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, variant]);

  if (variant === "sheet") {
    return (
      <div className="locale-sheet" role="group" aria-label={label}>
        <p className="nav-sheet-lang-label">{label}</p>
        <div className="locale-sheet-options">
          {options.map((item) => {
            const selected = item.locale === current;
            return (
              <Link
                key={item.locale}
                href={`${switchLocale(pathname, item.locale)}${query}`}
                hrefLang={item.locale === "es" ? "es-US" : item.locale === "en" ? "en-US" : "ru"}
                aria-current={selected ? "true" : undefined}
                className={`locale-sheet-link${selected ? " is-current" : ""}`}
                onClick={(event) => keepHash(event, `${switchLocale(pathname, item.locale)}${query}`)}
              >
                <span className="locale-sheet-code">{item.short}</span>
                <span className="locale-sheet-name">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className={`locale-switch${open ? " is-open" : ""}`} ref={root}>
      <button
        ref={button}
        type="button"
        className="locale-trigger"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{active.short}</span>
        <svg className="locale-chevron" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
          <path d="M2.5 4.25 6 7.75l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      </button>
      {open ? (
        <ul id={menuId} className="locale-menu" role="menu" aria-label={label}>
          {options.map((item) => {
            const selected = item.locale === current;
            return (
              <li key={item.locale} role="none">
                <Link
                  role="menuitem"
                  href={`${switchLocale(pathname, item.locale)}${query}`}
                  hrefLang={item.locale === "es" ? "es-US" : item.locale === "en" ? "en-US" : "ru"}
                  aria-current={selected ? "true" : undefined}
                  className={selected ? "is-current" : undefined}
                  onClick={(event) => {
                    setOpen(false);
                    keepHash(event, `${switchLocale(pathname, item.locale)}${query}`);
                  }}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
