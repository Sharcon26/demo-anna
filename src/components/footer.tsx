import { ClinicAddress } from "@/components/clinic-address";
import { LocaleSwitch } from "@/components/locale-switch";
import { Logo } from "@/components/logo";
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
          <Logo locale={locale} variant="footer" />
          <div className="footer-brand-copy">
            <address className="footer-address">
              <ClinicAddress stacked={false} />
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
                <Instagram aria-hidden="true" size={15} strokeWidth={1.75} />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-nav footer-nav--explore">
          <p className="footer-nav-label">{t.footer.explore}</p>
          <ul>
            {explore.map(([label, path]) => (
              <li key={path}>
                <Link href={href(locale, path)}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-nav footer-nav--legal">
          <p className="footer-nav-label">{t.footer.legal}</p>
          <ul>
            {legal.map(([label, path]) => (
              <li key={path}>
                <Link href={href(locale, path)}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="wrap footer-bottom-inner">
          <p className="footer-disclaimer">{t.footer.disclaimer}</p>
          <div className="footer-bottom-row">
            <div className="footer-bottom-legal">
              <p className="footer-copy">
                © 2026 {clinic.legal}. {t.footer.rights}
              </p>
              <p className="footer-powered">
                {t.footer.poweredBy}{" "}
                <a
                  href="https://sharconai.com/"
                  className="footer-powered-brand"
                  target="_blank"
                  rel="noreferrer"
                >
                  Sharcon
                </a>
              </p>
            </div>
            <div className="footer-locale">
              <LocaleSwitch label={t.nav.language} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

