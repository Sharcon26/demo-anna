import { Amp } from "@/components/amp";
import { BeforeAfter } from "@/components/before-after";
import { BookButton } from "@/components/book-modal";
import { clinic, consultationPrice, getService, services, treatmentGroups, tx } from "@/lib/content";
import { getCopy, metaCopy } from "@/lib/copy";
import { href, isLocale, pageMeta } from "@/lib/locale";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const editorial = {
  headlinePrefix: tx("A", "", ""),
  headlineMark: tx("new era", "Новая эра", "Nueva era"),
  headlineEnd: tx("of med spa.", "медспа.", "del med spa."),
  explore: tx("Explore treatments", "Смотреть процедуры", "Ver tratamientos"),
  specialty: tx(
    "The one you haven't tried",
    "То, что вы ещё не пробовали",
    "Lo que todavía no has probado",
  ),
  photograph: tx("Portrait in daylight", "Портрет при дневном свете", "Retrato a la luz del día"),
  treatments: tx("Explore our treatments", "Наши процедуры", "Nuestros tratamientos"),
  browse: tx("View all treatments", "Смотреть все процедуры", "Ver todos los tratamientos"),
  guideJump: tx("Browse by concern", "Найти по запросу", "Explorar por objetivo"),
  location: tx("On Biscayne", "На Бискейн", "En Biscayne"),
  locationEnd: tx("Boulevard.", "бульваре.", "Boulevard."),
  addressLabel: tx("Find us", "Адрес", "Dónde estamos"),
  hoursLabel: tx("Hours", "Часы работы", "Horario"),
  phoneLabel: tx("Call us", "Телефон", "Llámanos"),
  reception: tx(
    "Interior concept with a silver reception desk and the MED YOU SPA wordmark.",
    "Концепция интерьера: серебристая стойка приёма и логотип MED YOU SPA.",
    "Concepto de interior con un mostrador plateado y el logotipo de MED YOU SPA.",
  ),
  storyTitle: tx("Your first visit", "Первый визит", "Tu primera visita"),
  storyTitleEnd: tx("is a consultation.", "— это консультация.", "es una consulta."),
  storyBody: tx(
    "These are the people you meet before anything is chosen. The first visit is that conversation — not a treatment you have to take the same day.",
    "Это люди, которых вы видите до того, как что-то выбрано. Первый визит — этот разговор, а не процедура в тот же день.",
    "Son las personas que conoces antes de elegir nada. La primera visita es esa conversación, no un tratamiento el mismo día.",
  ),
  storyLink: tx("Meet the team", "Познакомиться с командой", "Conoce al equipo"),
  practiceTitle: tx("How we", "Как мы", "Cómo"),
  practiceTitleEnd: tx("work.", "работаем.", "trabajamos."),
  storyPhoto: tx(
    "Two women from the clinic laughing and holding treatment boxes.",
    "Две женщины из клиники смеются и держат коробки с препаратами.",
    "Dos mujeres de la clínica riendo con cajas de tratamientos.",
  ),
  accessLabel: tx("Getting here", "Как добраться", "Cómo llegar"),
  resultsKicker: tx("Results", "Результаты", "Resultados"),
  resultsTitle: tx("Before", "До", "Antes"),
  resultsTitleEnd: tx("and after.", "и после.", "y después."),
  resultsLead: tx(
    "Three places a plan usually starts: the mouth, the lines that move, and the skin itself.",
    "Три места, с которых обычно начинают план: рот, мимические линии и сама кожа.",
    "Tres puntos de los que suele partir un plan: la boca, las líneas que se mueven y la piel.",
  ),
  resultsCases: [
    tx("Shape, in proportion to your face.", "Форма, в пропорции к лицу.", "La forma, en proporción a tu rostro."),
    tx("Expression, still able to move.", "Мимика, лицо остаётся подвижным.", "La expresión, sin perder el movimiento."),
    tx("Tone and texture, when it fits.", "Тон и текстура, если это уместно.", "El tono y la textura, cuando encaja."),
  ],
  resultsBefore: tx("Before", "До", "Antes"),
  resultsAfter: tx("After", "После", "Después"),
  driveTitle: tx("Across the clinic.", "По клинике.", "Por la clínica."),
  driveBody: tx(
    "Injectables, skin, laser, and recovery. Open a frame to read the treatment.",
    "Инъекции, кожа, лазер и восстановление. Откройте кадр — там процедура.",
    "Inyectables, piel, láser y recuperación. Abre un cuadro para ver el tratamiento.",
  ),
};

const resultPairs = [
  { id: "lips", label: tx("Lips", "Губы", "Labios"), before: "/photos/ba-lips-before.jpg", after: "/photos/ba-lips-after.jpg" },
  { id: "lines", label: tx("Lines", "Линии", "Líneas"), before: "/photos/ba-lines-before.jpg", after: "/photos/ba-lines-after.jpg" },
  { id: "skin", label: tx("Skin", "Кожа", "Piel"), before: "/photos/ba-skin-before.jpg", after: "/photos/ba-skin-after.jpg" },
];

