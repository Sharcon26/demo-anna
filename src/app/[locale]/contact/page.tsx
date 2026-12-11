import { BookForm } from "@/components/book-form";
import { ClinicAddress } from "@/components/clinic-address";
import { InnerHero } from "@/components/inner";
import { clinic, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { isLocale, pageMeta } from "@/lib/locale";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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

      <InnerHero title={page.title[raw]} accent={page.accent[raw]} lead={page.lead[raw]}>
        <div className="dl-hero-links">
          <a href={clinic.phoneHref} className="day-inline">
            {clinic.phone}
            <ArrowRight aria-hidden="true" size={16} />
          </a>
          <a href="#contact-booking" className="day-inline">
            {t.nav.book}
            <ArrowRight aria-hidden="true" size={16} />
          </a>
        </div>
      </InnerHero>

      <section className="dl-contact-info" aria-labelledby="contact-address-title">
        <div className="wrap dl-contact-info-grid">
          <div className="dl-contact-details">
            <div>
              <h2 id="contact-address-title" className="day-label">{t.contact.address}</h2>
              <address className="display dl-contact-street">
                <ClinicAddress />
              </address>
              <a href={clinic.maps} className="day-inline" target="_blank" rel="noreferrer">
                {t.contact.directions}
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>

            <div>
              <h2 className="day-label">{t.contact.hours}</h2>
              <ul className="dl-hours" role="list">
                {clinic.hoursSchedule.map((row) => (
                  <li key={row.day.en}>
                    <span>{row.day[raw]}</span>
                    <span>{row.time[raw]}</span>
                  </li>
                ))}
              </ul>
              <p className="dl-fine">
                {clinic.timezone[raw]}
              </p>
            </div>

            <dl className="dl-contact-links">
              <div>
                <dt className="day-label">{t.contact.phone}</dt>
                <dd><a href={clinic.phoneHref}>{clinic.phone}</a></dd>
              </div>
              <div>
                <dt className="day-label">{t.contact.email}</dt>
                <dd><a href={`mailto:${clinic.email}`}>{clinic.email}</a></dd>
              </div>
            </dl>
            <p className="dl-fine">{t.contact.parking}</p>
          </div>

          <figure className="dl-contact-map">
            <iframe
              title={t.contact.mapTitle}
              src={clinic.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </figure>
        </div>
      </section>

      <section id="contact-booking" className="dl-contact-book" aria-labelledby="contact-book-title">
        <div className="wrap dl-contact-book-grid">
          <div className="dl-contact-book-intro">
            <h2 id="contact-book-title" className="display dl-section-title">
              <span>{page.bookTitle[raw]}</span> <mark>{page.bookAccent[raw]}</mark>
            </h2>
            <p className="dl-hero-lead">{page.bookLead[raw]}</p>
            <figure className="dl-media dl-contact-photo">
              <Image
                src="/reception.jpg"
                alt={tx(
                  "Reception desk and the clinic wordmark.",
                  "Стойка ресепшен и название клиники.",
                  "Recepción y el nombre de la clínica.",
                )[raw]}
                fill
                sizes="(min-width: 860px) 40vw, 100vw"
              />
              <figcaption className="day-image-caption">{t.contact.photoCaption}</figcaption>
            </figure>
          </div>
          <BookForm locale={raw} />
        </div>
      </section>
    </main>
  );
}

const page = {
  title: tx("Visit us", "Ждём вас", "Visítanos"),
  accent: tx("on Biscayne.", "на Бискейн.", "en Biscayne."),
  lead: tx(
    "A private clinic in North Miami. Visits are by appointment — call us, write, or leave a request below.",
    "Частная клиника в Норт-Майами. Приём только по записи — позвоните, напишите или оставьте заявку ниже.",
    "Una clínica privada en North Miami. Las visitas son con cita: llámanos, escríbenos o deja tu solicitud abajo.",
  ),
  bookTitle: tx("Ask for", "Оставьте", "Pide"),
  bookAccent: tx("a call back.", "заявку.", "que te llamemos."),
  bookLead: tx(
    "Tell us how to reach you and what you'd like to discuss. We'll call to find a time.",
    "Напишите, как с вами связаться и что хотите обсудить. Мы перезвоним и подберём время.",
    "Dinos cómo contactarte y qué te gustaría hablar. Te llamamos para encontrar un horario.",
  ),
};
