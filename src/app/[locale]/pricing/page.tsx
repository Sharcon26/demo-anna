import { BookButton } from "@/components/book-modal";
import { PriceBoard } from "@/components/price-board";
import { PageIntro } from "@/components/shell";
import { getCopy } from "@/lib/copy";
import { isLocale, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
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
    <main>
      <div className="wrap py-14 md:py-20">
        <PageIntro kicker={t.pricing.kicker} title={t.pricing.title} />
        <PriceBoard locale={raw} />
      </div>
      <section className="close">
        <div className="wrap flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-16">
          <p className="display max-w-xl text-4xl md:text-5xl">{t.pricing.lead}</p>
          <BookButton className="btn">{t.nav.book}</BookButton>
        </div>
      </section>
    </main>
  );
}