const driveFrames: { src: string; focus: string; slug: string }[] = [
  { src: "/photos/new-4.JPG", focus: "object-[center_32%]", slug: "neurotoxins" },
  { src: "/photos/new-6.JPG", focus: "object-[center_22%]", slug: "skin-boosters" },
  { src: "/photos/new-1.jpg", focus: "object-[center_18%]", slug: "lip-filler" },
  { src: "/photos/new-5.JPG", focus: "object-[center_20%]", slug: "aerolase" },
  { src: "/photos/new-7.JPG", focus: "object-[center_28%]", slug: "iv-therapy" },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const meta = metaCopy[locale];
  return {
    ...pageMeta(locale, "/", meta.ogTitle, meta.description),
    title: { absolute: meta.ogTitle },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getCopy(locale);

  return (
    <main className="day-home">
      <section className="day-cover-band" aria-labelledby="day-cover-title">
        <div className="day-cover-photo" data-reveal="media" data-reveal-eager="" data-parallax="">
          <Image src="/photos/new-2.JPG" alt={editorial.photograph[locale]} fill priority unoptimized sizes="100vw" />
        </div>
        <div className="day-cover-veil" aria-hidden="true" />
        <div className="day-cover">
          <div className="day-cover-intro" data-reveal="" data-reveal-eager="">
            <p className="day-cover-kicker">{editorial.specialty[locale]}</p>
            <h1 className="display" id="day-cover-title">
              {editorial.headlinePrefix[locale] ? <>{editorial.headlinePrefix[locale]} </> : null}
              <span className="day-cover-accent">{editorial.headlineMark[locale]}</span>{" "}
              <span className="day-cover-end">{editorial.headlineEnd[locale]}</span>
            </h1>
            <div className="day-cover-actions">
              <BookButton className="btn day-cover-book" data-reveal="" data-reveal-eager="" data-reveal-delay="1">
                {t.nav.book}<ArrowRight aria-hidden="true" size={16} />
              </BookButton>
              <Link href={href(locale, "/services")} className="day-cover-explore">
                {editorial.explore[locale]}<ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="day-drive-marquee">
        <div className="day-drive-marquee-track">
          {[0, 1].map((copy) => (
            <p key={copy} {...(copy === 1 ? { "aria-hidden": true } : {})}>
              {services
                .filter((service) => service.slug !== "consultation")
                .map((service) => (
                  <span key={`${copy}-${service.slug}`}>{service.name[locale]}</span>
                ))}
            </p>
          ))}
        </div>
      </div>

      <section className="day-treatments" id="treatments" aria-labelledby="day-menu-title">
        <div className="wrap">
        <div className="day-section-top" data-reveal="">
          <div>
            <h2 className="display" id="day-menu-title">{editorial.treatments[locale]}</h2>
            <Link href={href(locale, "/services")} className="day-inline">
              {editorial.browse[locale]}<ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="day-treatment-guide">
            <p>{t.services.findTitle}</p>
            <Link href={href(locale, "/find")} className="day-inline">
              {editorial.guideJump[locale]}<ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
        <div className="day-treatment-grid">
          {treatmentGroups.map((group, index) => (
            <article
              key={group.id}
              id={`menu-${group.id}`}
              className={`day-treatment day-treatment--${group.id}`}
              data-reveal=""
              data-reveal-delay={String(Math.min(index, 3))}
            >
              <div className="day-treatment-photo" data-reveal="media" data-reveal-from="up" data-parallax="">
                <Image src={group.image} alt={group.alt[locale]} fill sizes="(min-width: 760px) 45vw, 78vw"
                  className={`object-cover ${group.focus}`} />
              </div>
              <h3 className="display">
                <Link href={href(locale, `/services?group=${group.id}`)}>
                  <span className="day-treatment-name">
                    <span className="day-number" aria-hidden="true">0{index + 1}</span>
                    <span><Amp>{group.title[locale]}</Amp></span>
                  </span>
                  <ArrowUpRight aria-hidden="true" size={20} />
                </Link>
              </h3>
              <div className="day-treatment-text" data-reveal="" data-reveal-delay="1">
                <p>{group.text[locale]}</p>
                <ul>
                  {group.slugs.map((slug) => {
                    const service = getService(slug);
                    return service ? (
                      <li key={slug}>
                        <Link className="day-inline" href={href(locale, `/services/${slug}`)}>{service.name[locale]}</Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
            </article>
          ))}
        </div>
        </div>
      </section>

      <section className="day-drive" aria-labelledby="day-drive-title">
        <div className="wrap day-drive-head" data-reveal="">
          <h2 className="display" id="day-drive-title">{editorial.driveTitle[locale]}</h2>
          <p>{editorial.driveBody[locale]}</p>
        </div>
        <div className="day-drive-viewport">
          <div className="day-drive-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="day-drive-set" {...(copy === 1 ? { "aria-hidden": true } : {})}>
                {driveFrames.map((frame) => {
                  const service = getService(frame.slug);
                  if (!service) return null;
                  return (
                    <Link key={`${copy}-${frame.slug}`} href={href(locale, `/services/${frame.slug}`)} className="day-drive-card" tabIndex={copy === 1 ? -1 : undefined}>
                      <Image
                        src={frame.src}
                        alt=""
                        fill
                        unoptimized
                        sizes="(min-width: 760px) 22rem, 78vw"
                        className={`object-cover ${frame.focus}`}
                      />
                      <span>
                        {service.name[locale]}
                        <ArrowUpRight aria-hidden="true" size={18} />
                      </span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="day-practice" aria-labelledby="day-practice-title">
        <div className="wrap day-practice-stage">
          <div className="day-practice-panel" aria-hidden="true" />
          <figure className="day-practice-photo">
            <Image
              src="/photos/new-3.JPG"
              alt=""
              fill
              unoptimized
              sizes="(min-width: 760px) 46vw, 92vw"
              className="object-cover object-[center_16%]"
            />
          </figure>
          <div className="day-practice-copy">
            <h2 className="display" id="day-practice-title">
              <span>{editorial.practiceTitle[locale]}</span>
              <span>{editorial.practiceTitleEnd[locale]}</span>
            </h2>
            <p>{t.home.houseBody}</p>
            <ol className="day-practice-points">
              {t.home.approach.map(([title, body], index) => (
                <li key={title}>
                  <span className="day-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="display">{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
            <Link href={href(locale, "/team")} className="day-practice-link">{editorial.storyLink[locale]}</Link>
          </div>
        </div>
      </section>

      <section className="day-results" aria-labelledby="day-results-title">
        <BeforeAfter
          kicker={editorial.resultsKicker[locale]}
          title={editorial.resultsTitle[locale]}
          titleEnd={editorial.resultsTitleEnd[locale]}
          lead={editorial.resultsLead[locale]}
          pairs={resultPairs.map((pair, index) => ({
            ...pair,
            label: pair.label[locale],
            note: editorial.resultsCases[index][locale],
          }))}
          beforeLabel={editorial.resultsBefore[locale]}
          afterLabel={editorial.resultsAfter[locale]}
        />
      </section>

      <section className="day-arrival" aria-labelledby="day-story-title">
        <div className="wrap day-arrival-lead">
          <figure className="day-arrival-photo">
            <Image
              src="/photos/new-4.JPG"
              alt={editorial.storyPhoto[locale]}
              fill
              unoptimized
              sizes="(min-width: 800px) 38vw, 92vw"
              className="object-cover object-[center_22%]"
            />
          </figure>
          <div className="day-arrival-copy">
            <p className="day-label">{t.nav.first}</p>
            <h2 className="display" id="day-story-title">
              <span>{editorial.storyTitle[locale]}</span>
              <mark>{editorial.storyTitleEnd[locale]}</mark>
            </h2>
            <p>{t.home.quoteBody}</p>
            <div className="day-arrival-links">
              <Link href={href(locale, "/first-visit")} className="day-inline">{t.home.visitLink}<ArrowUpRight aria-hidden="true" size={16} /></Link>
            </div>
          </div>
        </div>

        <div className="wrap day-arrival-path">
          <ol className="day-arrival-steps">
            {t.home.visitSteps.map((step, index) => (
              <li key={step}>
                <span className="day-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <p className="display">{step}</p>
              </li>
            ))}
          </ol>
          <div className="day-arrival-fee">
            <p className="day-label">{t.first.feeLabel}</p>
            <p className="display day-arrival-price">{consultationPrice}</p>
            <p>{t.first.creditNote}</p>
            <Link href={href(locale, "/pricing")} className="day-inline">{t.home.prices}<ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="day-location" aria-labelledby="day-location-title">
        <div className="wrap day-location-grid">
          <div className="day-location-copy">
            <p className="day-label">{t.home.kicker}</p>
            <h2 className="display" id="day-location-title">
              <span>{editorial.location[locale]}</span>
              <mark>{editorial.locationEnd[locale]}</mark>
            </h2>
            <address>{clinic.street}<br />{clinic.cityLine}</address>
            <ul className="day-location-facts">
              <li>
                <span className="day-label">{editorial.hoursLabel[locale]}</span>
                <p>{clinic.hours[locale]}</p>
              </li>
              <li>
                <span className="day-label">{editorial.phoneLabel[locale]}</span>
                <p><a href={clinic.phoneHref}>{clinic.phone}</a></p>
              </li>
            </ul>
            <div className="day-location-actions">
              <BookButton className="day-cover-book">{t.nav.book}<ArrowRight aria-hidden="true" size={16} /></BookButton>
            </div>
          </div>
          <div className="day-location-map">
            <iframe
              title={t.contact.mapTitle}
              src={clinic.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </main>
  );
}
