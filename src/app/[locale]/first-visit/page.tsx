import { BookButton } from "@/components/book-modal";
import { ClinicAddress } from "@/components/clinic-address";
import { VisitSheet } from "@/components/visit-sheet";
import { clinic, firstVisitFaq } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, isLocale, pageMeta } from "@/lib/locale";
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

export default async function FirstVisitPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const t = getCopy(raw);
  const first = t.first;

  return (
    <main className="dl-inner dl-visit">
      <header className="wrap dl-visit-stage">
        <div className="dl-visit-intro">
          <h1 className="display dl-title">{first.title}</h1>
          <p className="dl-copy">{first.lead}</p>
          <div className="dl-actions">
            <BookButton service="consultation" className="btn">{first.request}</BookButton>
            <a href="#visit-practical" className="dl-link">{first.sheetTitle}</a>
          </div>
        </div>
        <figure className="dl-figure">
          <div className="dl-media dl-visit-photo">
            <Image
              src="/photos/lounge.webp"
              alt={first.imageAlt}
              fill
              priority
              sizes="(min-width: 800px) 54vw, 100vw"
            />
          </div>
          <figcaption className="dl-caption">{first.imageCaption}</figcaption>
        </figure>
      </header>

      <section className="wrap dl-visit-journey" aria-labelledby="visit-expect-title">
        <h2 id="visit-expect-title" className="display dl-heading">{first.expectTitle}</h2>
        <ol className="dl-steps" role="list">
          {first.journey.map(([title, body], index) => (
            <li key={title}>
              <span className="dl-marker" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="display dl-subheading">{title}</h3>
                <p className="dl-copy">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <VisitSheet locale={raw} variant="first-visit" />

      <section className="dl-visit-faq" aria-labelledby="visit-faq-title">
        <div className="wrap">
          <header className="dl-visit-faq-head">
            <h2 id="visit-faq-title" className="display dl-heading">{t.home.faq}</h2>
            <div>
              <p className="dl-copy">{first.questionsNote}</p>
              <a href={clinic.phoneHref} className="dl-link">{clinic.phone}</a>
            </div>
          </header>
          <div className="dl-visit-faq-grid">
            {firstVisitFaq.map((group) => (
              <section key={group.id} className="dl-faq" aria-labelledby={`visit-faq-${group.id}`}>
                <h3 id={`visit-faq-${group.id}`} className="dl-marker">{group.title[raw]}</h3>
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
    </main>
  );
}
