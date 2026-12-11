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
  findLink: tx("Not sure what you need?", "Не знаете, что выбрать?", "¿No sabes qué necesitas?"),
  driveTitle: tx("Across the clinic.", "По клинике.", "Por la clínica."),
  driveLink: tx("All treatments and prices", "Все процедуры и цены", "Todos los tratamientos y precios"),
  practiceTitle: tx("How we", "Как мы", "Cómo"),
  practiceTitleEnd: tx("work.", "работаем.", "trabajamos."),
  houseBody: tx(
    "A private clinic in North Miami. We look at your face first, then decide what to do — and whether to do anything at all.",
    "Частная клиника в Норт-Майами. Сначала смотрим на ваше лицо, потом решаем, что делать — и нужно ли что-то делать вообще.",
    "Una clínica privada en North Miami. Primero miramos tu rostro; después decidimos qué hacer, y si hace falta hacer algo.",
  ),
  approach: [
    {
      title: tx("Your face first.", "Сначала — ваше лицо.", "Primero, tu rostro."),
      body: tx(
        "We plan from your features and proportions, not from a trend or someone else's photo.",
        "План строим от ваших черт и пропорций, а не от моды или чужого фото.",
        "Planificamos a partir de tus rasgos y proporciones, no de una moda ni de la foto de otra persona.",
      ),
    },
    {
      title: tx("Still you.", "Вы остаётесь собой.", "Sigues siendo tú."),
      body: tx(
        "A rested face that still moves. If a change would look overdone, we'll say so before we start.",
        "Лицо отдохнувшее и живое. Если результат будет выглядеть «сделанным», скажем до начала.",
        "Un rostro descansado que se sigue moviendo. Si un cambio se notaría demasiado, te lo decimos antes de empezar.",
      ),
    },
    {
      title: tx("One team, start to finish.", "Одна команда от начала до конца.", "Un mismo equipo, de principio a fin."),
      body: tx(
        "More than one clinician may look at your plan, and the same team sees you at follow-up.",
        "План может смотреть не один специалист, а на контрольный визит вы придёте к той же команде.",
        "Más de un profesional puede revisar tu plan, y en el seguimiento te ve el mismo equipo.",
      ),
    },
  ],
  storyLink: tx("Who you'll meet", "С кем вы встретитесь", "A quién vas a conocer"),
  resultsTitle: tx("Before", "До", "Antes"),
  resultsTitleEnd: tx("and after.", "и после.", "y después."),
  resultsLead: tx(
    "Most plans start in one of three places: the lips, the lines that move, or the skin itself.",
    "Чаще всего план начинается с одного из трёх: губы, мимические морщины или сама кожа.",
    "Casi todos los planes empiezan por uno de estos tres: los labios, las líneas de expresión o la piel.",
  ),
  resultsCases: [
    tx("More shape, still your proportions.", "Больше формы, пропорции — ваши.", "Más forma, con tus proporciones."),
    tx("Softer lines, same expressions.", "Морщины мягче, мимика та же.", "Líneas más suaves, la misma expresión."),
    tx(
      "Even tone and texture, when skin is the issue.",
      "Ровнее тон и текстура — если дело в коже.",
      "Tono y textura más uniformes, cuando el tema es la piel.",
    ),
  ],
  resultsNote: tx(
    "Illustrative images. Individual results vary.",
    "Иллюстративные изображения. Результат у каждого свой.",
    "Imágenes ilustrativas. Los resultados varían en cada persona.",
  ),
  resultsBefore: tx("Before", "До", "Antes"),
  resultsAfter: tx("After", "После", "Después"),
  storyTitle: tx("Your first visit", "Первый визит —", "Tu primera visita"),
  storyTitleEnd: tx("is a consultation.", "консультация.", "es una consulta."),
  quoteBody: tx(
    "Tell us what you want to change. We look, walk you through the options and name the cost before anything begins. You don't have to treat the same day.",
    "Расскажите, что хотите изменить. Мы посмотрим, разберём варианты и назовём цену до начала. Делать процедуру в тот же день не обязательно.",
    "Cuéntanos qué quieres cambiar. Miramos, repasamos las opciones y te decimos el precio antes de empezar. No tienes que tratarte el mismo día.",
  ),
  perVisit: tx("per visit", "за визит", "por visita"),
  bookConsult: tx("Book a consultation", "Записаться на консультацию", "Reserva tu consulta"),
  visitLink: tx("How a first visit works", "Как проходит первый визит", "Cómo es la primera visita"),
  visitSteps: [
    {
      title: tx("What brings you in.", "С чем вы пришли.", "Qué te trae."),
      note: tx(
        "Your goals, your health, anything you've had done before.",
        "Ваши цели, здоровье и процедуры, которые уже делали.",
        "Tus objetivos, tu salud y lo que te hayas hecho antes.",
      ),
    },
    {
      title: tx("Meet your provider.", "Встреча с врачом.", "Conoce a tu profesional."),
      note: tx(
        "They look at your skin and features before suggesting anything.",
        "Врач смотрит кожу и черты лица, прежде чем что-то предлагать.",
        "Revisa tu piel y tus rasgos antes de sugerir nada.",
      ),
    },
    {
      title: tx("A plan and a price.", "План и цена.", "Un plan y un precio."),
      note: tx(
        "What we'd do, what it costs, how recovery goes. You can decide later.",
        "Что делать, сколько стоит, как пройдёт восстановление. Решать можно потом.",
        "Qué haríamos, cuánto cuesta y cómo es la recuperación. Puedes decidir después.",
      ),
    },
  ],
  location: tx("On Biscayne", "На Бискейн", "En Biscayne"),
  locationEnd: tx("Boulevard.", "бульваре.", "Boulevard."),
  languages: tx(
    "We speak English, Russian and Spanish.",
    "Говорим по‑английски, по‑русски и по‑испански.",
    "Hablamos inglés, ruso y español.",
  ),
  directions: tx("Directions", "Маршрут", "Cómo llegar"),
};

