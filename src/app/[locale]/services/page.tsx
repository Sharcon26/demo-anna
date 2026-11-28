import { Catalog } from "@/components/catalog";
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
  return pageMeta(locale, "/services", t.services.title, t.services.lead);
}

export default async function ServicesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ concern?: string; q?: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const { concern, q } = await searchParams;
  const t = getCopy(raw);

  return (
    <main className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-24">
      <Kicker index="02">{t.services.kicker}</Kicker>
      <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h1 className="text-5xl font-extralight tracking-tight md:text-7xl">{t.services.title}</h1>
        <p className="max-w-sm text-sm leading-6 text-mist">{t.services.lead}</p>
      </div>
      <div className="mt-8">
        <Link href={href(raw, "/find")} className="text-[12px] uppercase tracking-[0.18em] text-terra">
          {t.footer.find}
        </Link>
      </div>
      <div className="mt-12">
        <Catalog locale={raw} initial={concern} query={q} />
      </div>
    </main>
  );
}
