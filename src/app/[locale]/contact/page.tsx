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
  return pageMeta(locale, "/contact", t.contact.title, clinic.address);
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const t = getCopy(raw);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: clinic.name,
    telephone: "+17547074337",
    email: clinic.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "12550 Biscayne Blvd",
      addressLocality: "North Miami",
      addressRegion: "FL",
      postalCode: "33181",
      addressCountry: "US",
    },
    openingHours: "Mo,Tu,Th,Sa 10:00",
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap split items-start py-14 md:py-20">
        <div>
          <PageIntro kicker={t.contact.kicker} title={t.contact.title} />
          <p className="display mt-10 text-4xl md:text-6xl">
            <a href={clinic.phoneHref}>{clinic.phone}</a>
          </p>
          <dl className="mt-10 space-y-7">
            <div>
              <dt className="eyebrow">{t.contact.address}</dt>
              <dd className="mt-2 text-xl">{clinic.address}</dd>
            </div>
            <div>
              <dt className="eyebrow">{t.contact.hours}</dt>
              <dd className="mt-2">{clinic.hours[raw]}</dd>
              <dd className="text-sm">{clinic.timezone[raw]}</dd>
            </div>
            <div>
              <dt className="eyebrow">{t.contact.email}</dt>
              <dd className="mt-2">
                <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
              </dd>
            </div>
          </dl>
          <p className="mt-8 max-w-md text-sm leading-6">{t.contact.parking}</p>
          <a href={clinic.maps} className="btn-text mt-6">
            {t.contact.map}
          </a>
        </div>
        <BookForm locale={raw} />
      </div>
      <figure className="shot house-main">
        <Image
          src="/reception.jpg"
          alt={tx(
            "Reception desk and the clinic wordmark.",
            "Стойка ресепшен и название клиники.",
            "Recepción y el nombre de la clínica.",
          )[raw]}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <figcaption className="house-cap">{t.home.houseCaption}</figcaption>
      </figure>
    </main>
  );
}
