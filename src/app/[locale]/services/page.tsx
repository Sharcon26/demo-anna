import { BookButton } from "@/components/book-modal";
import { ServicesCatalog } from "@/components/services-catalog";
import { getService, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, isLocale, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const catalogLead = tx(
  "Explore treatments by category. Open a treatment for the details, or see the published rates together in our price list.",
  "Выберите категорию и откройте нужную процедуру. Все опубликованные цены собраны в разделе «Цены».",
  "Explora los tratamientos por categoría. Abre cada tratamiento para ver los detalles o consulta todas las tarifas publicadas en la lista de precios.",
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getCopy(locale);
  return pageMeta(locale, "/services", t.services.hero, catalogLead[locale]);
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
    <main className="dl-inner dl-services">
      <header className="wrap dl-masthead">
        <p className="eyebrow">{t.services.kicker}</p>
        <div className="dl-masthead-grid">
          <h1 className="display dl-title">{t.services.hero}</h1>
          <div className="dl-masthead-note">
            <p className="dl-copy">{catalogLead[raw]}</p>
            <Link href={href(raw, "/pricing")} className="dl-link">{t.nav.pricing}</Link>
          </div>
        </div>
      </header>

      <ServicesCatalog locale={raw} group={group} />

      <aside className="wrap dl-finder-note">
        <div>
          <p className="eyebrow">{t.services.findKicker}</p>
          <h2 className="display dl-subheading">{t.services.findTitle}</h2>
          <p className="dl-copy">{t.services.findBody}</p>
        </div>
        <Link href={href(raw, "/find")} className="dl-link">{t.services.findCta}</Link>
      </aside>

      <section className="dl-end">
        <div className="wrap dl-end-grid">
          <div>
            <p className="eyebrow">{t.services.closeKicker}</p>
            <h2 className="display dl-heading">{t.services.closeTitle}</h2>
            <p className="dl-copy">{t.services.closeBody}</p>
          </div>
          <div className="dl-actions">
            {consult ? (
              <p className="dl-rate-value">
                <span className="dl-number">{consult.price}</span>
                <small>{consult.unit[raw]}</small>
              </p>
            ) : null}
            <BookButton service="consultation" className="btn">
              {t.nav.book}
            </BookButton>
            <Link href={href(raw, "/first-visit")} className="dl-link">
              {t.nav.first}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
