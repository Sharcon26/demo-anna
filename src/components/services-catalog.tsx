import { BookButton } from "@/components/book-modal";
import { ServicesJump } from "@/components/services-jump";
import { getService, getServiceOptions, groupServices, treatmentGroups, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Image from "next/image";
import Link from "next/link";

function ServiceRow({
  locale,
  slug,
  name,
  summary,
  price,
  unit,
  learn,
  book,
  feature = false,
}: {
  locale: Locale;
  slug: string;
  name: string;
  summary: string;
  price: string;
  unit: string;
  learn: string;
  book: string;
  feature?: boolean;
}) {
  const options = getServiceOptions(slug);

  return (
    <article className={`svc-row${feature ? " is-feature-row" : ""}`}>
      <div className="svc-row-copy">
        <h3 className="display">{name}</h3>
        <p>{summary}</p>
        <div className="svc-row-actions">
          <Link href={href(locale, `/services/${slug}`)} className="link-quiet">
            {learn}
          </Link>
          <BookButton service={slug} className="link-quiet">
            {book}
          </BookButton>
        </div>
      </div>
      <div className="svc-row-price">
        <span className="price">{price}</span>
        <small>{unit}</small>
      </div>
      {options.length ? (
        <ul className="svc-options">
          {options.map((option) => (
            <li key={option.id}>
              <div>
                <p className="svc-option-name">{option.name[locale]}</p>
                <p className="svc-option-detail">{option.detail[locale]}</p>
              </div>
              <span className="svc-option-price">{option.price}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

export function ServicesCatalog({ locale, group }: { locale: Locale; group?: string }) {
  const t = getCopy(locale);
  const consult = getService("consultation");
  const jumps = [
    ...treatmentGroups.map((item) => ({ id: item.id, label: item.title[locale] })),
    {
      id: "consultation",
      label: tx("Consultation", "Консультация", "Consulta")[locale],
    },
  ];

  return (
    <div>
      <ServicesJump
        items={jumps}
        label={tx("Service categories", "Разделы услуг", "Categorías de servicios")[locale]}
        initial={group}
      />

      <div className="svc-stack">
        {treatmentGroups.map((item, index) => {
          const rows = groupServices(item.id);
          if (!rows.length) return null;
          const layout =
            item.id === "injectables"
              ? "svc-cat is-injectables"
              : item.id === "skin"
                ? "svc-cat is-skin"
                : item.id === "laser"
                  ? "svc-cat is-laser"
                  : "svc-cat is-wellness";

          return (
            <section key={item.id} id={item.id} className={`${layout} scroll-mt-28`}>
              <div className="svc-cat-head">
                <figure
                  className="shot svc-cat-shot"
                  data-reveal="media"
                  data-reveal-from={item.id === "laser" || item.id === "wellness" ? "right" : "left"}
                  data-parallax=""
                >
                  <Image
                    src={item.image}
                    alt={item.alt[locale]}
                    fill
                    sizes="(min-width: 900px) 42vw, 100vw"
                    className={`object-cover ${item.focus}`}
                    priority={index === 0}
                  />
                </figure>
                <div className="svc-cat-intro" data-reveal={item.id === "laser" || item.id === "wellness" ? "left" : "right"}>
                  <p className="display text-2xl italic text-accent">0{index + 1}</p>
                  <h2 className="display mt-3 text-[clamp(2.4rem,4.5vw,4.2rem)]">{item.title[locale]}</h2>
                  <p className="mt-4 max-w-md text-sm leading-6">{item.text[locale]}</p>
                  {item.id === "skin" || item.id === "laser" ? (
                    <ul className="svc-cat-points">
                      {rows[0]?.chosen[locale].slice(0, 3).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>

              {item.id === "laser" && rows[0] ? (
                <p className="svc-cat-note" data-reveal="">
                  {rows[0].body[locale]}
                </p>
              ) : null}

              <div className="svc-rows">
                {rows.map((service, rowIndex) => (
                  <div key={service.slug} data-reveal="" data-reveal-delay={String(Math.min(rowIndex + 1, 4))}>
                    <ServiceRow
                      locale={locale}
                      slug={service.slug}
                      name={service.name[locale]}
                      summary={service.summary[locale]}
                      price={service.price}
                      unit={service.unit[locale]}
                      learn={t.services.learn}
                      book={t.nav.book}
                      feature={item.id === "skin" || item.id === "laser"}
                    />
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {consult ? (
          <section id="consultation" className="svc-consult scroll-mt-28">
            <div className="svc-consult-grid">
              <div data-reveal="">
                <p className="eyebrow">{tx("Consultation", "Консультация", "Consulta")[locale]}</p>
                <h2 className="display mt-4 text-[clamp(2.6rem,5vw,4.4rem)]">{consult.name[locale]}</h2>
                <p className="lede mt-5 max-w-lg">{consult.summary[locale]}</p>
                <p className="mt-4 max-w-lg text-sm leading-6">{consult.body[locale]}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <BookButton service={consult.slug} className="btn">
                    {t.nav.book}
                  </BookButton>
                  <Link href={href(locale, `/services/${consult.slug}`)} className="link-quiet">
                    {t.services.learn}
                  </Link>
                </div>
              </div>
              <div className="svc-consult-rate" data-reveal="" data-reveal-delay="1">
                <p className="price">{consult.price}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.12em]">{consult.unit[locale]}</p>
                <p className="mt-6 text-sm leading-6">
                  {tx(
                    "Assessment, plan and full cost before any treatment.",
                    "Осмотр, план и полная стоимость — до любой процедуры.",
                    "Evaluación, plan y costo completo antes de cualquier tratamiento.",
                  )[locale]}
                </p>
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