const resultPairs = [
  { id: "lips", label: tx("Lips", "Губы", "Labios"), before: "/photos/ba-lips-before.jpg", after: "/photos/ba-lips-after.jpg" },
  { id: "lines", label: tx("Lines", "Морщины", "Líneas"), before: "/photos/ba-lines-before.jpg", after: "/photos/ba-lines-after.jpg" },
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
          <Link href={href(locale, "/find")} className="day-inline day-treatments-find">
            {editorial.findLink[locale]}<ArrowRight aria-hidden="true" size={16} />
          </Link>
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
                <Link href={href(locale, `/services#${group.id}`)}>
                  <span className="day-treatment-name">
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
          <Link href={href(locale, "/services")} className="day-drive-link">
            {editorial.driveLink[locale]}<ArrowRight aria-hidden="true" size={16} />
          </Link>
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

      <section className="day-principles" aria-labelledby="day-principles-title">
        <div className="wrap">
          <div className="day-principles-head" data-reveal="">
            <h2 className="display" id="day-principles-title">
              <span>{editorial.practiceTitle[locale]}</span>
              <mark>{editorial.practiceTitleEnd[locale]}</mark>
            </h2>
            <div className="day-principles-intro">
              <p>{editorial.houseBody[locale]}</p>
              <Link href={href(locale, "/team")} className="day-inline">
                {editorial.storyLink[locale]}<ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
          <ol className="day-principles-list">
            {editorial.approach.map((item, index) => (
              <li key={item.title.en} data-reveal="" data-reveal-delay={String(index)}>
                <span className="day-principles-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="display">{item.title[locale]}</h3>
                <p>{item.body[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="day-proof" aria-labelledby="day-proof-title">
        <BeforeAfter
          titleId="day-proof-title"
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
          disclaimer={editorial.resultsNote[locale]}
        />
      </section>

      <section className="day-visit" aria-labelledby="day-visit-title">
        <div className="wrap">
          <div className="day-visit-top">
            <div className="day-visit-copy" data-reveal="">
              <h2 className="display" id="day-visit-title">
                <span>{editorial.storyTitle[locale]}</span>
                <mark>{editorial.storyTitleEnd[locale]}</mark>
              </h2>
              <p>{editorial.quoteBody[locale]}</p>
            </div>
            <div className="day-visit-fee" data-reveal="" data-reveal-delay="1">
              <p className="day-visit-price">
                <span className="display">{consultationPrice}</span>
                <span className="day-visit-per">{editorial.perVisit[locale]}</span>
              </p>
              <p className="day-visit-credit">{t.first.creditNote}</p>
              <div className="day-visit-actions">
                <BookButton service="consultation" className="dl-btn">
                  {editorial.bookConsult[locale]}<ArrowRight aria-hidden="true" size={16} />
                </BookButton>
                <Link href={href(locale, "/first-visit")} className="day-inline">
                  {editorial.visitLink[locale]}<ArrowRight aria-hidden="true" size={16} />
                </Link>
              </div>
            </div>
          </div>
          <ol className="day-visit-rail">
            {editorial.visitSteps.map((step, index) => (
              <li key={step.title.en} data-reveal="" data-reveal-delay={String(index)}>
                <span className="day-visit-dot" aria-hidden="true" />
                <span className="day-visit-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <p className="display">{step.title[locale]}</p>
                <p className="day-visit-note">{step.note[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="day-where" aria-labelledby="day-where-title">
        <div className="wrap day-where-overlay">
          <div className="day-where-card">
            <h2 className="display" id="day-where-title">
              <span>{editorial.location[locale]}</span>
              <mark>{editorial.locationEnd[locale]}</mark>
            </h2>
            <address>{clinic.street}<br />{clinic.cityLine}</address>
            <ul className="day-where-facts">
              <li>{clinic.hours[locale]}</li>
              <li><a href={clinic.phoneHref}>{clinic.phone}</a></li>
              <li>{editorial.languages[locale]}</li>
            </ul>
            <div className="day-where-actions">
              <BookButton className="dl-btn dl-btn-dark">{t.nav.book}<ArrowRight aria-hidden="true" size={16} /></BookButton>
              <a href={clinic.maps} target="_blank" rel="noopener noreferrer" className="day-inline">
                {editorial.directions[locale]}<ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="day-where-map">
          <iframe
            title={t.contact.mapTitle}
            src={clinic.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </main>
  );
}
