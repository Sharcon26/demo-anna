import { clinic, getService, treatmentGroups, tx } from "@/lib/content";
import { getCopy, metaCopy } from "@/lib/copy";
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
              <span className="place-kicker-mark" aria-hidden="true" />
              <span className="place-kicker-city">
                <span>{t.home.kickerPlace}</span>
                <span className="place-kicker-accent">{t.home.kickerCity}</span>
              </span>
              <span className="place-kicker-dot" aria-hidden="true" />
              <span className="place-kicker-region">{t.home.kickerRegion}</span>
            </p>
            <h1 className="display mt-5" data-reveal="" data-reveal-eager="" data-reveal-delay="1">
              {t.home.h1a} {t.home.h1b}
              <em className="mt-2 block">{t.home.h1c}</em>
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

      <section className="honest">
        <div className="wrap py-16 md:py-24">
          <p className="eyebrow" data-reveal="">
            {t.home.approachTitle}
          </p>
          <p className="display honest-line mt-6 italic" data-reveal="" data-reveal-delay="1">
            {t.home.honestLine}
          </p>
          <p className="lede mt-8 max-w-xl" data-reveal="" data-reveal-delay="2">
            {t.home.honestBody}
          </p>
        </div>
      </section>

      <section className="wrap py-14 md:py-20">
        <div className="tenets">
          {t.home.approach.map(([title, body], index) => (
            <article key={title} data-reveal="" data-reveal-delay={String(Math.min(index + 1, 4))}>
              <span className="display text-2xl italic text-accent">0{index + 1}</span>
              <strong className="mt-4">{title}</strong>
              <p className="mt-3 text-sm leading-6">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pb-10 md:pb-20">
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
              <span className="family-title display">{wellness.title[locale]}</span>
            </Link>
          </article>
        </div>
      </section>

      <section className="team-band">
        <figure className="shot team-bleed" data-reveal="media" data-reveal-from="left" data-parallax="">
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

      <section className="wrap visit-home py-10 md:py-14">
        <div className="visit-copy" data-reveal="">
          <p className="eyebrow">{t.nav.first}</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,4.4vw,3.6rem)]">{t.home.visitHomeTitle}</h2>
          <p className="lede mt-4 max-w-md">{t.home.visitNote}</p>
        </div>
        <div className="visit-steps" data-reveal="" data-reveal-delay="1">
          <ol className="visit-points">
            {t.home.visitSteps.map((step, index) => (
              <li key={step}>
                <span>0{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <Link href={href(locale, "/first-visit")} className="feature-cta mt-6">
            {t.home.visitLink}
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
