import { BookButton } from "@/components/book-modal";
import { clinic, concerns, getService, homeFaq, team, tx } from "@/lib/content";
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

const plates = [
  {
    slug: "dermal-fillers",
    lead: true,
    src: "/photos/svc-dermal-fillers.webp",
    focus: "object-[center_28%]",
    alt: tx("Profile portrait of a face.", "Портрет лица в профиль.", "Retrato de un rostro de perfil."),
  },
  {
    slug: "neurotoxins",
    src: "/photos/svc-neurotoxins.webp",
    focus: "object-center",
    alt: tx(
      "Close view of a forehead during an injection.",
      "Крупный план лба во время инъекции.",
      "Primer plano de la frente durante una inyección.",
    ),
  },
  {
    slug: "aerolase",
    src: "/photos/svc-aerolase-laser.webp",
    focus: "object-center",
    alt: tx(
      "A laser handpiece held near a cheek.",
      "Лазерная насадка у щеки.",
      "Una pieza de láser junto a una mejilla.",
    ),
  },
  {
    slug: "skin-boosters",
    src: "/photos/svc-skin-boosters.webp",
    focus: "object-[32%_38%]",
    alt: tx("A drop of serum on skin.", "Капля сыворотки на коже.", "Una gota de sérum sobre la piel."),
  },
  {
    slug: "lip-filler",
    src: "/photos/svc-lip-filler.webp",
    focus: "object-[22%_42%]",
    alt: tx("Close portrait of lips.", "Крупный план губ.", "Retrato cercano de los labios."),
  },
] as const;

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const t = getCopy(locale);
  const consult = getService("consultation");
  const shown = new Set<string>(plates.map((plate) => plate.slug));
  const rest = ["consultation", "facial-balancing", "collagen", "body", "iv-therapy"]
    .map((slug) => getService(slug))
    .filter((item) => item && !shown.has(item.slug));

  return (
    <main>
      <section className="wrap stage">
        <div className="stage-copy">
          <p className="eyebrow">{tx("North Miami", "Норт-Майами", "North Miami")[locale]}</p>
          <h1 className="display mt-5">
            {tx("Beauty is personal.", "Красота — личное.", "La belleza es personal.")[locale]}
            <em className="mt-2 block">
              {tx("Your care should be too.", "И уход — тоже.", "El cuidado, también.")[locale]}
            </em>
          </h1>
          <p className="lede mt-7 max-w-md">
            {tx(
              "A medical spa in North Miami for Botox, fillers, skin and laser. The plan starts with a consultation.",
              "Медицинский спа в Норт-Майами: ботокс, филлеры, кожа и лазер. Всё начинается с консультации.",
              "Un medical spa en North Miami para bótox, rellenos, piel y láser. Todo empieza con una consulta.",
            )[locale]}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <BookButton className="btn">{t.nav.book}</BookButton>
            <Link href={href(locale, "/services")} className="btn-text">
              {t.nav.services}
            </Link>
          </div>
          <p className="mt-8 max-w-sm text-sm leading-6 text-warm">
            {clinic.address}
            <span className="mx-2">/</span>
            {clinic.hours[locale]}
          </p>
        </div>
        <figure className="stage-photo">
          <div className="shot stage-frame">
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
            <span className="stage-tag">{tx("By appointment", "По записи", "Con cita")[locale]}</span>
            {consult ? (
              <Link href={href(locale, "/services/consultation")} className="stage-fact">
                <span>
                  <span className="eyebrow">{consult.name[locale]}</span>
                  <small>{consult.unit[locale]}</small>
                </span>
                <span className="price">{consult.price}</span>
              </Link>
            ) : null}
          </div>
        </figure>
      </section>

      <section className="honest">
        <div className="wrap py-16 md:py-24">
          <p className="eyebrow">{tx("The approach", "Подход", "El enfoque")[locale]}</p>
          <p className="display honest-line mt-6 italic">
            {tx(
              "Sometimes the honest answer is not now.",
              "Иногда честный ответ — не сейчас.",
              "A veces la respuesta honesta es: ahora no.",
            )[locale]}
          </p>
          <p className="lede mt-8 max-w-xl">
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
            <article key={title}>
              <span className="display text-2xl italic text-accent">0{index + 1}</span>
              <strong className="mt-4">{title}</strong>
              <p className="mt-3 text-sm leading-6">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="wrap">
          <p className="eyebrow">{t.nav.services}</p>
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.6rem,5vw,4.6rem)]">
            {tx("Choose a concern. See the price.", "Выберите задачу. Цена — рядом.", "Elige un objetivo. El precio, al lado.")[locale]}
          </h2>
        </div>
        <nav className="rail-scroll mt-8" aria-label={t.home.concerns}>
          <div className="rail">
            {concerns.map((concern, index) => (
              <Link key={concern.id} href={href(locale, `/services?concern=${concern.id}`)}>
                <span className="n">0{index + 1}</span>
                <span>
                  <strong>{concern.label[locale]}</strong>
                  <small>{concern.note[locale]}</small>
                </span>
              </Link>
            ))}
          </div>
        </nav>
        <div className="wrap">
        <div className="plates mt-8">
          {plates.map((plate) => {
            const service = getService(plate.slug);
            if (!service) return null;
            return (
              <Link
                key={plate.slug}
                href={href(locale, `/services/${plate.slug}`)}
                className={"lead" in plate ? "plate plate-lead" : "plate"}
              >
                <Image
                  src={plate.src}
                  alt={plate.alt[locale]}
                  fill
                  sizes="(min-width: 900px) 34vw, 100vw"
                  className={`object-cover ${plate.focus}`}
                />
                <span className="plate-shade" />
                <span className="plate-meta">
                  <span className="display">{service.name[locale]}</span>
                  <span className="price">{service.price}</span>
                </span>
              </Link>
            );
          })}
        </div>
        <div className="mt-2">
          {rest.map((service) =>
            service ? (
              <Link key={service.slug} href={href(locale, `/services/${service.slug}`)} className="index-row">
                <span className="index-name display text-3xl md:text-4xl">{service.name[locale]}</span>
                <span className="price text-3xl">{service.price}</span>
              </Link>
            ) : null,
          )}
        </div>
        <Link href={href(locale, "/pricing")} className="btn-text mt-8">
          {t.nav.pricing}
        </Link>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap team-layout py-16 md:py-24">
          <div className="team-intro">
            <p className="eyebrow">{t.nav.team}</p>
            <h2 className="display mt-4 text-[clamp(2.6rem,5vw,4.6rem)]">
              {tx("The people you will meet.", "Люди, с которыми вы встретитесь.", "Las personas que vas a encontrar.")[locale]}
            </h2>
            <p className="lede mt-6 max-w-md">{t.team.lead}</p>
            <Link href={href(locale, "/team")} className="btn-text mt-8">
              {t.nav.team}
            </Link>
          </div>
          <div className="role-stair">
            {team.map((person, index) => (
              <article key={person.id} className={index === 0 ? "role is-ink" : "role"}>
                <p className="display text-3xl italic text-accent">0{index + 1}</p>
                <p className="eyebrow mt-4">{person.role[locale]}</p>
                <h3 className="display mt-2">{person.name[locale]}</h3>
                <p className="mt-3 text-sm leading-6">{person.text[locale]}</p>
                <p className="meta mt-3">
                  {t.team.languages} · {person.languages}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="visit-stair">
        <div className="wrap py-16 md:py-24">
          <div className="max-w-xl">
            <p className="eyebrow">{t.nav.first}</p>
            <h2 className="display mt-4 text-[clamp(2.6rem,5vw,4.6rem)]">{t.home.visitTitle}</h2>
            <p className="lede mt-5">{t.home.visitNote}</p>
          </div>
          <ol className="steps steps-stair mt-12">
            {t.first.steps.map(([index, title, body]) => (
              <li key={index}>
                <span>{index}</span>
                <h3 className="mt-3 text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-6">{body}</p>
              </li>
            ))}
          </ol>
          <Link href={href(locale, "/first-visit")} className="btn-text mt-10">
            {t.home.visitLink}
          </Link>
        </div>
      </section>

      <section className="house-band">
        <figure className="shot house-main">
          <Image
            src="/reception.jpg"
            alt={tx(
              "Reception desk and the clinic wordmark.",
              "Стойка ресепшен и название клиники.",
              "Recepción y el nombre de la clínica.",
            )[locale]}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <figcaption className="house-cap">{t.home.houseCaption}</figcaption>
        </figure>
        <figure className="house-side-wrap">
          <div className="shot house-side">
            <Image
              src="/photos/lounge.webp"
              alt={tx(
                "Seating and shelving in the clinic interior.",
                "Посадка и полки в интерьере клиники.",
                "Asientos y estanterías del interior.",
              )[locale]}
              fill
              sizes="(min-width: 900px) 28vw, 70vw"
              className="object-cover object-[center_60%]"
            />
          </div>
          <figcaption className="house-cap">{tx("Interior", "Интерьер", "Interior")[locale]}</figcaption>
        </figure>
      </section>

      <section className="close">
        <div className="wrap py-16 md:py-24">
          <div className="close-lead">
            <div>
              <p className="eyebrow">{t.nav.contact}</p>
              <h2 className="display mt-4 text-[clamp(2.8rem,5vw,5rem)]">{t.home.ctaTitle}</h2>
              <p className="mt-6 max-w-sm text-sm leading-6 text-sand">{t.home.ctaBody}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <BookButton className="btn">{t.nav.book}</BookButton>
                <a href={clinic.maps} className="btn-text">
                  {t.home.map}
                </a>
              </div>
            </div>
            <div>
              <p className="text-xl leading-8">{clinic.address}</p>
              <p className="mt-3 text-sm text-sand">{clinic.hours[locale]}</p>
              <p className="mt-1 text-sm text-sand">{clinic.timezone[locale]}</p>
              <p className="display mt-6 text-4xl md:text-6xl">
                <a href={clinic.phoneHref}>{clinic.phone}</a>
              </p>
            </div>
          </div>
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
