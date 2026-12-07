import { BookForm } from "@/components/book-form";
import { ClinicAddress } from "@/components/clinic-address";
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
    <main className="dl-inner dl-book">
      <header className="wrap dl-masthead">
        <p className="eyebrow">{t.book.kicker}</p>
        <h1 className="display dl-title">{t.book.title}</h1>
        <p className="dl-copy">{t.book.lead}</p>
      </header>

      <div className="wrap dl-book-grid">
        <BookForm locale={raw} service={service} />
        <aside className="dl-book-support">
          <p className="eyebrow">{t.book.call}</p>
          <a href={clinic.phoneHref} className="dl-link">{clinic.phone}</a>
          <p className="dl-fine">{clinic.timezone[raw]}</p>
          <p className="dl-copy">
            <ClinicAddress className="dl-link" stacked={false} />
          </p>
          <p className="dl-fine">{clinic.hours[raw]}</p>
          <figure>
            <div className="dl-media dl-book-photo">
              <Image
                src="/reception.jpg"
                alt={tx(
                  "Reception desk and the clinic wordmark.",
                  "Стойка ресепшен и название клиники.",
                  "Recepción y el nombre de la clínica.",
                )[raw]}
                fill
                sizes="(min-width: 800px) 25vw, 100vw"
              />
            </div>
            <figcaption className="dl-caption">{t.contact.photoCaption}</figcaption>
          </figure>
        </aside>
      </div>
    </main>
  );
}
