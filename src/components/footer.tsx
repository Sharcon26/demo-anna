import { BookButton } from "@/components/book-modal";
import { LocaleSwitch } from "@/components/locale-switch";
import { clinic } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import { Instagram } from "lucide-react";
import Link from "next/link";

export function Footer({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  const explore = [
    [t.nav.services, "/services"],
    [t.nav.first, "/first-visit"],
    [t.nav.team, "/team"],
    [t.nav.contact, "/contact"],
  ] as const;
  const legal = [
    [t.footer.privacy, "/policies/privacy"],
    [t.footer.booking, "/policies/booking"],
    [t.footer.terms, "/policies/terms"],
    [t.footer.access, "/policies/accessibility"],
  ] as const;

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <p className="logo">MED YOU SPA</p>
          <address className="footer-address">
            <a href={clinic.maps} target="_blank" rel="noreferrer">
              <span>{clinic.street}</span>
              <span>{clinic.cityLine}</span>
            </a>
          </address>
          <p className="footer-hours">{clinic.hours[locale]}</p>
          <div className="footer-meta">
            <a href={clinic.phoneHref} className="footer-phone">
              {clinic.phone}
            </a>
            <a
              href={clinic.instagram}
              className="footer-social"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram aria-hidden="true" size={18} strokeWidth={1.75} />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        <div className="footer-nav">
          <p className="eyebrow">{t.footer.explore}</p>
          <ul>
            {explore.map(([label, path]) => (
              <li key={path}>
                <Link href={href(locale, path)}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-nav">
          <p className="eyebrow">{t.footer.legal}</p>
          <ul>
            {legal.map(([label, path]) => (
              <li key={path}>
                <Link href={href(locale, path)}>{label}</Link>
              </li>
            ))}
          </ul>
          <div className="footer-locale">
            <LocaleSwitch label={t.nav.language} />
          </div>
        </div>
      </div>
      <div className="footer-bottom border-t border-line">
        <div className="wrap footer-bottom-inner">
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
