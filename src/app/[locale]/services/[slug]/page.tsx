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
      "Reception desk where consultations begin.",
      "Стойка ресепшен, с которой начинается консультация.",
      "Recepción donde comienza la consulta.",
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

  return (
    <main>
      <div className="wrap pt-8 md:pt-10">
        <nav className="service-crumbs" aria-label={t.service.crumbs} data-reveal="" data-reveal-eager="">
          <Link href={href(locale, "/services")}>{t.nav.services}</Link>
          {group ? (
            <>
              <span aria-hidden="true">/</span>
              <Link href={href(locale, `/services?group=${group.id}`)}>{group.title[locale]}</Link>
            </>
          ) : null}
          <span aria-hidden="true">/</span>
          <span aria-current="page">{service.name[locale]}</span>
        </nav>
      </div>

      <div className="wrap service-stage">
        <div className="pb-2">
          <h1 className="display mt-5 text-[clamp(3rem,6vw,5.8rem)]" data-reveal="" data-reveal-eager="" data-reveal-delay="1">
            {service.name[locale]}
          </h1>
          <p className="lede mt-6 max-w-md" data-reveal="" data-reveal-eager="" data-reveal-delay="2">
            {service.summary[locale]}
          </p>
          {!image ? (
            <div className="price-stamp mt-8 w-fit" data-reveal="" data-reveal-eager="" data-reveal-delay="3">
              <span className="eyebrow">{t.service.price}</span>
              <span className="price">{service.price}</span>
              <small className="mt-2 block text-xs tracking-[0.08em] uppercase">{service.unit[locale]}</small>
            </div>
          ) : null}
        </div>
        {image ? (
          <figure className="shot service-frame" data-reveal="media" data-reveal-from="right" data-reveal-eager="" data-parallax="">
            <Image
              src={image.src}
              alt={image.alt[locale]}
              fill
              priority
              sizes="(min-width: 900px) 46vw, 100vw"
              className={`object-cover ${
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
              }`}
            />
            <div className="price-stamp">
              <span className="eyebrow">{t.service.price}</span>
              <span className="price">{service.price}</span>
              <small className="mt-2 block text-xs tracking-[0.08em] uppercase">{service.unit[locale]}</small>
            </div>
          </figure>
        ) : null}
      </div>

      <div className="wrap service-grid mt-14">
        <article className="service-article" data-reveal="">
          <section>
            <h2 className="eyebrow">{t.service.approach}</h2>
            <p className="lede mt-4">{detail.promise[locale]}</p>
            <p className="prose mt-5">{service.body[locale]}</p>
          </section>

          {options.length ? (
            <section>
              <h2 className="eyebrow">{t.services.options}</h2>
              <ul className="svc-options is-detail mt-4">
                {options.map((item) => (
                  <li key={item.id}>
                    <div className="svc-option-copy">
                      <p className="svc-option-name">{item.name[locale]}</p>
                      <p className="svc-option-detail">{item.detail[locale]}</p>
                    </div>
                    <p className="svc-option-price">{item.price}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section>
            <h2 className="eyebrow">{t.service.chosen}</h2>
            <ul className="service-points mt-4">
              {service.chosen[locale].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="eyebrow">{t.service.visit}</h2>
            <ol className="service-visit mt-5">
              {detail.visit[locale].map((step, index) => (
                <li key={step}>
                  <span>0{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="eyebrow">{t.service.aftercare}</h2>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-7 text-warm">{detail.aftercare[locale]}</p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-warm">{t.service.note}</p>
          </section>

          <section>
            <h2 className="eyebrow">{t.service.questions}</h2>
            <div className="faq mt-4 max-w-xl">
              {service.faqs[locale].map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p className="mt-3 text-sm leading-6">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </article>

        <aside className="service-aside sheet h-fit lg:sticky lg:top-28" data-reveal="" data-reveal-delay="1">
          <p className="eyebrow">{t.service.price}</p>
          <p className="price mt-2 text-5xl">{service.price}</p>
          <p className="mt-2 text-xs tracking-[0.08em] uppercase text-warm">{service.unit[locale]}</p>
          <BookButton service={service.slug} className="btn mt-6 w-full">
            {t.service.book}
          </BookButton>
          <p className="mt-4 text-sm leading-6 text-warm">{t.service.note}</p>
          {related.length ? (
            <div className="mt-8 border-t border-line pt-6">
              <p className="eyebrow">{t.service.related}</p>
              <div className="mt-2">
                {related.map((item) => (
                  <Link key={item.slug} href={href(locale, `/services/${item.slug}`)} className="index-row">
                    <span className="display text-2xl">{item.name[locale]}</span>
                    <span className="price text-2xl">{item.price}</span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </aside>
      </div>

      <section className="service-close tex-dark-arcs">
        <div className="wrap service-close-grid">
          <div data-reveal="">
            <p className="eyebrow">{t.services.closeKicker}</p>
            <h2 className="display mt-4 text-[clamp(2.2rem,4vw,3.6rem)]">{t.service.closeTitle}</h2>
            <p className="mt-4 max-w-lg text-[1.05rem] leading-7">{t.service.closeBody}</p>
          </div>
          <div className="service-close-actions" data-reveal="" data-reveal-delay="1">
            <BookButton service={service.slug} className="btn">
              {t.service.book}
            </BookButton>
            <Link href={href(locale, "/first-visit")} className="btn-text">
              {t.nav.first}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
