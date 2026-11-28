import { PriceBoard } from "@/components/price-board";
import { Kicker } from "@/components/shell";
import { getCopy } from "@/lib/copy";
import { href, isLocale, pageMeta } from "@/lib/locale";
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
    <main className="mx-auto max-w-[1100px] px-5 py-16 md:px-8 md:py-24">
      <Kicker index="03">{t.pricing.kicker}</Kicker>
      <h1 className="mt-4 max-w-3xl text-5xl font-extralight tracking-tight md:text-7xl">{t.pricing.title}</h1>
      <p className="mt-6 max-w-2xl text-base leading-7 text-mist">{t.pricing.lead}</p>
      <PriceBoard locale={raw} />
      <Link href={href(raw, "/book")} className="btn mt-14">
        {t.nav.book}
      </Link>
    </main>
  );
}
