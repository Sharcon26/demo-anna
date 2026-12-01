import { BookForm } from "@/components/book-form";
import { PageIntro } from "@/components/shell";
import { clinic, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { isLocale, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
import Image from "next/image";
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
    <main className="wrap py-14 md:py-20">
      <div className="split">
        <div>
          <PageIntro kicker={t.book.kicker} title={t.book.title} lede={t.book.lead} />
          <div className="price-stamp mt-10 w-fit">
            <span className="eyebrow">{t.book.call}</span>
            <a href={clinic.phoneHref} className="price mt-2 block text-5xl">
              {clinic.phone}
            </a>
            <small className="mt-3 block text-xs tracking-[0.08em] uppercase">{clinic.timezone[raw]}</small>
          </div>
          <p className="mt-6 text-sm">{clinic.address}</p>
          <p className="mt-1 text-sm">{clinic.hours[raw]}</p>
        </div>
        <BookForm locale={raw} service={service} />
      </div>
      <figure className="shot page-still mt-16">
        <Image
          src="/photos/svc-skin-boosters.webp"
          alt={tx("A drop of serum on skin.", "Капля сыворотки на коже.", "Una gota de sérum sobre la piel.")[raw]}
          fill
          sizes="100vw"
          className="object-cover object-[32%_38%]"
        />
      </figure>
    </main>
  );
}
