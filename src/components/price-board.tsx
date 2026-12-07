import { getService, getServiceOptions, groupServices, treatmentGroups, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Image from "next/image";
import Link from "next/link";

export function PriceBoard({ locale }: { locale: Locale }) {
  return (
    <div className="wrap dl-rate-board">
      <nav className="dl-index-nav" aria-label={tx("Price sections", "Разделы цен", "Secciones de precios")[locale]}>
        <ul role="list">
          {treatmentGroups.map((group, index) => (
            <li key={group.id}>
              <a href={`#${group.id}`}>
                <span className="dl-marker" aria-hidden="true">0{index + 1}</span>
                <span>{group.title[locale]}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {treatmentGroups.map((group, index) => (
        <section key={group.id} id={group.id} className="dl-rate-group" aria-labelledby={`rate-${group.id}`}>
          <header className="dl-rate-group-intro">
            <span className="dl-marker" aria-hidden="true">0{index + 1} /</span>
            <h2 id={`rate-${group.id}`} className="display dl-heading">{group.title[locale]}</h2>
            <p className="dl-copy">{group.text[locale]}</p>
          </header>
          <ul className="dl-rate-list" role="list">
            {groupServices(group.id).map((service) => {
              const options = getServiceOptions(service.slug);
              return (
                <li key={service.slug}>
                  <div className="dl-rate-row">
                    <h3 className="display dl-subheading">
                      <Link href={href(locale, `/services/${service.slug}`)}>{service.name[locale]}</Link>
                    </h3>
                    <p className="dl-rate-value">
                      <span className="dl-number">{service.price}</span>
                      <small>{service.unit[locale]}</small>
                    </p>
                  </div>
                  {options.length > 0 && (
                    <ul className="dl-option-list" role="list">
                      {options.map((option) => (
                        <li key={option.id} className="dl-option-row">
                          <span>
                            <strong>{option.name[locale]}</strong>
                            <small>{option.detail[locale]}</small>
                          </span>
                          <span className="dl-option-price">{option.price}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function ConsultationRate({ locale }: { locale: Locale }) {
  const service = getService("consultation");
  if (!service) return null;
  const t = getCopy(locale);
  return (
    <section className="wrap dl-consult" aria-labelledby="consult-rate-title">
      <div className="dl-consult-leaf">
        <p className="eyebrow">{t.nav.first}</p>
        <h2 id="consult-rate-title" className="display dl-heading">{service.name[locale]}</h2>
        <p className="dl-rate-value">
          <span className="dl-number">{service.price}</span>
          <small>{service.unit[locale]}</small>
        </p>
        <p className="dl-copy">{t.first.creditNote}</p>
        <Link href={href(locale, "/services/consultation")} className="dl-link">{t.services.learn}</Link>
      </div>
      <figure className="dl-media dl-consult-photo">
        <Image
          src="/reception.jpg"
          alt={tx(
            "Reception desk and the clinic wordmark.",
            "Стойка ресепшен и название клиники.",
            "Recepción y el nombre de la clínica.",
          )[locale]}
          fill
          sizes="(min-width: 752px) 43vw, 100vw"
        />
        <figcaption className="day-image-caption">{t.contact.photoCaption}</figcaption>
      </figure>
    </section>
  );
}
