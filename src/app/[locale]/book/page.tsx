import { BookForm } from "@/components/book-form";
import { Kicker } from "@/components/shell";
import { clinic } from "@/lib/content";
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
  return pageMeta(locale, "/book", t.book.title, t.book.lead);
}

export default async function BookPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ service?: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const { service } = await searchParams;
  const t = getCopy(raw);

  return (
    <main className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <Kicker index="07">{t.book.kicker}</Kicker>
        <h1 className="mt-4 text-5xl font-extralight tracking-tight md:text-7xl">{t.book.title}</h1>
        <p className="mt-6 max-w-md text-base leading-7 text-mist">{t.book.lead}</p>
        <p className="mt-10 text-[11px] uppercase tracking-[0.2em] text-mist">{t.book.call}</p>
        <a href={clinic.phoneHref} className="mt-2 block text-3xl font-light">
          {clinic.phone}
        </a>
        <p className="mt-2 text-sm text-mist">{clinic.timezone[raw]}</p>
      </div>
      <BookForm locale={raw} service={service} />
    </main>
  );
}
