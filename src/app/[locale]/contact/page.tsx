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
  return pageMeta(locale, "/contact", t.contact.title, t.contact.lead);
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
          <PageIntro kicker={t.contact.kicker} title={t.contact.title} lede={t.contact.lead} />
          <dl className="contact-facts mt-10" data-reveal="" data-reveal-delay="1">
            <div>
              <dt className="eyebrow">{t.contact.address}</dt>
              <dd className="mt-2 text-xl leading-8">{clinic.address}</dd>
            </div>
            <div>
              <dt className="eyebrow">{t.contact.days}</dt>
              <dd className="mt-2 text-lg leading-7">{t.contact.daysValue}</dd>
            </div>
            <div>
              <dt className="eyebrow">{t.contact.open}</dt>
              <dd className="mt-2 text-lg leading-7">{t.contact.openValue}</dd>
            </div>
            <div>
              <dt className="eyebrow">{t.contact.visits}</dt>
              <dd className="mt-2 text-lg leading-7">{t.contact.visitsValue}</dd>
              <dd className="mt-1 text-sm text-warm">{clinic.timezone[raw]}</dd>
            </div>
            <div>
              <dt className="eyebrow">{t.contact.phone}</dt>
              <dd className="display mt-2 text-4xl md:text-5xl">
                <a href={clinic.phoneHref}>{clinic.phone}</a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">{t.contact.email}</dt>
              <dd className="mt-2 text-lg">
                <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
              </dd>
            </div>
          </dl>
          <p className="mt-8 max-w-md text-sm leading-6" data-reveal="" data-reveal-delay="2">
            {t.contact.parking}
          </p>
          <a href={clinic.maps} className="btn-text mt-6" data-reveal="" data-reveal-delay="3">
            {t.contact.map}
          </a>
        </div>
        <div data-reveal="" data-reveal-delay="1">
          <BookForm locale={raw} />
        </div>
      </div>
      <div className="contact-stills">
        <figure className="shot" data-reveal="media" data-reveal-from="left" data-parallax="">
          <Image
            src="/reception.jpg"
            alt={tx(
              "Reception desk and the clinic wordmark.",
              "Стойка ресепшен и название клиники.",
              "Recepción y el nombre de la clínica.",
            )[raw]}
            fill
            sizes="(min-width: 900px) 60vw, 100vw"
            className="object-cover"
          />
          <figcaption className="house-cap">{t.home.houseCaption}</figcaption>
        </figure>
        <figure className="shot" data-reveal="media" data-reveal-from="right">
          <Image
            src="/photos/lounge.webp"
            alt={tx("The clinic lounge.", "Лаунж клиники.", "El salón de la clínica.")[raw]}
            fill
            sizes="(min-width: 900px) 40vw, 100vw"
            className="object-cover object-[center_60%]"
          />
          <figcaption className="house-cap">{tx("Interior", "Интерьер", "Interior")[raw]}</figcaption>
        </figure>
      </div>
    </main>
  );
}
