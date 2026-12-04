import { BookButton } from "@/components/book-modal";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Link from "next/link";

export function VisitSheet({ locale }: { locale: Locale }) {
  const t = getCopy(locale);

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
            <p className="visit-sheet-price price" aria-label="$250">
              <span className="visit-sheet-currency" aria-hidden="true">
                $
              </span>
              <span className="visit-sheet-amount">250</span>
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

        <p className="visit-sheet-foot" data-reveal="">
          {t.first.sheetFoot}
        </p>
      </div>
    </section>
  );
}
