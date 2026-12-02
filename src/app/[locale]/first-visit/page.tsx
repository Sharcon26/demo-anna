import { BookButton } from "@/components/book-modal";
import { ClinicAddress } from "@/components/clinic-address";
import { PageIntro } from "@/components/shell";
import { homeFaq, tx } from "@/lib/content";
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
  return pageMeta(locale, "/first-visit", t.first.title, t.first.feeNote);
}

export default async function FirstVisitPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const t = getCopy(raw);

  return (
    <main className="pb-16 md:pb-24">
      <section className="visit-hero">
        <div className="wrap visit-hero-grid">
          <div className="visit-hero-copy">
            <PageIntro kicker={t.first.kicker} title={t.first.title} />
            <div className="visit-hero-actions" data-reveal="" data-reveal-eager="" data-reveal-delay="2">
              <BookButton className="btn">{t.nav.book}</BookButton>
            </div>
          </div>
          <figure className="shot visit-hero-frame" data-reveal="media" data-reveal-from="right" data-reveal-eager="">
            <Image
              src="/photos/visit-hero.jpg"
              alt={tx(
                "Spa still life with serum, towel and tulips.",
                "Натюрморт спа: сыворотка, полотенце и тюльпаны.",
                "Naturaleza muerta de spa: sérum, toalla y tulipanes.",
              )[raw]}
              fill
              priority
              sizes="(min-width: 900px) 46vw, 100vw"
              className="object-cover object-[50%_42%]"
            />
          </figure>
        </div>
      </section>

      <section className="visit-stair">
        <div className="wrap py-14 md:py-20">
          <ol className="steps steps-stair">
            {t.first.steps.map(([index, title, body]) => (
              <li key={index}>
                <span>{index}</span>
                <h2 className="mt-3 text-xl">{title}</h2>
                <p className="mt-2 text-sm leading-6">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <figure className="shot page-still" data-reveal="media" data-reveal-from="up" data-parallax="">
        <Image
          src="/photos/lounge.webp"
          alt={tx("The clinic lounge.", "Лаунж клиники.", "El salón de la clínica.")[raw]}
          fill
          sizes="100vw"
          className="object-cover object-[center_55%]"
        />
        <figcaption className="house-cap">
          {tx("Quiet rooms for careful conversation", "Тихие кабинеты для спокойного разговора", "Salas tranquilas para hablar con calma")[raw]}
        </figcaption>
      </figure>

      <section className="wrap visit-notes py-14 md:py-20">
        <article className="note-card is-ink" data-reveal="">
          <p className="eyebrow">{t.first.fee}</p>
          <p className="price mt-4 text-6xl">$250</p>
          <p className="mt-4 text-sm leading-6">{t.first.feeNote}</p>
          <BookButton className="btn mt-8">{t.nav.book}</BookButton>
        </article>
        <article className="note-card" data-reveal="" data-reveal-delay="1">
          <h2 className="eyebrow">{t.first.prepare}</h2>
          <ul className="mt-6">
            {t.first.prepareItems.map((item) => (
              <li key={item} className="border-t border-line py-3 text-sm leading-6">
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="note-card" data-reveal="" data-reveal-delay="2">
          <h2 className="eyebrow">{t.first.cancel}</h2>
          <p className="mt-6 text-sm leading-6">{t.first.cancelBody}</p>
          <Link href={href(raw, "/policies/booking")} className="btn-text mt-6">
            {t.first.policy}
          </Link>
        </article>
      </section>

      <section className="wrap pb-14 md:pb-20">
        <p className="eyebrow" data-reveal="">
          {t.home.faq}
        </p>
        <div className="faq mt-4 max-w-2xl" data-reveal="" data-reveal-delay="1">
          {homeFaq.map((item) => {
            const location = item.q.en === "Where are you, and when?";
            return (
              <details key={item.q.en}>
                <summary>{item.q[raw]}</summary>
                <p className="mt-3 text-sm leading-6">
                  {location ? (
                    <>
                      <ClinicAddress stacked={false} className="faq-address-link" />
                      {". "}
                      {item.a[raw]}
                    </>
                  ) : (
                    item.a[raw]
                  )}
                </p>
              </details>
            );
          })}
        </div>
      </section>
    </main>
  );
}
