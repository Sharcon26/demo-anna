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
import styles from "./first-visit.module.css";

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
    <main className={styles.page}>
      <section className={`wrap ${styles.hero}`} aria-labelledby="first-visit-title">
        <div className={styles.heroCopy}>
          <p className="eyebrow">{first.kicker}</p>
          <h1 id="first-visit-title" className={`display ${styles.heroTitle}`}>
            {first.title}
          </h1>
          <p className={`lede ${styles.heroLead}`}>{first.lead}</p>
          <div className={styles.actions}>
            <BookButton service="consultation" className="btn">{first.request}</BookButton>
          </div>
        </div>
        <div className={`shot ${styles.heroPhoto}`}>
          <Image
            src="/photos/lounge.webp"
            alt={first.imageAlt}
            fill
            priority
            sizes="(min-width: 1480px) 740px, (min-width: 900px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      <section className={styles.expect} aria-labelledby="visit-expect-title">
        <div className={`wrap ${styles.expectGrid}`}>
          <div>
            <h2 id="visit-expect-title" className={`display ${styles.sectionTitle}`}>{first.expectTitle}</h2>
            <ol className={styles.journey} role="list">
              {first.journey.map(([title, body], index) => (
                <li key={title}>
                  <span className={styles.journeyNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className={`display ${styles.journeyTitle}`}>{title}</h3>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className={`shot ${styles.expectPhoto}`}>
            <Image
              src="/photos/start-band.webp"
              alt=""
              fill
              sizes="(min-width: 1540px) 560px, (min-width: 768px) 38vw, calc(100vw - 40px)"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <VisitSheet locale={raw} variant="first-visit" />

      <section className={styles.faqSection} aria-labelledby="visit-faq-title">
        <div className="wrap">
          <header className={styles.faqHeader}>
            <h2 id="visit-faq-title" className={`display ${styles.sectionTitle}`}>{t.home.faq}</h2>
            <div className={styles.faqContact}>
              <p>{first.questionsNote}</p>
              <a href={clinic.phoneHref}>{clinic.phone}</a>
            </div>
          </header>
          <div className={styles.faqGrid}>
            {firstVisitFaq.map((group) => (
              <section key={group.id} className={styles.faqGroup} aria-labelledby={`visit-faq-${group.id}`}>
                <h3 id={`visit-faq-${group.id}`} className={styles.faqGroupTitle}>{group.title[raw]}</h3>
                {group.items.map((item) => (
                  <details key={item.id} className={styles.faqItem}>
                    <summary>
                      <span>{item.q[raw]}</span>
                      <span className={styles.faqChevron} aria-hidden="true" />
                    </summary>
                    <div className={styles.faqBody}>
                      <div className={styles.faqAnswer}>
                        <p>{item.a[raw]}</p>
                        {item.id === "location" && <ClinicAddress stacked={false} className={styles.textLink} />}
                        {item.id === "reschedule" && (
                          <div className={styles.faqLinks}>
                            <a href={clinic.phoneHref} className={styles.textLink}>{clinic.phone}</a>
                            <Link href={href(raw, "/policies/booking")} className={styles.textLink}>{first.policy}</Link>
                          </div>
                        )}
                      </div>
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
