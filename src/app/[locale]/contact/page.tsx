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
    <main className="mx-auto grid max-w-[1440px] gap-16 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div>
        <Kicker index="06">{t.contact.kicker}</Kicker>
        <h1 className="mt-4 text-5xl font-extralight tracking-tight md:text-7xl">{t.contact.title}</h1>
        <dl className="mt-12 space-y-8">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-mist">{t.contact.address}</dt>
            <dd className="mt-2 text-2xl font-light">{clinic.address}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-mist">{t.contact.hours}</dt>
            <dd className="mt-2 text-lg">{clinic.hours[raw]}</dd>
            <dd className="text-sm text-mist">{clinic.timezone[raw]}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-mist">{t.contact.phone}</dt>
            <dd className="mt-2 text-2xl">
              <a href={clinic.phoneHref}>{clinic.phone}</a>
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-mist">{t.contact.email}</dt>
            <dd className="mt-2">
              <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
            </dd>
          </div>
        </dl>
        <p className="mt-8 max-w-md text-sm leading-6 text-mist">{t.contact.parking}</p>
        <a href={clinic.maps} className="mt-6 inline-block text-[12px] uppercase tracking-[0.18em] underline">
          {t.contact.map}
        </a>
      </div>
      <BookForm locale={raw} />
    </main>
  );
}
