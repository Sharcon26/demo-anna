import { ClinicAddress } from "@/components/clinic-address";
import { LocaleSwitch } from "@/components/locale-switch";
import { Logo } from "@/components/logo";
import { clinic, treatmentGroups } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Link from "next/link";

function InstagramMark() {
  return (
    <svg className="footer-instagram-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="footer-ig-a" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285aeb" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#footer-ig-a)" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" strokeWidth="1.7" />
      <circle cx="17.2" cy="6.8" r="1.15" fill="#fff" />
    </svg>
  );
}

function InstagramLine() {
  return (
    <svg className="footer-instagram-line" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="12" cy="12" r="3.7" fill="none" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="17.15" cy="6.85" r="0.85" fill="currentColor" />
    </svg>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  const explore = [
    [t.nav.services, "/services"],
    [t.nav.pricing, "/pricing"],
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
    <footer className="site-footer day-footer">
      <div className="wrap footer-grid" data-reveal="">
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
              >
                <InstagramMark />
                <InstagramLine />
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

        <div className="footer-nav">
          <p className="footer-nav-label">{t.nav.services}</p>
          <ul>
            {treatmentGroups.map((group) => (
              <li key={group.id}>
                <Link href={href(locale, `/services?group=${group.id}`)}>{group.title[locale]}</Link>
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

