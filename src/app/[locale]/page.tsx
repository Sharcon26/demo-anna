import { BookButton } from "@/components/book-modal";
import { HomeConcernGuide } from "@/components/home-concern-guide";
import { clinic, concerns, consultationPrice, firstVisitFaq, getService, services, treatmentGroups, tx } from "@/lib/content";
import type { ConcernId } from "@/lib/content";
import { getCopy, metaCopy } from "@/lib/copy";
import { href, isLocale, pageMeta } from "@/lib/locale";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const editorial = {
  headline: tx("A closer", "Красота", "La belleza,"),
  headlineEnd: tx("look.", "в деталях.", "de cerca."),
  specialty: tx(
    "Medical aesthetics in North Miami",
    "Эстетическая медицина в Норт-Майами",
    "Medicina estética en North Miami",
  ),
  photograph: tx("Portrait in daylight", "Портрет при дневном свете", "Retrato a la luz del día"),
  treatments: tx("Explore our treatments", "Наши процедуры", "Nuestros tratamientos"),
  browse: tx("View all treatments", "Смотреть все процедуры", "Ver todos los tratamientos"),
  guideJump: tx("Browse by concern", "Найти по запросу", "Explorar por objetivo"),
  guideTitle: tx("Browse by concern", "Процедуры по запросу", "Explora por objetivo"),
  guideGroup: tx("Choose a concern", "Выберите, что вас беспокоит", "Elige un objetivo"),
  guideTreatments: tx("Related treatments", "Процедуры по запросу", "Tratamientos relacionados"),
  guideBody: tx(
    "Choose a concern to explore. We’ll discuss your options at consultation.",
    "Выберите, что вас беспокоит. Подходящие варианты обсудим на консультации.",
    "Elige un objetivo para explorar las opciones. Las comentaremos en la consulta.",
  ),
  focusLabel: tx("Treatment in focus", "Процедура крупным планом", "Tratamiento en detalle"),
  focusTitle: tx("Beyond volume.", "Не только объём.", "Más allá del volumen."),
  focusBody: tx(
    "Lip filler can also refine the contour, address asymmetry or improve hydration. At your consultation, we’ll talk about which change, if any, makes sense for you.",
    "Филлер используют не только для объёма: он может подчеркнуть контур, скорректировать асимметрию или улучшить увлажнённость. На консультации обсудим, нужны ли вам изменения и какие.",
    "El relleno de labios también puede definir el contorno, corregir asimetrías o mejorar la hidratación. En la consulta hablaremos de tus objetivos y de si tiene sentido hacer algún cambio.",
  ),
  focusLink: tx("Explore lip filler", "Подробнее о филлерах губ", "Conoce el relleno de labios"),
  focusPhoto: tx("Close-up of lips in profile.", "Крупный план губ в профиль.", "Primer plano de los labios de perfil."),
  approach: tx("Our approach", "Наш подход", "Nuestro enfoque"),
  approachTitle: tx("The right choice", "Верное решение", "La decisión correcta"),
  approachTitleEnd: tx("can be to wait.", "иногда — подождать.", "puede ser esperar."),
  approachBody: tx(
    "If a treatment isn’t right for you, we’ll say so. We may suggest another option, or give you time to decide.",
    "Если процедура вам не подходит, мы так и скажем. Предложим другой вариант или дадим время подумать.",
    "Si un tratamiento no te conviene, te lo diremos. Podemos sugerirte otra opción o darte tiempo para decidir.",
  ),
  firstTitle: tx("Start with a conversation.", "Начнём с разговора.", "Empecemos por hablar."),
  faqLink: tx("All first-visit questions", "Все вопросы о первом визите", "Todas las preguntas sobre la primera visita"),
  location: tx("On Biscayne Boulevard.", "На Бискейн-бульваре.", "En Biscayne Boulevard."),
  addressLabel: tx("Find us", "Адрес", "Dónde estamos"),
  hoursLabel: tx("Hours", "Часы работы", "Horario"),
  phoneLabel: tx("Call us", "Телефон", "Llámanos"),
  reception: tx(
    "Interior concept with a silver reception desk and the MED YOU SPA wordmark.",
    "Концепция интерьера: серебристая стойка приёма и логотип MED YOU SPA.",
    "Concepto de interior con un mostrador plateado y el logotipo de MED YOU SPA.",
  ),
};

