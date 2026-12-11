import { consultationPrice, consultationUnit } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Link from "next/link";
import type { ReactNode } from "react";

/** The practical block on /first-visit: the consultation fee and what to bring. */
export function VisitSheet({
  locale,
  title,
}: {
  locale: Locale;
  /** Kept for existing callers; only the first-visit layout remains. */
  variant?: "first-visit";
  title?: ReactNode;
}) {
  const t = getCopy(locale);
  return (
    <section id="visit-practical" className="dl-visit-practical" aria-labelledby="visit-sheet-title">
      <div className="wrap">
        <h2 id="visit-sheet-title" className="display dl-section-title">{title ?? t.first.sheetTitle}</h2>
        <div className="dl-visit-leaves">
          <section>
            <h3 className="day-label">{t.first.feeLabel}</h3>
            <p className="dl-rate-value">
              <span className="dl-number">{consultationPrice}</span>
              <small>{consultationUnit[locale]}</small>
            </p>
            <p className="dl-copy">{t.first.creditNote}</p>
            <Link href={href(locale, "/services")} className="dl-link">{t.first.allPrices}</Link>
          </section>
          <section>
            <h3 className="day-label">{t.first.prepareTitle}</h3>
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
