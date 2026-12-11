import { Amp } from "@/components/amp";
import { BookButton } from "@/components/book-modal";
import { InlineLink, InnerClose } from "@/components/inner";
import {
  getService,
  getServiceDetail,
  getServiceOptions,
  groupServices,
  services,
  treatmentGroups,
  tx,
  type L10n,
} from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, isLocale, locales, pageMeta, type Locale } from "@/lib/locale";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const images: Record<string, { src: string; alt: L10n }> = {
  neurotoxins: {
    src: "/photos/svc-neurotoxins.webp",
    alt: tx(
      "Close view of a forehead during an injection.",
      "Крупный план лба во время инъекции.",
      "Primer plano de la frente durante una inyección.",
    ),
  },
  "dermal-fillers": {
    src: "/photos/svc-dermal-fillers.webp",
    alt: tx(
      "Profile portrait of a face.",
      "Портрет лица в профиль.",
      "Retrato de un rostro de perfil.",
    ),
  },
  "lip-filler": {
    src: "/photos/svc-lip-filler.webp",
    alt: tx(
      "Close portrait of lips.",
      "Крупный план губ.",
      "Retrato cercano de los labios.",
    ),
  },
  aerolase: {
    src: "/photos/svc-aerolase-laser.webp",
    alt: tx(
      "A laser handpiece held near a cheek.",
      "Лазерная насадка у щеки.",
      "Una pieza de láser junto a una mejilla.",
    ),
  },
  "skin-boosters": {
    src: "/photos/svc-skin-boosters.webp",
    alt: tx(
      "A drop of serum on skin.",
      "Капля сыворотки на коже.",
      "Una gota de sérum sobre la piel.",
    ),
  },
  "facial-balancing": {
    src: "/photos/model-full.webp",
    alt: tx(
      "Portrait of a woman looking over her shoulder.",
      "Портрет женщины, смотрящей через плечо.",
      "Retrato de una mujer mirando por encima del hombro.",
    ),
  },
  collagen: {
    src: "/photos/start-band.webp",
    alt: tx(
      "A face half-hidden behind pale fabric.",
      "Лицо, наполовину скрытое светлой тканью.",
      "Un rostro medio oculto tras una tela clara.",
    ),
  },
  body: {
    src: "/photos/svc-body.webp",
    alt: tx(
      "A profile with the neck and bare shoulder in soft light.",
      "Профиль: шея и открытое плечо в мягком свете.",
      "Un perfil con el cuello y el hombro descubierto con luz suave.",
    ),
  },
  "iv-therapy": {
    src: "/photos/svc-iv-therapy.webp",
    alt: tx(
      "An IV line in soft daylight.",
      "Капельница в мягком дневном свете.",
      "Una vía de suero con luz natural suave.",
    ),
  },
  consultation: {
    src: "/reception.jpg",
    alt: tx(
      "Silver reception desk in the interior concept.",
      "Серебристая стойка приёма на рендере интерьера.",
      "Mostrador plateado del concepto de interior.",
    ),
  },
};

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((service) => ({ locale, slug: service.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!isLocale(locale) || !service) return {};
  return pageMeta(locale, `/services/${slug}`, service.name[locale], service.summary[locale]);
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const service = getService(slug);
  if (!service) notFound();
  const t = getCopy(locale);
  const image = images[service.slug];
  const options = getServiceOptions(service.slug);
  const detail = getServiceDetail(service.slug);
  const group = treatmentGroups.find((item) => item.slugs.includes(service.slug));
  const siblings = group ? groupServices(group.id).filter((item) => item.slug !== service.slug) : [];
  const related = (siblings.length
    ? siblings
    : services.filter(
        (item) => item.slug !== service.slug && item.concerns.some((id) => service.concerns.includes(id)),
      )
  ).slice(0, 3);
  const sections = [
    ...(options.length ? [{ id: "options", name: t.services.options }] : []),
    { id: "approach", name: t.service.approach },
    { id: "concerns", name: t.service.chosen },
    { id: "visit", name: t.service.visit },
    { id: "aftercare", name: t.service.aftercare },
    { id: "questions", name: t.service.questions },
  ];

  const focus = (slugName: string) =>
    slugName === "lip-filler"
      ? "object-[22%_42%]"
      : slugName === "dermal-fillers"
        ? "object-[center_28%]"
        : slugName === "facial-balancing"
          ? "object-[center_20%]"
          : slugName === "collagen"
            ? "object-[center_55%]"
            : slugName === "skin-boosters"
              ? "object-[32%_38%]"
          : slugName === "consultation"
            ? "object-[center_40%]"
            : slugName === "body"
              ? "object-[center_30%]"
              : slugName === "iv-therapy"
                ? "object-[45%_center]"
                : "object-center";

  return (
    <main className="dl-inner dl-detail">
      <div className="wrap">
        <nav className="dl-crumbs" aria-label={t.service.crumbs}>
          <Link href={href(locale, "/services")}>{t.nav.services}</Link>
          {group ? (
            <>
              <span aria-hidden="true">/</span>
              <Link href={href(locale, `/services#${group.id}`)}>{group.title[locale]}</Link>
            </>
          ) : null}
          <span aria-hidden="true">/</span>
          <span aria-current="page">{service.name[locale]}</span>
        </nav>
      </div>

      <header className={`wrap dl-detail-stage${image ? " dl-detail-illustrated" : ""}`}>
        <div className="dl-detail-copy">
          <h1 className="display dl-hero-title dl-detail-title">
            <Amp>{service.name[locale]}</Amp>
          </h1>
          <p className="dl-hero-lead">{service.summary[locale]}</p>
          <p className="dl-detail-rate">
            <span className="day-label">{t.service.price}</span>
            <span className="dl-number">{service.price}</span>
            <small>{service.unit[locale]}</small>
          </p>
          <div className="dl-close-actions">
            <BookButton service={service.slug} className="dl-btn">
              {t.service.book}
              <ArrowRight aria-hidden="true" size={16} />
            </BookButton>
            {options.length ? (
              <a href="#options" className="day-inline">
                {t.service.allPrices}
                <ArrowRight aria-hidden="true" size={16} />
              </a>
            ) : service.slug === "consultation" ? (
              <InlineLink locale={locale} to="/first-visit">{t.nav.first}</InlineLink>
            ) : null}
          </div>
        </div>
        {image ? (
          <figure className="dl-media dl-detail-photo">
            <Image
              src={image.src}
              alt={image.alt[locale]}
              fill
              priority
              sizes="(min-width: 800px) 46vw, 100vw"
              className={focus(service.slug)}
            />
            {service.slug === "consultation" && (
              <figcaption className="day-image-caption">{t.contact.photoCaption}</figcaption>
            )}
          </figure>
        ) : null}
      </header>

      <nav className="dl-index-nav dl-detail-index" aria-label={t.services.learn}>
        <ul role="list" className="wrap">
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.name}</a>
            </li>
          ))}
        </ul>
      </nav>

      <article className="wrap dl-detail-article">
        {options.length ? (
          <section id="options">
            <h2 className="display dl-subheading">{t.services.options}</h2>
            <ul className="dl-option-list" role="list">
              {options.map((item) => (
                <li key={item.id} className="dl-option-row">
                  <span>
                    <strong>{item.name[locale]}</strong>
                    <small>{item.detail[locale]}</small>
                  </span>
                  <span className="dl-option-price">{item.price}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section id="approach" className="dl-detail-lead">
          <h2 className="day-label">{t.service.approach}</h2>
          <div>
            <p className="display dl-detail-deck">{detail.promise[locale]}</p>
            <p className="dl-copy">{service.body[locale]}</p>
          </div>
        </section>

        <section id="concerns">
          <h2 className="display dl-subheading">{t.service.chosen}</h2>
          <ul className="dl-bullets" role="list">
            {service.chosen[locale].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section id="visit">
          <h2 className="display dl-subheading">{t.service.visit}</h2>
          <ol className="dl-steps" role="list">
            {detail.visit[locale].map((step, index) => (
              <li key={step}>
                <span className="day-number" aria-hidden="true">0{index + 1}</span>
                <p className="dl-copy">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="aftercare">
          <h2 className="display dl-subheading">{t.service.aftercare}</h2>
          <p className="dl-copy">{detail.aftercare[locale]}</p>
        </section>

        <section id="questions">
          <h2 className="display dl-subheading">{t.service.questions}</h2>
          <div className="dl-faq">
            {service.faqs[locale].map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p className="dl-copy">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </article>

      {related.length ? (
        <section className="wrap dl-related" aria-labelledby="related-title">
          <h2 id="related-title" className="display dl-related-title">{t.service.related}</h2>
          <ul className="dl-related-cards" role="list">
            {related.map((item) => {
              const picture = images[item.slug];
              return (
                <li key={item.slug}>
                  <Link href={href(locale, `/services/${item.slug}`)}>
                    {picture ? (
                      <span className="dl-related-photo">
                        <Image src={picture.src} alt="" fill sizes="(min-width: 760px) 30vw, 100vw" className={focus(item.slug)} />
                      </span>
                    ) : null}
                    <span className="dl-related-name">
                      <span>
                        <Amp>{item.name[locale]}</Amp>
                      </span>
                      <ArrowUpRight aria-hidden="true" size={18} />
                    </span>
                    <span className="dl-related-price">
                      {item.price} <small>{item.unit[locale]}</small>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <InnerClose
        locale={locale}
        title={closeCopy.title[locale]}
        accent={closeCopy.accent[locale]}
        body={t.service.closeBody}
        note={t.service.note}
        service={service.slug}
        link={{ href: "/first-visit", label: t.nav.first }}
        image="/photos/new-3.JPG"
        imageAlt={closeCopy.alt[locale]}
        focus="50% 22%"
      />
    </main>
  );
}

const closeCopy = {
  title: tx("Ready to talk", "Готовы обсудить", "¿Hablamos"),
  accent: tx("it through?", "свой план?", "de tu plan?"),
  alt: tx("Two women leaning together in a bright studio.", "Две женщины рядом в светлой студии.", "Dos mujeres juntas en un estudio luminoso."),
};
