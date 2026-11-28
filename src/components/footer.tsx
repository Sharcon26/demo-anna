import { clinic } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Link from "next/link";

export function Footer({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  const links = [
    [t.nav.home, "/"],
    [t.nav.services, "/services"],
    [t.nav.pricing, "/pricing"],
    [t.nav.contact, "/contact"],
    [t.nav.book, "/book"],
  ] as const;
  const legal = [
    [t.footer.privacy, "/policies/privacy"],
    [t.footer.booking, "/policies/booking"],
    [t.footer.terms, "/policies/terms"],
    [t.footer.access, "/policies/accessibility"],
  ] as const;

  return (
    <footer className="site-footer border-t-2 border-terra">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <p className="text-[12px] uppercase tracking-[0.28em] text-mist">MED YOU SPA</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-mist">{t.footer.blurb}</p>
          <p className="mt-6 text-sm leading-6">{clinic.address}</p>
          <p className="mt-2 text-sm">
            <a href={clinic.phoneHref}>{clinic.phone}</a>
          </p>
          <p className="mt-1 text-sm">
            <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-mist">{t.footer.explore}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {links.map(([label, path]) => (
              <li key={path}>
                <Link href={href(locale, path)} className="hover:text-snake">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-mist">{t.footer.legal}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {legal.map(([label, path]) => (
              <li key={path}>
                <Link href={href(locale, path)}>{label}</Link>
              </li>
            ))}
          </ul>
          <a href={clinic.instagram} className="mt-6 inline-block text-sm text-mist">
            Instagram @medyouspa
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-6 text-xs leading-5 text-mist md:px-8">
          <p>{t.footer.disclaimer}</p>
          <p>
            2026 {clinic.legal}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  return (
    <div className="fixed inset-x-4 bottom-4 z-40 grid grid-cols-2 overflow-hidden rounded-full border border-line bg-ink shadow-[0_16px_40px_rgba(22,22,22,0.12)] md:hidden">
      <a href={clinic.phoneHref} className="px-4 py-3.5 text-center text-[11px] uppercase tracking-[0.16em]">
        {t.nav.call}
      </a>
      <Link href={href(locale, "/book")} className="bg-terra px-4 py-3.5 text-center text-[11px] uppercase tracking-[0.16em] text-white">
        {t.nav.book}
      </Link>
    </div>
  );
}
