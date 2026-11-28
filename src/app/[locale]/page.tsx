import { Reviews } from "@/components/reviews";
import { SignatureReel } from "@/components/signature-reel";
import { Kicker } from "@/components/shell";
import { clinic, concerns, homeFaq, team, tx } from "@/lib/content";
import { getCopy, metaCopy } from "@/lib/copy";
import { brands, signatures } from "@/lib/showcase";
import { href, isLocale, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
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
  const h1Lines = {
    en: ["Natural results,", "guided by", "medical expertise"],
    ru: ["Естественный результат", "под врачебным", "контролем"],
    es: ["Resultados naturales,", "con criterio", "médico"],
  }[locale];
  const concernPhoto: Record<string, string> = {
    lines: "/photos/svc-neurotoxins.webp",
    volume: "/photos/svc-dermal-fillers.webp",
    lips: "/photos/svc-lip-filler.webp",
    skin: "/photos/svc-skin-boosters.webp",
    pigment: "/photos/svc-aerolase-laser.webp",
    acne: "/photos/svc-facials-peels.webp",
    body: "/photos/lounge.webp",
    wellness: "/photos/lounge.webp",
  };
  const lead = tx(
    "A medical spa in Miami for Botox, fillers, skin and laser. The plan starts with a consultation. Sometimes the honest answer is “not now”.",
    "Медицинский спа в Майами: ботокс, филлеры, кожа и лазер. Всё начинается с консультации. Иногда честный ответ — «не сейчас».",
    "Un medical spa en Miami para bótox, rellenos, piel y láser. Todo empieza con una consulta. A veces la respuesta honesta es «ahora no».",
  )[locale];

  return (
    <main>
      <section className="hero-stage">
        <div className="hero-copy">
          <p className="hero-fade text-[11px] uppercase tracking-[0.28em] text-terra" style={{ animationDelay: "0.05s" }}>
            {tx("North Miami · Aesthetic & Wellness", "Норт-Майами · эстетика и здоровье", "North Miami · estética y bienestar")[locale]}
          </p>
          <h1 className="display mt-6 text-5xl leading-[1.02] md:text-7xl">
            {h1Lines.map((line, index) => (
              <span key={line} className="hero-line">
                <span style={{ animationDelay: `${0.12 + index * 0.14}s` }}>{line}</span>
              </span>
            ))}
          </h1>
          <p className="hero-fade mt-6 max-w-md text-base leading-7 text-mist" style={{ animationDelay: "0.62s" }}>
            {lead}
          </p>
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-5" style={{ animationDelay: "0.78s" }}>
            <Link href={href(locale, "/book")} className="btn">
              {t.nav.book}
            </Link>
            <Link href={href(locale, "/services")} className="text-[12px] uppercase tracking-[0.18em] text-snake">
              {tx("See the menu", "Смотреть меню", "Ver la carta")[locale]}
            </Link>
          </div>
          <dl className="hero-fade mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-line pt-6" style={{ animationDelay: "0.92s" }}>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-mist">{tx("Consultation", "Консультация", "Consulta")[locale]}</dt>
              <dd className="display mt-2 text-3xl text-terra">$250</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-mist">{tx("By appointment", "По записи", "Con cita")[locale]}</dt>
              <dd className="mt-2 text-sm leading-6">{clinic.hours[locale]}</dd>
            </div>
          </dl>
        </div>
        <img src="/photos/model-full.webp" alt="" className="hero-photo" />
      </section>

      <section className="marquee border-y border-line" aria-label={brands.join(", ")}>
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee-set" aria-hidden={copy === 1}>
              {brands.map((brand) => (
                <li key={`${copy}-${brand}`}>{brand}</li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <h2 className="display text-3xl leading-none md:text-4xl">
            {tx("Treatments and prices", "Процедуры и цены", "Tratamientos y precios")[locale]}
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href={href(locale, "/services")} className="btn">
              {t.nav.services}
            </Link>
            <Link href={href(locale, "/pricing")} className="btn btn-ghost">
              {t.nav.pricing}
            </Link>
          </div>
        </div>
      </section>

      <section className="reveal mx-auto grid max-w-[1440px] gap-10 px-5 py-16 md:grid-cols-[0.7fr_1.3fr] md:px-8 md:py-24">
        <div>
          <Kicker index="01">{tx("Concerns", "Задачи", "Objetivos")[locale]}</Kicker>
          <h2 className="display mt-4 text-4xl leading-[1.02] md:text-6xl">
            {tx("What would you like to address?", "С чего начать?", "¿Qué quieres tratar?")[locale]}
          </h2>
          <p className="mt-5 max-w-xs text-sm leading-6 text-mist">
            {tx(
              "Choose a goal. A provider matches the treatment after a medical assessment.",
              "Выберите задачу. Процедуру подберёт врач после оценки.",
              "Elige un objetivo. El tratamiento se define tras la evaluación.",
            )[locale]}
          </p>
        </div>
        <div className="border-b border-line">
          {concerns.map((concern, index) => (
            <Link key={concern.id} href={href(locale, `/services?concern=${concern.id}`)} className="menu-row">
              <span className="display text-xl text-terra">{String(index + 1).padStart(2, "0")}</span>
              <span>
                <span className="display block text-3xl leading-none md:text-4xl">{concern.label[locale]}</span>
                <span className="mt-2 block text-sm text-mist">{concern.note[locale]}</span>
              </span>
              <span className="menu-end">
                <span className="menu-go">{t.home.concernGo}</span>
                <img src={concernPhoto[concern.id]} alt="" className="menu-peek" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <SignatureReel
        kicker={tx("02  ·  Signature", "02  ·  Основное", "02  ·  Principal")[locale]}
        title={tx("The short list", "Короткий список", "La lista corta")[locale]}
        items={signatures.map((item) => ({
          href: item.slug === "services" ? href(locale, "/services") : href(locale, `/services/${item.slug}`),
          image: item.image,
          name: item.name[locale],
          summary: item.summary[locale],
          fromLabel: t.home.from,
          from: item.from,
        }))}
      />

      <section className="reveal warm-room mx-5 my-16 px-6 py-12 md:mx-8 md:px-12 md:py-16">
        <p className="text-[11px] uppercase tracking-[0.22em] text-terra">
          {tx("The house standard", "Как мы работаем", "Cómo trabajamos")[locale]}
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {t.home.approach.map(([title, body], index) => (
            <article key={title} className="copy-plate">
              <p className="display text-3xl text-terra">0{index + 1}</p>
              <h2 className="display mt-4 text-3xl leading-tight">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-mist">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="reveal mx-auto max-w-[1440px] px-5 py-8 md:px-8 md:py-16">
        <Kicker index="03">{t.nav.first}</Kicker>
        <h2 className="display mt-4 max-w-3xl text-4xl leading-[1.02] md:text-6xl">
          {tx("Your first visit, step by step", "Первый визит, шаг за шагом", "La primera visita, paso a paso")[locale]}
        </h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-4">
          {t.first.steps.map(([index, title, body]) => (
            <li key={index} className="copy-plate">
              <span className="display text-3xl text-terra">{index}</span>
              <h3 className="mt-4 text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-mist">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="reveal py-16">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <Kicker index="04">{tx("Reviews", "Отзывы", "Reseñas")[locale]}</Kicker>
        </div>
        <Reviews locale={locale} />
      </section>

      <section className="reveal relative min-h-[70vh]">
        <img src="/photos/lounge.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="relative flex min-h-[70vh] items-end bg-gradient-to-t from-[#0d0d0d]/85 via-[#0d0d0d]/20 to-transparent">
          <div className="max-w-xl p-8 text-[#d8d9d7] md:p-14">
            <Kicker>{t.nav.team}</Kicker>
            <h2 className="display mt-4 text-4xl md:text-6xl">{tx("Medical team", "Врачебная команда", "Equipo médico")[locale]}</h2>
            <p className="mt-4 text-sm leading-6 text-[#d8d9d7]/80">{t.team.lead}</p>
            <ul className="mt-6 space-y-2 text-sm">
              {team.map((person) => (
                <li key={person.id}>
                  {person.role[locale]}
                  <span className="text-[#d8d9d7]/70"> · {person.languages}</span>
                </li>
              ))}
            </ul>
            <Link href={href(locale, "/team")} className="mt-6 inline-block text-[12px] uppercase tracking-[0.18em]">
              {t.nav.team}
            </Link>
          </div>
        </div>
      </section>

      <section className="reveal mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
        <div>
          <Kicker index="05">{tx("Visit", "Визит", "Visita")[locale]}</Kicker>
          <h2 className="display mt-4 text-4xl md:text-5xl">{tx("12550 Biscayne", "12550 Biscayne", "12550 Biscayne")[locale]}</h2>
          <p className="mt-4 text-lg">{clinic.address}</p>
          <p className="mt-2 text-sm text-mist">{clinic.hours[locale]}</p>
          <p className="mt-4">
            <a href={clinic.phoneHref}>{clinic.phone}</a>
          </p>
          <a href={clinic.maps} className="mt-4 inline-block text-[12px] uppercase tracking-[0.16em] text-terra">
            {t.home.map}
          </a>
        </div>
        <div className="border-t border-line">
          {homeFaq.map((item) => (
            <details key={item.q.en} className="border-b border-line py-4">
              <summary className="cursor-pointer text-lg">{item.q[locale]}</summary>
              <p className="mt-2 text-sm leading-6 text-mist">{item.a[locale]}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="reveal band-terra px-6 py-20 md:px-16">
        <h2 className="display max-w-3xl text-5xl leading-[0.98] md:text-7xl">
          {tx("Not sure where to start?", "Не знаете, с чего начать?", "¿No sabes por dónde empezar?")[locale]}
        </h2>
        <p className="mt-5 max-w-lg text-base leading-7">
          {tx(
            "Book a consultation. We listen, assess, and recommend only what makes sense.",
            "Запишитесь на консультацию. Мы выслушаем, оценим и предложим только то, что вам подходит.",
            "Reserva una consulta. Escuchamos, evaluamos y recomendamos solo lo que tiene sentido.",
          )[locale]}
        </p>
        <Link href={href(locale, "/book")} className="btn btn-on-terra mt-8">
          {t.nav.book}
        </Link>
      </section>
    </main>
  );
}
