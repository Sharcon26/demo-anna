import { BookButton } from "@/components/book-modal";
import { InnerClose } from "@/components/inner";
import { ClinicAddress } from "@/components/clinic-address";
import { VisitSheet } from "@/components/visit-sheet";
import { clinic, firstVisitFaq, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, isLocale, pageMeta } from "@/lib/locale";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getCopy(locale);
  return pageMeta(locale, "/first-visit", t.first.title, t.first.lead);
}

const page = {
  title: tx("Your first visit", "Первый визит", "Tu primera visita"),
  accent: tx("starts with a talk.", "начинается с разговора.", "empieza con una charla."),
  expect: tx("What to", "Чего", "Qué"),
  expectAccent: tx("expect.", "ожидать.", "esperar."),
  sheet: tx("Before", "Перед", "Antes de"),
  sheetAccent: tx("you book.", "записью.", "reservar."),
  faq: tx("Common", "Частые", "Preguntas"),
  faqAccent: tx("questions.", "вопросы.", "frecuentes."),
  closeTitle: tx("Come with a question.", "Приходите с вопросом —", "Ven con una pregunta."),
  closeAccent: tx("Leave with a plan.", "уходите с планом.", "Sal con un plan."),
  closeAlt: tx(
    "Two women laughing and holding skincare boxes.",
    "Две женщины смеются, держа коробки с уходовыми средствами.",
    "Dos mujeres riendo con cajas de productos para la piel.",
  ),
};

export default async function FirstVisitPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const t = getCopy(raw);
  const first = t.first;

  return (
    <main className="dl-inner dl-visit">
      <header className="wrap dl-visit-stage">
        <div className="dl-visit-intro">
          <h1 className="display dl-hero-title">
            <span>{page.title[raw]}</span>
            <mark>{page.accent[raw]}</mark>
          </h1>
          <p className="dl-hero-lead">{first.lead}</p>
          <div className="dl-close-actions">
            <BookButton service="consultation" className="dl-btn">
              {first.request}
              <ArrowRight aria-hidden="true" size={16} />
            </BookButton>
            <a href="#visit-practical" className="day-inline">
              {first.sheetTitle}
              <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
        <figure className="dl-media dl-visit-photo">
          <Image
            src="/photos/lounge.webp"
            alt={first.imageAlt}
            fill
            priority
            sizes="(min-width: 800px) 54vw, 100vw"
          />
          <figcaption className="day-image-caption">{first.imageCaption}</figcaption>
        </figure>
      </header>

      <section className="wrap dl-visit-journey" aria-labelledby="visit-expect-title">
        <h2 id="visit-expect-title" className="display dl-section-title">
          <span>{page.expect[raw]}</span> <mark>{page.expectAccent[raw]}</mark>
        </h2>
        <ol className="dl-journey" role="list">
          {first.journey.map(([title, body], index) => (
            <li key={title}>
              <span className="day-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="display">{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <VisitSheet locale={raw} variant="first-visit" title={<><span>{page.sheet[raw]}</span> <mark>{page.sheetAccent[raw]}</mark></>} />

      <section className="dl-visit-faq" aria-labelledby="visit-faq-title">
        <div className="wrap">
          <header className="dl-visit-faq-head">
            <h2 id="visit-faq-title" className="display dl-section-title">
              <span>{page.faq[raw]}</span> <mark>{page.faqAccent[raw]}</mark>
            </h2>
            <div>
              <p className="dl-copy">{first.questionsNote}</p>
              <a href={clinic.phoneHref} className="dl-link">{clinic.phone}</a>
            </div>
          </header>
          <div className="dl-visit-faq-grid">
            {firstVisitFaq.map((group) => (
              <section key={group.id} className="dl-faq" aria-labelledby={`visit-faq-${group.id}`}>
                <h3 id={`visit-faq-${group.id}`} className="day-label">{group.title[raw]}</h3>
                {group.items.map((item) => (
                  <details key={item.id}>
                    <summary>{item.q[raw]}</summary>
                    <div className="dl-faq-answer">
                      <p className="dl-copy">{item.a[raw]}</p>
                      {item.id === "location" && <ClinicAddress stacked={false} className="dl-link" />}
                      {item.id === "reschedule" && (
                        <div className="dl-actions">
                          <a href={clinic.phoneHref} className="dl-link">{clinic.phone}</a>
                          <Link href={href(raw, "/policies/booking")} className="dl-link">{first.policy}</Link>
                        </div>
                      )}
                    </div>
                  </details>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>

      <InnerClose
        locale={raw}
        title={page.closeTitle[raw]}
        accent={page.closeAccent[raw]}
        body={t.home.ctaBody}
        link={{ href: "/contact", label: t.nav.contact }}
        image="/photos/new-4.JPG"
        imageAlt={page.closeAlt[raw]}
        focus="50% 40%"
      />
    </main>
  );
}
