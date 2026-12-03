import { clinic, getService, treatmentGroups, tx } from "@/lib/content";
import { getCopy, metaCopy } from "@/lib/copy";
import { href, isLocale, pageMeta } from "@/lib/locale";
import { priceTiles } from "@/lib/showcase";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const meta = metaCopy[locale];
  return {
    ...pageMeta(locale, "/", "Miami med spa", meta.description),
    title: {
      absolute:
        locale === "ru"
          ? "Медицинский спа в Майами: ботокс, филлеры и лазер | MED YOU SPA"
          : locale === "es"
            ? "Medical spa en Miami: bótox, rellenos y láser | MED YOU SPA"
            : "Miami Med Spa: Botox, Fillers & Laser | MED YOU SPA",
    },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const t = getCopy(locale);
  const injectables = treatmentGroups.find((group) => group.id === "injectables")!;
  const skin = treatmentGroups.find((group) => group.id === "skin")!;
  const laser = treatmentGroups.find((group) => group.id === "laser")!;
  const wellness = treatmentGroups.find((group) => group.id === "wellness")!;
  const skinService = getService(skin.slugs[0]);
  const laserService = getService(laser.slugs[0]);

  return (
    <main>
      <section className="stage">
        <div className="wrap stage-inner">
          <div className="stage-copy">
            <p className="place-kicker" data-reveal="" data-reveal-eager="">
              <span className="place-kicker-city">
                <span>{t.home.kickerPlace}</span>
                <span className="place-kicker-accent">{t.home.kickerCity}</span>
              </span>
              <span className="place-kicker-dot" aria-hidden="true" />
              <span className="place-kicker-region">{t.home.kickerRegion}</span>
            </p>
            <h1 className="display mt-5" data-reveal="" data-reveal-eager="" data-reveal-delay="1">
              {t.home.h1a} {t.home.h1b} {t.home.h1c}
            </h1>
            <p className="lede mt-7 max-w-md" data-reveal="" data-reveal-eager="" data-reveal-delay="2">
              {t.home.lead}
            </p>
            <div className="stage-actions mt-8" data-reveal="" data-reveal-eager="" data-reveal-delay="3">
              <Link href={href(locale, "/services")} className="btn">
                {t.home.explore}
              </Link>
              <Link href={href(locale, "/first-visit")} className="btn-text">
                {t.nav.first}
              </Link>
            </div>
          </div>
          <figure className="stage-photo">
            <div
              className="shot stage-frame"
              data-reveal="media"
              data-reveal-from="up"
              data-reveal-eager=""
              data-parallax=""
            >
              <Image
                src="/photos/svc-lip-filler.webp"
                alt={tx(
                  "Close portrait of lips and the lower face.",
                  "Крупный план губ и нижней части лица.",
                  "Retrato cercano de los labios y el tercio inferior.",
                )[locale]}
                fill
                priority
                sizes="(min-width: 900px) 48vw, 100vw"
                className="object-cover object-[22%_42%]"
              />
            </div>
          </figure>
        </div>
      </section>

      <section className="honest tex-dark-arcs">
        <div className="wrap honest-grid py-16 md:py-24">
          <div>
            <p className="eyebrow" data-reveal="">
              {t.nav.first}
            </p>
            <h2 className="display honest-line mt-5" data-reveal="" data-reveal-delay="1">
              {t.home.honestLine}
            </h2>
            <p className="lede mt-6 max-w-md" data-reveal="" data-reveal-delay="2">
              {t.home.honestBody}
            </p>
            <Link href={href(locale, "/first-visit")} className="feature-cta mt-6" data-reveal="" data-reveal-delay="3">
              {t.home.visitLink}
            </Link>
          </div>
          <ol className="visit-points" data-reveal="" data-reveal-delay="2">
            {t.home.visitSteps.map((step, index) => (
              <li key={step}>
                <span>0{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pt-14 pb-10 md:pt-20 md:pb-20">
        <div className="wrap">
          <p className="eyebrow" data-reveal="">
            {t.nav.services}
          </p>
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.6rem,5vw,4.6rem)]" data-reveal="" data-reveal-delay="1">
            {t.home.treatmentsTitle}
          </h2>
        </div>

        <div className="wrap families mt-10">
          <article className="family family-injectables">
            <Link
              href={href(locale, `/services?group=${injectables.id}`)}
              className="family-photo"
              data-reveal="media"
              data-reveal-from="left"
              data-parallax=""
            >
              <Image
                src={injectables.image}
                alt={injectables.alt[locale]}
                fill
                sizes="(min-width: 900px) 48vw, 100vw"
                className={`object-cover ${injectables.focus}`}
              />
              <span className="family-title display">{injectables.title[locale]}</span>
            </Link>
            <div className="family-copy" data-reveal="right" data-reveal-delay="1">
              <p className="family-blurb">{injectables.text[locale]}</p>
              <ul className="family-links">
                {injectables.slugs.map((slug) => {
                  const service = getService(slug);
                  if (!service) return null;
                  return (
                    <li key={slug}>
                      <Link href={href(locale, `/services/${slug}`)}>{service.name[locale]}</Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>

          <div className="family-pair">
            {skinService ? (
              <article className="feature-plate">
                <Link
                  href={href(locale, `/services/${skinService.slug}`)}
                  className="family-photo"
                  data-reveal="media"
                  data-reveal-from="up"
                >
                  <Image
                    src={skin.image}
                    alt={skin.alt[locale]}
                    fill
                    sizes="(min-width: 900px) 42vw, 100vw"
                    className={`object-cover ${skin.focus}`}
                  />
                  <span className="family-title display">{skin.title[locale]}</span>
                </Link>
                <div className="feature-meta" data-reveal="" data-reveal-delay="1">
                  <p className="family-blurb">{skin.text[locale]}</p>
                  <Link href={href(locale, `/services/${skinService.slug}`)} className="feature-cta">
                    {skinService.name[locale]}
                  </Link>
                </div>
              </article>
            ) : null}
            {laserService ? (
              <article className="feature-plate">
                <Link
                  href={href(locale, `/services/${laserService.slug}`)}
                  className="family-photo"
                  data-reveal="media"
                  data-reveal-from="up"
                >
                  <Image
                    src={laser.image}
                    alt={laser.alt[locale]}
                    fill
                    sizes="(min-width: 900px) 42vw, 100vw"
                    className={`object-cover ${laser.focus}`}
                  />
                  <span className="family-title display">{laser.title[locale]}</span>
                </Link>
                <div className="feature-meta" data-reveal="" data-reveal-delay="1">
                  <p className="family-blurb">{laser.text[locale]}</p>
                  <Link href={href(locale, `/services/${laserService.slug}`)} className="feature-cta">
                    {laserService.name[locale]}
                  </Link>
                </div>
              </article>
            ) : null}
          </div>

          <article className="family family-wellness">
            <div className="family-copy wellness-lead" data-reveal="left">
              <h3 className="display text-[clamp(2.4rem,4vw,3.8rem)]">{wellness.title[locale]}</h3>
              <p className="family-blurb mt-4">{wellness.text[locale]}</p>
              <ul className="family-links">
                {wellness.slugs.map((slug) => {
                  const service = getService(slug);
                  if (!service) return null;
                  return (
                    <li key={slug}>
                      <Link href={href(locale, `/services/${slug}`)}>{service.name[locale]}</Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            <Link
              href={href(locale, `/services?group=${wellness.id}`)}
              className="family-photo wellness-still"
              data-reveal="media"
              data-reveal-from="right"
              data-parallax=""
            >
              <Image
                src={wellness.image}
                alt={wellness.alt[locale]}
                fill
                sizes="(min-width: 900px) 40vw, 100vw"
                className={`object-cover ${wellness.focus}`}
              />
            </Link>
          </article>
        </div>
      </section>

      <section className="start-band" aria-labelledby="start-band-title">
        <Image
          src="/photos/start-band.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_38%]"
        />
        <div className="start-band-film" />
        <div className="wrap start-band-copy">
          <h2 id="start-band-title" className="display" data-reveal="">
            {t.home.startTitle}
          </h2>
          <p className="start-formula" data-reveal="" data-reveal-delay="1">
            {t.home.startTerms.map((term, index) => (
              <Fragment key={term}>
                {index > 0 ? " " : null}
                <span className="start-term">
                  {index > 0 ? <span className="start-sign">+</span> : null}
                  {index > 0 ? " " : null}
                  {term}
                </span>
              </Fragment>
            ))}{" "}
            <span className="start-term">
              <span className="start-sign">=</span> {t.home.startResult}
            </span>
          </p>
          <div className="start-band-action" data-reveal="" data-reveal-delay="2">
            <Link href={href(locale, "/find")} className="btn">
              {t.services.findCta}
            </Link>
          </div>
        </div>
      </section>

      <section className="price-panel tex-sage-smoke" aria-labelledby="price-panel-title">
        <div className="wrap">
          <div className="price-panel-frame">
            <h2 id="price-panel-title" className="display" data-reveal="">
              {t.home.pricesTitle}
            </h2>
            <ul className="price-tiles" data-reveal="" data-reveal-delay="1">
              {priceTiles.map((tile) => (
                <li key={tile.slug} className="price-tile">
                  <p className="price-tile-label">{tile.label[locale]}</p>
                  <p className="price">
                    {tile.lead ? <span className="price-tile-lead">{tile.lead[locale]} </span> : null}
                    {tile.price}
                  </p>
                  {tile.unit ? <p className="price-tile-unit">{tile.unit[locale]}</p> : null}
                </li>
              ))}
            </ul>
            <div className="price-panel-foot" data-reveal="" data-reveal-delay="2">
              <p className="price-panel-note">{t.service.note}</p>
              <Link href={href(locale, "/services")} className="btn">
                {t.home.prices}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="team-band tex-dark-rings">
        <figure className="shot team-bleed" data-reveal="media" data-reveal-from="up">
          <Image
            src="/photos/lounge.webp"
            alt={tx("The clinic lounge.", "Лаунж клиники.", "El salón de la clínica.")[locale]}
            fill
            sizes="100vw"
            className="object-cover object-[center_60%]"
          />
        </figure>
        <div className="wrap team-band-copy">
          <p className="eyebrow" data-reveal="">
            {t.nav.team}
          </p>
          <h2 className="display mt-4 text-[clamp(2.6rem,5vw,4.6rem)]" data-reveal="" data-reveal-delay="1">
            {t.home.teamTitle}
          </h2>
          <p className="lede mt-6 max-w-lg" data-reveal="" data-reveal-delay="2">
            {t.home.teamBody}
          </p>
          <Link href={href(locale, "/team")} className="feature-cta mt-8" data-reveal="" data-reveal-delay="3">
            {tx("Meet the team", "Познакомиться с командой", "Conoce al equipo")[locale]}
          </Link>
        </div>
      </section>

      <section className="home-place">
        <div className="wrap home-place-grid">
          <div className="home-place-copy" data-reveal="">
            <p className="eyebrow">{t.home.placeKicker}</p>
            <h2 className="display mt-4 text-[clamp(2.4rem,4.5vw,3.8rem)]">{t.home.placeTitle}</h2>
            <p className="lede mt-5 max-w-md">{t.home.placeBody}</p>
            <div className="home-place-actions mt-8">
              <Link href={href(locale, "/contact")} className="btn">
                {t.home.placeCta}
              </Link>
              <a href={clinic.phoneHref} className="place-phone">
                {clinic.phone}
              </a>
            </div>
          </div>
          <figure className="shot home-place-photo" data-reveal="media" data-reveal-from="right" data-parallax="">
            <Image
              src="/reception.jpg"
              alt={tx(
                "Reception desk and the clinic wordmark.",
                "Стойка ресепшен и название клиники.",
                "Recepción y el nombre de la clínica.",
              )[locale]}
              fill
              sizes="(min-width: 900px) 55vw, 100vw"
              className="object-cover"
            />
            <figcaption className="house-cap">{t.home.houseCaption}</figcaption>
          </figure>
        </div>
      </section>
    </main>
  );
}
