import { BookButton } from "@/components/book-modal";
import { LocaleSwitch } from "@/components/locale-switch";
import { clinic, services } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Link from "next/link";

export function Footer({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  const explore = [
    [t.nav.services, "/services"],
    [t.nav.pricing, "/pricing"],
    [t.nav.first, "/first-visit"],
    [t.nav.team, "/team"],
    [t.nav.contact, "/contact"],
    [t.footer.find, "/find"],
  ] as const;
  const legal = [
    [t.footer.privacy, "/policies/privacy"],
    [t.footer.booking, "/policies/booking"],
    [t.footer.terms, "/policies/terms"],
    [t.footer.access, "/policies/accessibility"],
  ] as const;

  return (
    <footer className="site-footer">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="logo">MED YOU SPA</p>
          <p className="mt-4 max-w-xs text-sm leading-6 text-warm">{t.footer.blurb}</p>
          <p className="mt-6 text-sm leading-6">{clinic.address}</p>
          <p className="mt-2 text-sm">{clinic.hours[locale]}</p>
          <p className="mt-4 text-sm">
            <a href={clinic.phoneHref}>{clinic.phone}</a>
          </p>
          <p className="mt-1 text-sm">
            <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow">{t.nav.services}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={href(locale, `/services/${service.slug}`)}>{service.name[locale]}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow">{t.footer.explore}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {explore.map(([label, path]) => (
              <li key={path}>
                <Link href={href(locale, path)}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow">{t.footer.legal}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {legal.map(([label, path]) => (
              <li key={path}>
                <Link href={href(locale, path)}>{label}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <LocaleSwitch label={t.nav.language} />
          </div>
          <a href={clinic.instagram} className="mt-6 inline-block text-sm">
            Instagram
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-3 py-6 text-xs leading-5 text-warm">
          <p>{t.footer.disclaimer}</p>
          <p>
            © 2026 {clinic.legal}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  return (
    <div className="mobile-bar lg:hidden">
      <a href={clinic.phoneHref}>{t.nav.call}</a>
      <BookButton>{t.nav.book}</BookButton>
    </div>
  );
}
