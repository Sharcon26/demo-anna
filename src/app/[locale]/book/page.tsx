import { BookForm } from "@/components/book-form";
import { ClinicAddress } from "@/components/clinic-address";
import { InnerHero } from "@/components/inner";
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
      <InnerHero title={page.title[raw]} accent={page.accent[raw]} lead={page.lead[raw]} />

      <div className="wrap dl-book-grid">
        <BookForm locale={raw} service={service} />
        <aside className="dl-book-support">
          <figure className="dl-media dl-book-photo">
            <Image
              src="/photos/book-portrait.jpg"
              alt={tx(
                "Portrait of a woman with dark hair against a rose wall.",
                "Портрет темноволосой женщины на розовом фоне.",
                "Retrato de una mujer de pelo oscuro sobre una pared rosa.",
              )[raw]}
              fill
              sizes="(min-width: 800px) 30vw, 100vw"
            />
          </figure>
          <div className="dl-book-facts">
            <div>
              <p className="day-label">{t.book.call}</p>
              <a href={clinic.phoneHref} className="display dl-book-phone">{clinic.phone}</a>
            </div>
            <div>
              <p className="day-label">{t.contact.address}</p>
              <p className="dl-copy"><ClinicAddress className="dl-link" stacked={false} /></p>
            </div>
            <div>
              <p className="day-label">{t.contact.hours}</p>
              <p className="dl-copy">{clinic.hours[raw]}</p>
              <p className="dl-fine">{clinic.timezone[raw]}</p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

const page = {
  title: tx("Book", "Запись", "Reserva"),
  accent: tx("your visit.", "на визит.", "tu visita."),
  lead: tx(
    "Leave your details and we'll call you back to find a time. Prefer to talk now? Call the clinic.",
    "Оставьте контакты — мы перезвоним и подберём время. Удобнее сразу поговорить? Позвоните в клинику.",
    "Deja tus datos y te llamamos para encontrar un horario. ¿Prefieres hablar ya? Llama a la clínica.",
  ),
};
