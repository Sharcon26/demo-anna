"use client";

import { Amp } from "@/components/amp";
import { groupServices, treatmentGroups } from "@/lib/content";
import { href, type Locale } from "@/lib/locale";
import Link from "next/link";
import { useEffect } from "react";

export function ServicesCatalog({ locale, group }: { locale: Locale; group?: string }) {
  useEffect(() => {
    if (!group) return;
    const node = document.getElementById(group);
    if (!node) return;
    node.scrollIntoView({ block: "start" });
  }, [group]);

  return (
    <div id="catalog" className="day-services-catalog">
      {treatmentGroups.map((item) => {
        const rows = groupServices(item.id);
        return (
          <section key={item.id} id={item.id} className="wrap day-services-group" aria-labelledby={`catalog-${item.id}`}>
            <header className="day-services-group-head">
              <h2 id={`catalog-${item.id}`} className="display">
                <Amp>{item.title[locale]}</Amp>
              </h2>
              <p>{item.text[locale]}</p>
            </header>
            <ul className="day-services-list">
              {rows.map((service) => (
                <li key={service.slug}>
                  <Link href={href(locale, `/services/${service.slug}`)}>
                    <span className="day-services-name">
                      <Amp>{service.name[locale]}</Amp>
                    </span>
                    <span className="day-services-summary">{service.summary[locale]}</span>
                    <span className="day-services-price">
                      <span>{service.price}</span>
                      <small>{service.unit[locale]}</small>
                    </span>
                    <span className="day-services-arrow" aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
