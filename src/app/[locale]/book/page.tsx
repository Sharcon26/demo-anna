import { BookForm } from "@/components/book-form";
import { ClinicAddress } from "@/components/clinic-address";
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
    <main className="pb-16 md:pb-24">
      <section className="wrap book-stage py-14 md:py-20">
        <div className="book-stage-copy">
          <PageIntro kicker={t.book.kicker} title={t.book.title} lede={t.book.lead} />
          <div className="book-callout mt-10" data-reveal="" data-reveal-eager="" data-reveal-delay="3">
            <p className="eyebrow">{t.book.call}</p>
            <a href={clinic.phoneHref} className="book-phone">
              {clinic.phone}
            </a>
            <p className="contact-note mt-3">{clinic.timezone[raw]}</p>
            <p className="mt-5 text-sm leading-6 text-warm">
              <ClinicAddress className="book-address-link" />
            </p>
            <p className="mt-2 text-sm text-warm">{clinic.hours[raw]}</p>
          </div>
        </div>
        <div className="book-stage-form" data-reveal="" data-reveal-eager="" data-reveal-delay="2">
          <BookForm locale={raw} service={service} />
        </div>
      </section>

      <figure className="shot page-still" data-reveal="media" data-reveal-from="up" data-parallax="">
        <Image
          src="/reception.jpg"
          alt={tx(
            "Reception desk and the clinic wordmark.",
            "Стойка ресепшен и название клиники.",
            "Recepción y el nombre de la clínica.",
          )[raw]}
          fill
          sizes="100vw"
          className="object-cover object-[center_45%]"
        />
        <figcaption className="house-cap">{t.book.badge}</figcaption>
      </figure>
    </main>
  );
}
