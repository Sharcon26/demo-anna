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
      streetAddress: clinic.street,
      addressLocality: "North Miami",
      addressRegion: "FL",
      postalCode: "33181",
      addressCountry: "US",
    },
    openingHours: "Mo,Tu,Th,Sa 10:00",
  };

  return (
    <main className="dl-inner dl-contact">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="wrap dl-masthead">
        <p className="eyebrow">{t.contact.kicker} / North Miami</p>
        <div className="dl-masthead-grid">
          <h1 className="display dl-title">{t.contact.title}</h1>
          <div className="dl-masthead-note">
            <p className="dl-copy">{t.contact.appointmentNote}</p>
            <a href="#contact-booking" className="dl-link">{t.nav.book}</a>
          </div>
        </div>
      </header>

      <section className="wrap dl-contact-spread" aria-labelledby="contact-address-title">
        <div className="dl-contact-address">
          <div>
            <h2 id="contact-address-title" className="eyebrow">{t.contact.address}</h2>
            <address className="display dl-subheading"><ClinicAddress /></address>
            <a href={clinic.maps} className="dl-link" target="_blank" rel="noreferrer">{t.contact.directions}</a>
          </div>
          <dl className="dl-contact-links">
            <div>
              <dt className="dl-marker">{t.contact.phone}</dt>
              <dd><a href={clinic.phoneHref}>{clinic.phone}</a></dd>
            </div>
            <div>
              <dt className="dl-marker">{t.contact.email}</dt>
              <dd><a href={`mailto:${clinic.email}`}>{clinic.email}</a></dd>
            </div>
          </dl>
        </div>
        <figure className="dl-contact-photo">
          <div className="dl-media">
            <Image
              src="/reception.jpg"
              alt={tx(
                "Reception desk and the clinic wordmark.",
                "Стойка ресепшен и название клиники.",
                "Recepción y el nombre de la clínica.",
              )[raw]}
              fill
              sizes="(min-width: 800px) 51vw, 100vw"
              priority
            />
          </div>
          <figcaption className="dl-caption">{t.contact.photoCaption}</figcaption>
        </figure>
      </section>

      <section className="wrap dl-contact-logistics" aria-labelledby="contact-hours-title">
        <div>
          <h2 id="contact-hours-title" className="display dl-subheading">{t.contact.hours}</h2>
          <p className="dl-fine">{t.contact.opens} · {clinic.opensOn[raw]}</p>
          <ul className="dl-hours" role="list">
            {clinic.hoursSchedule.map((row) => (
              <li key={row.day.en}>
                <span>{row.day[raw]}</span>
                <span>{row.time[raw]}</span>
              </li>
            ))}
          </ul>
          <p className="dl-fine">{clinic.timezone[raw]}</p>
          <p className="dl-copy">{t.contact.parking}</p>
        </div>
        <figure className="dl-contact-map">
          <iframe
            title={t.contact.mapTitle}
            src={clinic.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <figcaption className="dl-caption">{t.contact.map}</figcaption>
        </figure>
      </section>

      <section id="contact-booking" className="dl-contact-book" aria-labelledby="contact-book-title">
        <div className="wrap dl-contact-book-grid">
          <div>
            <p className="eyebrow">{t.book.kicker}</p>
            <h2 id="contact-book-title" className="display dl-heading">{t.book.title}</h2>
            <p className="dl-copy">{t.book.lead}</p>
          </div>
          <BookForm locale={raw} />
        </div>
      </section>
    </main>
  );
}