const concernPhotos: Record<ConcernId, string> = {
  lines: "/photos/svc-neurotoxins.webp",
  volume: "/photos/svc-dermal-fillers.webp",
  lips: "/photos/svc-lip-filler.webp",
  skin: "/photos/svc-facials-peels.webp",
  pigment: "/photos/svc-aerolase-laser.webp",
  acne: "/photos/svc-aerolase-laser.webp",
  body: "/photos/svc-body.webp",
  wellness: "/photos/wellness-calm.webp",
};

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
  const faq = [firstVisitFaq[0].items[0], firstVisitFaq[0].items[3], firstVisitFaq[1].items[1]];
  const spotlight = getService("lip-filler");
  const guide = concerns
    .map((concern) => ({
      id: concern.id,
      label: concern.label[locale],
      note: concern.note[locale],
      photo: concernPhotos[concern.id],
      treatments: services
        .filter((service) => service.concerns.includes(concern.id))
        .map((service) => ({
          href: href(locale, `/services/${service.slug}`),
          name: service.name[locale],
        })),
    }))
    .filter((entry) => entry.treatments.length > 0);

  return (
    <main className="day-home">
      <section className="day-cover-band" aria-labelledby="day-cover-title">
        <div className="wrap day-cover">
          <div className="day-cover-intro">
            <h1 className="display" id="day-cover-title">
              {editorial.headline[locale]}{" "}
              <span>{editorial.headlineEnd[locale]}</span>
            </h1>
            <p className="day-cover-caption">{editorial.specialty[locale]}</p>
            <BookButton className="btn day-book day-cover-book">
              {t.nav.book}<ArrowRight aria-hidden="true" size={16} />
            </BookButton>
          </div>
          <div className="day-cover-photo">
            <Image src="/photos/start-band.webp" alt={editorial.photograph[locale]} fill priority
              sizes="(min-width: 1660px) 530px, (min-width: 760px) 35vw, 68vw" />
          </div>
          <div className="day-cover-detail">
            <Image src="/photos/book-portrait.jpg" alt="" fill
              sizes="(min-width: 1660px) 260px, (min-width: 760px) 19vw, 23vw" />
          </div>
        </div>
      </section>

      <section className="wrap day-treatments" id="treatments" aria-labelledby="day-menu-title">
        <div className="day-section-top">
          <div>
            <h2 className="display" id="day-menu-title">{editorial.treatments[locale]}</h2>
            <Link href={href(locale, "/services")} className="day-inline">
              {editorial.browse[locale]}<ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          {guide.length > 0 ? (
            <div className="day-treatment-guide">
              <p>{t.services.findTitle}</p>
              <a href="#treatment-guide" className="day-inline">
                {editorial.guideJump[locale]}<ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
          ) : null}
        </div>
        <div className="day-treatment-grid">
          {treatmentGroups.map((group, index) => (
            <article key={group.id} id={`menu-${group.id}`} className={`day-treatment day-treatment--${group.id}`}>
              <div className="day-treatment-photo">
                <Image src={group.image} alt={group.alt[locale]} fill sizes="(min-width: 760px) 45vw, 100vw"
                  className={`object-cover ${group.focus}`} />
              </div>
              <div className="day-treatment-text">
                <h3 className="display">
                  <Link href={href(locale, `/services?group=${group.id}`)}>
                    <span className="day-number" aria-hidden="true">0{index + 1}</span>
                    <span>{group.title[locale]}</span>
                    <ArrowUpRight aria-hidden="true" size={21} />
                  </Link>
                </h3>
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
      </section>

      {spotlight ? (
        <section className="day-focus" aria-labelledby="day-focus-title">
          <div className="wrap day-focus-grid">
            <div className="day-focus-photo">
              <Image src="/photos/svc-lip-filler.webp" alt={editorial.focusPhoto[locale]} fill
                sizes="(min-width: 1450px) 690px, (min-width: 760px) 48vw, 91vw" />
            </div>
            <div className="day-focus-copy">
              <p className="day-label">{editorial.focusLabel[locale]}</p>
              <h2 className="display" id="day-focus-title">{editorial.focusTitle[locale]}</h2>
              <p className="day-focus-body">{editorial.focusBody[locale]}</p>
              <Link href={href(locale, `/services/${spotlight.slug}`)} className="day-inline">
                {editorial.focusLink[locale]}<ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <section className="day-approach" aria-labelledby="day-approach-title">
        <div className="wrap day-approach-grid">
          <div className="day-approach-copy">
            <p className="day-label">{editorial.approach[locale]}</p>
            <h2 className="display" id="day-approach-title">
              {editorial.approachTitle[locale]}{" "}
              <em>{editorial.approachTitleEnd[locale]}</em>
            </h2>
            <div className="day-approach-note">
              <p>{editorial.approachBody[locale]}</p>
              <Link href={href(locale, "/team")} className="day-inline">{t.nav.team}<ArrowUpRight aria-hidden="true" size={16} /></Link>
            </div>
          </div>
          <figure>
            <div className="day-approach-photo">
              <Image src="/photos/lounge.webp" alt={t.first.imageAlt} fill
                sizes="(min-width: 1450px) 415px, (min-width: 680px) 31vw, 80vw" />
            </div>
            <figcaption className="day-caption">{t.first.imageCaption}</figcaption>
          </figure>
        </div>
      </section>

      {guide.length > 0 ? (
        <section className="day-guide" id="treatment-guide" aria-labelledby="day-guide-title">
          <div className="wrap">
            <HomeConcernGuide entries={guide} groupLabel={editorial.guideGroup[locale]} treatmentsLabel={editorial.guideTreatments[locale]}>
              <h2 className="display" id="day-guide-title">{editorial.guideTitle[locale]}</h2>
              <p className="day-guide-intro">{editorial.guideBody[locale]}</p>
            </HomeConcernGuide>
          </div>
        </section>
      ) : null}

      <div className="wrap day-visit-spread">
        <section className="day-visit" aria-labelledby="day-visit-title">
          <div className="day-visit-heading">
            <p className="day-label">{t.nav.first}</p>
            <h2 className="display" id="day-visit-title">{editorial.firstTitle[locale]}</h2>
          </div>
          <div className="day-visit-text">
            <ol className="day-steps" role="list">
              {t.home.visitSteps.map((step, index) => (
                <li key={step}>
                  <span className="day-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {step}
                </li>
              ))}
            </ol>
            <Link href={href(locale, "/first-visit")} className="day-inline">{t.home.visitLink}<ArrowUpRight aria-hidden="true" size={16} /></Link>
          </div>
          <div className="day-visit-fee">
            <div className="day-visit-fee-heading">
              <h3 className="day-label">{t.first.feeLabel}</h3>
              <p className="display day-visit-price">{consultationPrice}</p>
            </div>
            <p>{t.first.creditNote}</p>
            <Link href={href(locale, "/pricing")} className="day-inline">{t.home.prices}<ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </section>

        <section className="day-faq" aria-labelledby="day-faq-title">
          <div className="day-faq-heading">
            <h2 className="day-label" id="day-faq-title">{t.home.faq}</h2>
            <Link href={href(locale, "/first-visit#visit-faq-title")} className="day-inline">
              {editorial.faqLink[locale]}<ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div>
            {faq.map((item) => (
              <details key={item.id}>
                <summary>{item.q[locale]}<Plus className="day-faq-toggle" aria-hidden="true" size={17} /></summary>
                <p>{item.a[locale]}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section className="day-location" aria-labelledby="day-location-title">
        <div className="day-location-grid">
          <div className="day-location-copy">
            <p className="day-label">{t.home.kicker}</p>
            <h2 className="display" id="day-location-title">{editorial.location[locale]}</h2>
            <dl className="day-location-details">
              <div>
                <dt className="day-label">{editorial.addressLabel[locale]}</dt>
                <dd><address>{clinic.street}<br />{clinic.cityLine}</address></dd>
              </div>
              <div>
                <dt className="day-label">{editorial.hoursLabel[locale]}</dt>
                <dd>{clinic.hours[locale]}</dd>
              </div>
              <div>
                <dt className="day-label">{editorial.phoneLabel[locale]}</dt>
                <dd><a href={clinic.phoneHref}>{clinic.phone}</a></dd>
              </div>
            </dl>
            <div className="day-location-actions">
              <BookButton className="btn day-book">{t.nav.book}<ArrowRight aria-hidden="true" size={16} /></BookButton>
              <a href={clinic.maps} className="day-inline">{t.contact.directions}<ArrowUpRight aria-hidden="true" size={16} /></a>
            </div>
          </div>
          <figure>
            <div className="day-location-photo">
              <Image src="/reception.jpg" alt={editorial.reception[locale]} fill
                sizes="(min-width: 760px) 50vw, 100vw" />
            </div>
            <figcaption className="day-caption">{t.contact.photoCaption}</figcaption>
          </figure>
        </div>
      </section>
    </main>
  );
}
