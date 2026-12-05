import { BookButton } from "@/components/book-modal";
import { consultationPrice, consultationUnit } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Link from "next/link";

export function VisitSheet({ locale, variant = "home" }: { locale: Locale; variant?: "home" | "first-visit" }) {
  const t = getCopy(locale);
  const firstVisit = variant === "first-visit";
  const reveal = firstVisit ? undefined : "";

  return (
    <section className={`visit-sheet${firstVisit ? " is-first-visit" : ""}`} aria-labelledby="visit-sheet-title">
      {!firstVisit && <div className="visit-sheet-wash" aria-hidden="true" />}
      <div className="wrap visit-sheet-inner">
        <header className="visit-sheet-head" data-reveal={reveal}>
          <h2 id="visit-sheet-title" className={firstVisit ? "display visit-sheet-heading" : "visit-sheet-kicker"}>
            {firstVisit ? t.first.sheetTitle : t.first.sheetKicker}
          </h2>
        </header>

        <ul className="visit-sheet-layout">
          <li className="visit-sheet-step" data-reveal={reveal} data-reveal-delay="1">
            {firstVisit ? (
              <>
                <h3 className="visit-sheet-title">{t.first.feeLabel}</h3>
                <p className="svc-card-price visit-sheet-rate">
                  <span className="price">{consultationPrice}</span>
                  <small>{consultationUnit[locale]}</small>
                </p>
              </>
            ) : (
              <>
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
              </>
            )}
            <p className="visit-sheet-copy">{firstVisit ? t.first.creditNote : t.first.feeNote}</p>
            {!firstVisit && <div className="visit-sheet-spacer" aria-hidden="true" />}
            <BookButton service={firstVisit ? "consultation" : undefined} className="btn visit-sheet-btn">
              {firstVisit ? t.first.request : t.nav.book}
            </BookButton>
          </li>

          <li className="visit-sheet-step" data-reveal={reveal} data-reveal-delay="2">
            {!firstVisit && (
              <p className="visit-sheet-label">
                <span>02</span>
                <span aria-hidden="true">/</span>
                <span>{t.first.prepareLabel}</span>
              </p>
            )}
            <h3 className="visit-sheet-title">{firstVisit ? t.first.prepareTitle : t.first.prepare}</h3>
            <ul className="visit-sheet-list">
              {(firstVisit ? t.first.checklist : t.first.prepareItems).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>

          {!firstVisit && (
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
          )}
        </ul>

        {!firstVisit && <p className="visit-sheet-foot" data-reveal="">{t.first.sheetFoot}</p>}
      </div>
    </section>
  );
}
