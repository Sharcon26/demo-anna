import { BookForm } from "@/components/book-form";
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
    <main className="contact-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="contact-main">
        <div className="wrap contact-wrap">
          <header>
            <h1 className="display contact-title" data-reveal="" data-reveal-eager="">
              {t.contact.title}
            </h1>
          </header>

          <div className="contact-layout">
            <div className="contact-panel" data-reveal="">
              <div className="contact-block">
                <p className="eyebrow">{t.contact.address}</p>
                <p className="contact-address">
                  <span>{clinic.street}</span>
                  <span>{clinic.cityLine}</span>
                </p>
                <a href={clinic.maps} className="link-quiet contact-inline-link" target="_blank" rel="noreferrer">
                  {t.contact.directions}
                </a>
              </div>

              <div className="contact-block">
                <p className="eyebrow">{t.contact.hours}</p>
                <ul className="contact-hours">
                  {clinic.hoursSchedule.map((row) => (
                    <li key={row.day.en}>
                      <span>{row.day[raw]}</span>
                      <span>{row.time[raw]}</span>
                    </li>
                  ))}
                </ul>
                <p className="contact-note">{clinic.timezone[raw]}</p>
              </div>

              <div className="contact-block">
                <p className="eyebrow">{t.contact.phone}</p>
                <p className="contact-phone">
                  <a href={clinic.phoneHref}>{clinic.phone}</a>
                </p>
              </div>

              <div className="contact-block">
                <p className="eyebrow">{t.contact.email}</p>
                <p className="contact-email">
                  <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
                </p>
                <p className="contact-note">{t.contact.parking}</p>
              </div>
            </div>

            <div className="contact-map" data-reveal="" data-reveal-delay="1">
              <iframe
                title={t.contact.mapTitle}
                src={clinic.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <div className="contact-book" data-reveal="">
            <p className="eyebrow">{t.book.kicker}</p>
            <h2 className="display contact-book-title">{t.book.title}</h2>
            <p className="contact-note">{t.book.lead}</p>
            <div className="contact-book-form">
              <BookForm locale={raw} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
