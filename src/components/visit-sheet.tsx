import { BookButton } from "@/components/book-modal";
import { consultationPrice, consultationUnit } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Link from "next/link";

export function VisitSheet({ locale, variant = "home" }: { locale: Locale; variant?: "home" | "first-visit" }) {
  const t = getCopy(locale);
  if (variant === "first-visit") {
    return (
      <section id="visit-practical" className="dl-visit-practical" aria-labelledby="visit-sheet-title">
        <div className="wrap">
          <h2 id="visit-sheet-title" className="display dl-heading">{t.first.sheetTitle}</h2>
          <div className="dl-visit-leaves">
            <section>
              <h3 className="display dl-subheading">{t.first.feeLabel}</h3>
              <p className="dl-rate-value">
                <span className="dl-number">{consultationPrice}</span>
                <small>{consultationUnit[locale]}</small>
              </p>
              <p className="dl-copy">{t.first.creditNote}</p>
              <Link href={href(locale, "/pricing")} className="dl-link">{t.nav.pricing}</Link>
            </section>
            <section>
              <h3 className="display dl-subheading">{t.first.prepareTitle}</h3>
              <ul className="dl-bullets" role="list">
                {t.first.checklist.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Link href={href(locale, "/policies/booking")} className="dl-link">{t.first.policy}</Link>
            </section>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="visit-sheet" aria-labelledby="visit-sheet-title">
      <div className="visit-sheet-wash" aria-hidden="true" />
      <div className="wrap visit-sheet-inner">
        <header className="visit-sheet-head" data-reveal="">
          <h2 id="visit-sheet-title" className="visit-sheet-kicker">
            {t.first.sheetKicker}
          </h2>
        </header>

        <ul className="visit-sheet-layout">
          <li className="visit-sheet-step" data-reveal="" data-reveal-delay="1">
            <p className="visit-sheet-label">
              <span>01</span>
              <span aria-hidden="true">/</span>
              <span>{t.first.feeLabel}</span>
            </p>
            <p className="visit-sheet-price price">
              <span className="sr-only">{consultationPrice}</span>
              <span className="visit-sheet-currency" aria-hidden="true">$</span>
              <span className="visit-sheet-amount" aria-hidden="true">{consultationPrice.slice(1)}</span>
            </p>
            <p className="visit-sheet-copy">{t.first.feeNote}</p>
            <div className="visit-sheet-spacer" aria-hidden="true" />
            <BookButton className="btn visit-sheet-btn">{t.nav.book}</BookButton>
          </li>

          <li className="visit-sheet-step" data-reveal="" data-reveal-delay="2">
            <p className="visit-sheet-label">
              <span>02</span>
              <span aria-hidden="true">/</span>
              <span>{t.first.prepareLabel}</span>
            </p>
            <h3 className="visit-sheet-title">{t.first.prepare}</h3>
            <ul className="visit-sheet-list">
              {t.first.prepareItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>

          <li className="visit-sheet-step" data-reveal="" data-reveal-delay="3">
            <p className="visit-sheet-label">
              <span>03</span>
              <span aria-hidden="true">/</span>
              <span>{t.first.bookingLabel}</span>
            </p>
            <h3 className="visit-sheet-title">{t.first.cancel}</h3>
            <p className="visit-sheet-copy">{t.first.cancelBody}</p>
            <div className="visit-sheet-spacer" aria-hidden="true" />
            <Link href={href(locale, "/policies/booking")} className="feature-cta visit-sheet-link">
              {t.first.policy}
            </Link>
          </li>
        </ul>

        <p className="visit-sheet-foot" data-reveal="">{t.first.sheetFoot}</p>
      </div>
    </section>
  );
}
