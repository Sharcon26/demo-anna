import { BookButton } from "@/components/book-modal";
import { ConsultationRate, PriceBoard } from "@/components/price-board";
import { isLocale, href, pageMeta } from "@/lib/locale";
import { getCopy } from "@/lib/copy";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getCopy(locale);
  return pageMeta(locale, "/pricing", t.pricing.title, t.pricing.lead);
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const t = getCopy(raw);

  return (
    <main className="dl-inner dl-pricing">
      <header className="wrap dl-masthead">
        <p className="eyebrow">{t.pricing.kicker}</p>
        <div className="dl-masthead-grid">
          <h1 className="display dl-title">{t.pricing.title}</h1>
          <div className="dl-masthead-note">
            <p className="dl-copy">{t.pricing.lead}</p>
            <Link href={href(raw, "/services")} className="dl-link">
              {t.nav.services}
            </Link>
          </div>
        </div>
      </header>

      <ConsultationRate locale={raw} />
      <PriceBoard locale={raw} />

      <section className="dl-end">
        <div className="wrap dl-end-grid">
          <div>
            <p className="eyebrow">{t.services.before}</p>
            <h2 className="display dl-heading">{t.services.closeTitle}</h2>
            <p className="dl-copy">{t.services.closeBody}</p>
          </div>
          <div className="dl-actions">
            <BookButton service="consultation" className="btn">{t.service.book}</BookButton>
            <Link href={href(raw, "/first-visit")} className="dl-link">{t.nav.first}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
