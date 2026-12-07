import { groupServices, treatmentGroups, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Image from "next/image";
import Link from "next/link";

export function ServicesCatalog({ locale, group }: { locale: Locale; group?: string }) {
  const t = getCopy(locale);
  const active = treatmentGroups.find((item) => item.id === group) ?? treatmentGroups[0];
  if (!active) return null;
  const rows = groupServices(active.id);

  return (
    <div id="catalog" className="wrap dl-catalog">
      <nav className="dl-index-nav" aria-label={tx("Service categories", "Разделы услуг", "Categorías de servicios")[locale]}>
        <ul role="list">
          {treatmentGroups.map((item, index) => (
            <li key={item.id}>
              <Link
                href={href(locale, `/services?group=${item.id}#catalog`)}
                aria-current={active.id === item.id ? "page" : undefined}
              >
                <span className="dl-marker" aria-hidden="true">0{index + 1}</span>
                <span>{item.title[locale]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section id={active.id} className="dl-category" aria-labelledby="catalog-category">
        <div>
          <header className="dl-category-head">
            <h2 id="catalog-category" className="display dl-heading">{active.title[locale]}</h2>
            <p className="dl-copy">{active.text[locale]}</p>
          </header>
          <figure className="dl-media dl-category-photo">
            <Image
              src={active.image}
              alt={active.alt[locale]}
              fill
              sizes="(min-width: 800px) 35vw, 100vw"
              className={active.focus}
            />
          </figure>
        </div>

        <div className="dl-category-index">
          <p className="dl-marker">{rows.length} {rows.length === 1 ? t.services.countOne : t.services.count}</p>
          <ol className="dl-treatment-list" role="list">
            {rows.map((service) => (
              <li key={service.slug}>
                <Link href={href(locale, `/services/${service.slug}`)}>
                  <div>
                    <h3 className="display dl-subheading">{service.name[locale]}</h3>
                    <p className="dl-copy">{service.summary[locale]}</p>
                  </div>
                  <div className="day-catalog-meta">
                    <p className="dl-rate-value">
                      <span className="dl-number">{service.price}</span>
                      <small>{service.unit[locale]}</small>
                    </p>
                    <span className="dl-arrow" aria-hidden="true">↗</span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
