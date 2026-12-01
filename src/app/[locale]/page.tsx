import { BookButton } from "@/components/book-modal";
import { clinic, getService, homeFaq, treatmentGroups, tx } from "@/lib/content";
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
    title: { absolute: "Miami Med Spa: Botox, Fillers & Laser | MED YOU SPA" },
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
            <p className="eyebrow" data-reveal="" data-reveal-eager="">
              {tx("North Miami", "Норт-Майами", "North Miami")[locale]}
            </p>
            <h1 className="display mt-5" data-reveal="" data-reveal-eager="" data-reveal-delay="1">
              {tx("Beauty is personal.", "Красота — личное.", "La belleza es personal.")[locale]}
              <em className="mt-2 block">
                {tx("Your care should be too.", "И уход — тоже.", "El cuidado, también.")[locale]}
              </em>
            </h1>
            <p className="lede mt-7 max-w-md" data-reveal="" data-reveal-eager="" data-reveal-delay="2">
              {tx(
                "A medical spa in North Miami for Botox, fillers, skin and laser — planned with care, never rushed.",
                "Медицинский спа в Норт-Майами: ботокс, филлеры, кожа и лазер — спокойно и по плану.",
                "Un medical spa en North Miami para bótox, rellenos, piel y láser — con cuidado, sin prisas.",
              )[locale]}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" data-reveal="" data-reveal-eager="" data-reveal-delay="3">
              <Link href={href(locale, "/services")} className="btn">
                {t.home.explore}
              </Link>
              <Link href={href(locale, "/first-visit")} className="link-quiet">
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
            {tx("The approach", "Подход", "El enfoque")[locale]}
          </p>
          <p className="display honest-line mt-6 italic" data-reveal="" data-reveal-delay="1">
            {tx(
              "Sometimes the honest answer is not now.",
              "Иногда честный ответ — не сейчас.",
              "A veces la respuesta honesta es: ahora no.",
            )[locale]}
          </p>
          <p className="lede mt-8 max-w-xl" data-reveal="" data-reveal-delay="2">
            {tx(
              "A provider can recommend a different treatment, or none yet. The cost is named before anything begins.",
              "Врач может предложить другую процедуру или паузу. Стоимость называют до начала.",
              "Un proveedor puede recomendar otro tratamiento, o ninguno todavía. El costo se dice antes de empezar.",
            )[locale]}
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
            {tx("Explore our treatments.", "Разделы процедур.", "Explora los tratamientos.")[locale]}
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
                  <Link href={href(locale, `/services/${skinService.slug}`)} className="family-cta">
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
                  data-reveal-from="right"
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
                  <Link href={href(locale, `/services/${laserService.slug}`)} className="family-cta">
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
              <p className="meta mt-4">
                {tx(
                  "Interior atmosphere — not a treatment room photo.",
                  "Атмосфера интерьера — не фото процедурной.",
                  "Ambiente del interior — no es la sala de tratamiento.",
                )[locale]}
              </p>
            </div>
            <Link
              href={href(locale, `/services?group=${wellness.id}`)}
              className="family-photo wellness-still"
              data-reveal="media"
              data-reveal-from="right"
              data-parallax=""
            >
              <Image
                src="/reception.jpg"
                alt={tx(
                  "Reception desk and the clinic wordmark.",
                  "Стойка ресепшен и название клиники.",
                  "Recepción y el nombre de la clínica.",
                )[locale]}
                fill
                sizes="(min-width: 900px) 40vw, 100vw"
                className="object-cover"
              />
              <span className="family-title display">{tx("Interior", "Интерьер", "Interior")[locale]}</span>
            </Link>
          </article>
          <p className="mt-10" data-reveal="">
            <Link href={href(locale, "/services")} className="link-quiet">
              {t.nav.services}
            </Link>
          </p>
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
            {tx(
              "A medical team. Not a single face on the door.",
              "Медицинская команда. Не одно лицо на вывеске.",
              "Un equipo médico. No un solo rostro en la puerta.",
            )[locale]}
          </h2>
          <p className="lede mt-6 max-w-lg" data-reveal="" data-reveal-delay="2">
            {tx(
              "A plan is signed off after a consultation. Care is shared — follow-up is part of the plan.",
              "План утверждают после консультации. Забота общая — контроль входит в план.",
              "El plan se confirma después de la consulta. El cuidado es compartido — el seguimiento forma parte del plan.",
            )[locale]}
          </p>
          <Link href={href(locale, "/team")} className="link-quiet mt-8 inline-block" data-reveal="" data-reveal-delay="3">
            {t.nav.team}
          </Link>
        </div>
      </section>

      <section className="wrap visit-home py-10 md:py-14">
        <div className="visit-copy" data-reveal="">
          <p className="eyebrow">{t.nav.first}</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,4.4vw,3.6rem)]">
            {tx(
              "Your first visit, without the pressure.",
              "Первый визит без давления.",
              "La primera visita, sin presión.",
            )[locale]}
          </h2>
          <p className="lede mt-4 max-w-md">{t.home.visitNote}</p>
        </div>
        <div className="visit-steps" data-reveal="" data-reveal-delay="1">
          <ol className="visit-points">
            <li>
              <span>01</span>
              {tx("Tell us what brings you in.", "Скажите, с чем вы пришли.", "Cuéntanos qué te trae.")[locale]}
            </li>
            <li>
              <span>02</span>
              {tx("Meet with your provider.", "Встреча с врачом.", "La cita con tu proveedor.")[locale]}
            </li>
            <li>
              <span>03</span>
              {tx("Leave with a plan and a number.", "Уходите с планом и цифрой.", "Te vas con un plan y un número.")[locale]}
            </li>
          </ol>
          <Link href={href(locale, "/first-visit")} className="link-quiet mt-6 inline-block">
            {t.home.visitLink}
          </Link>
        </div>
      </section>

      <section className="close">
        <div className="wrap close-inner">
          <div className="close-lead">
            <div data-reveal="">
              <p className="eyebrow">{t.nav.contact}</p>
              <h2 className="display mt-4 text-[clamp(2.6rem,4.6vw,4.2rem)]">{t.home.ctaTitle}</h2>
              <p className="close-blurb mt-5 max-w-md">{t.home.ctaBody}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                <BookButton className="btn">{t.nav.book}</BookButton>
                <a href={clinic.maps} className="link-quiet text-sand">
                  {t.home.map}
                </a>
              </div>
            </div>
            <div className="close-facts" data-reveal="" data-reveal-delay="1">
              <p className="text-xl leading-8">{clinic.address}</p>
              <p className="mt-3 text-sm text-sand">{clinic.hours[locale]}</p>
              <p className="mt-1 text-sm text-sand">{clinic.timezone[locale]}</p>
              <p className="display mt-5 text-4xl md:text-5xl">
                <a href={clinic.phoneHref}>{clinic.phone}</a>
              </p>
            </div>
          </div>
          <figure className="shot close-still mt-8" data-reveal="media" data-reveal-from="up" data-parallax="">
            <Image
              src="/reception.jpg"
              alt={tx(
                "Reception desk and the clinic wordmark.",
                "Стойка ресепшен и название клиники.",
                "Recepción y el nombre de la clínica.",
              )[locale]}
              fill
              sizes="(min-width: 900px) 70vw, 100vw"
              className="object-cover"
            />
            <figcaption className="house-cap">{t.home.houseCaption}</figcaption>
          </figure>
          <div className="faq close-faq">
            <p className="eyebrow close-faq-label">{t.home.faq}</p>
            {homeFaq.map((item) => (
              <details key={item.q.en}>
                <summary>{item.q[locale]}</summary>
                <p className="mt-3 text-sm leading-6">{item.a[locale]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
