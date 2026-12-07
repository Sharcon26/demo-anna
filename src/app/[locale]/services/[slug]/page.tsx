import { BookButton } from "@/components/book-modal";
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
    src: "/photos/svc-dermal-fillers.webp",
    alt: tx(
      "Profile portrait used for facial balancing assessment.",
      "Портрет в профиль — для оценки баланса лица.",
      "Retrato de perfil para evaluar el equilibrio facial.",
    ),
  },
  collagen: {
    src: "/photos/svc-skin-boosters.webp",
    alt: tx(
      "Close view of skin texture.",
      "Крупный план текстуры кожи.",
      "Primer plano de la textura de la piel.",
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
    { id: "approach", name: t.service.approach },
    ...(options.length ? [{ id: "options", name: t.services.options }] : []),
    { id: "concerns", name: t.service.chosen },
    { id: "visit", name: t.service.visit },
    { id: "aftercare", name: t.service.aftercare },
    { id: "questions", name: t.service.questions },
  ];

  return (
    <main className="dl-inner dl-detail">
      <div className="wrap">
        <nav className="dl-crumbs" aria-label={t.service.crumbs}>
          <Link href={href(locale, "/services")}>{t.nav.services}</Link>
          {group ? (
            <>
              <span aria-hidden="true">/</span>
              <Link href={href(locale, `/services?group=${group.id}#catalog`)}>{group.title[locale]}</Link>
            </>
          ) : null}
          <span aria-hidden="true">/</span>
          <span aria-current="page">{service.name[locale]}</span>
        </nav>
      </div>

      <header className={`wrap dl-detail-stage${image ? " dl-detail-illustrated" : ""}`}>
        <div className="dl-detail-copy">
          <h1 className="display dl-title">{service.name[locale]}</h1>
          <p className="dl-copy">{service.summary[locale]}</p>
          <div className="dl-detail-rate">
            <p className="dl-marker">{service.slug === "consultation" ? t.first.feeLabel : t.service.price}</p>
            <p className="dl-rate-value">
              <span className="dl-number">{service.price}</span>
              <small>{service.unit[locale]}</small>
            </p>
          </div>
          <div className="dl-actions">
            <BookButton service={service.slug} className="btn">{t.service.book}</BookButton>
            <Link href={href(locale, group ? `/pricing#${group.id}` : "/pricing#consult-rate-title")} className="dl-link">
              {t.nav.pricing}
            </Link>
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
              className={
                service.slug === "lip-filler"
                  ? "object-[22%_42%]"
                  : service.slug === "dermal-fillers" || service.slug === "facial-balancing"
                    ? "object-[center_28%]"
                    : service.slug === "skin-boosters" || service.slug === "collagen"
                      ? "object-[32%_38%]"
                      : service.slug === "consultation"
                        ? "object-[center_40%]"
                        : service.slug === "body"
                          ? "object-[center_30%]"
                          : service.slug === "iv-therapy"
                            ? "object-[45%_center]"
                            : "object-center"
              }
            />
            {service.slug === "consultation" && (
              <figcaption className="day-image-caption">{t.contact.photoCaption}</figcaption>
            )}
          </figure>
        ) : null}
      </header>

      <div className="wrap dl-detail-grid">
        <nav className="dl-detail-index" aria-label={t.services.learn}>
          <p className="dl-marker">{t.services.learn}</p>
          <ul role="list">
            {sections.map((section) => (
              <li key={section.id}><a href={`#${section.id}`}>{section.name}</a></li>
            ))}
          </ul>
        </nav>
        <article className="dl-detail-article">
          <section id="approach">
            <h2 className="eyebrow">{t.service.approach}</h2>
            <p className="display dl-subheading dl-detail-deck">{detail.promise[locale]}</p>
            <p className="dl-copy">{service.body[locale]}</p>
          </section>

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
                  <span className="dl-marker" aria-hidden="true">0{index + 1}</span>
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

      </div>

      {related.length ? (
        <section className="wrap dl-related">
          <h2 className="display dl-subheading">{t.service.related}</h2>
          <ul className="dl-related-list" role="list">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={href(locale, `/services/${item.slug}`)}>
                  <span>{item.name[locale]}</span>
                  <span className="dl-arrow" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="dl-end">
        <div className="wrap dl-end-grid">
          <div>
            <p className="eyebrow">{t.services.closeKicker}</p>
            <h2 className="display dl-heading">{t.service.closeTitle}</h2>
            <p className="dl-copy">{t.service.closeBody}</p>
            <p className="dl-fine">{t.service.note}</p>
          </div>
          <div className="dl-actions">
            <BookButton service={service.slug} className="btn">
              {t.service.book}
            </BookButton>
            <Link href={href(locale, "/first-visit")} className="dl-link">
              {t.nav.first}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
