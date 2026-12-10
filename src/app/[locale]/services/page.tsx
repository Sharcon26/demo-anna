import { BookButton } from "@/components/book-modal";
import { ServicesCatalog } from "@/components/services-catalog";
import { getService, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, isLocale, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const catalogTitle = tx("Treatments", "Процедуры", "Tratamientos");
const catalogLead = tx(
  "Open a treatment for the details.",
  "Откройте процедуру, чтобы увидеть детали.",
  "Abre un tratamiento para ver los detalles.",
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMeta(locale, "/services", catalogTitle[locale], catalogLead[locale]);
}

export default async function ServicesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ group?: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const { group } = await searchParams;
  const t = getCopy(raw);
  const consult = getService("consultation");

  return (
    <main className="day-services">
      <header className="wrap day-services-head">
        <p className="day-label">{t.services.kicker}</p>
        <div className="day-services-intro">
          <h1 className="display">{catalogTitle[raw]}</h1>
          <div className="day-services-lead">
            <p>{catalogLead[raw]}</p>
            <Link href={href(raw, "/pricing")} className="day-inline">
              {t.nav.pricing}
            </Link>
          </div>
        </div>
      </header>

      <ServicesCatalog locale={raw} group={group} />

      <section className="day-services-close">
        <div className="wrap day-services-close-grid">
          <div>
            <p className="day-label">{t.services.closeKicker}</p>
            <h2 className="display">{t.services.closeTitle}</h2>
            <p>{t.services.closeBody}</p>
          </div>
          <div className="day-services-close-actions">
            {consult ? (
              <p className="day-services-fee">
                <span>{consult.price}</span>
                <small>{consult.unit[raw]}</small>
              </p>
            ) : null}
            <BookButton service="consultation" className="day-services-book">
              {t.nav.book}
            </BookButton>
            <Link href={href(raw, "/find")} className="day-inline">
              {t.services.findCta}
            </Link>
            <Link href={href(raw, "/first-visit")} className="day-inline">
              {t.nav.first}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
