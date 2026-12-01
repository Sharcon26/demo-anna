"use client";

import { concerns, services, treatmentGroups, tx, type ConcernId } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

export function Catalog({
  locale,
  initial,
  query = "",
  group,
}: {
  locale: Locale;
  initial?: string;
  query?: string;
  group?: string;
}) {
  const t = getCopy(locale);
  const known = concerns.some((item) => item.id === initial);
  const knownGroup = treatmentGroups.some((item) => item.id === group);
  const [active, setActive] = useState<ConcernId | "all">(known ? (initial as ConcernId) : "all");
  const [lane, setLane] = useState(knownGroup ? group! : "all");
  const [q, setQ] = useState(query);

  const visible = useMemo(() => {
    const term = q.trim().toLowerCase();
    return services.filter((service) => {
      if (active !== "all" && !service.concerns.includes(active)) return false;
      if (term && !`${service.name[locale]} ${service.summary[locale]}`.toLowerCase().includes(term)) return false;
      return true;
    });
  }, [active, locale, q]);

  const lanes = treatmentGroups.filter((item) => lane === "all" || item.id === lane);
  const consult = visible.find((service) => service.slug === "consultation");
  const immersive = lane !== "all";

  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <label className="grid max-w-sm gap-2 text-sm">
          {tx("Search", "Поиск", "Buscar")[locale]}
          <input value={q} onChange={(event) => setQ(event.target.value)} className="field" type="search" />
        </label>
        <div className="flex gap-4 overflow-x-auto pb-1">
          <FilterButton active={lane === "all"} onClick={() => setLane("all")}>
            {t.services.all}
          </FilterButton>
          {treatmentGroups.map((item) => (
            <FilterButton key={item.id} active={lane === item.id} onClick={() => setLane(item.id)}>
              {item.title[locale]}
            </FilterButton>
          ))}
        </div>
      </div>

      <details className="concern-drawer">
        <summary>{tx("Filter by concern", "Фильтр по задаче", "Filtrar por motivo")[locale]}</summary>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <FilterButton active={active === "all"} onClick={() => setActive("all")}>
            {tx("Any concern", "Любая задача", "Cualquier motivo")[locale]}
          </FilterButton>
          {concerns.map((concern) => (
            <FilterButton key={concern.id} active={active === concern.id} onClick={() => setActive(concern.id)}>
              {concern.label[locale]}
            </FilterButton>
          ))}
        </div>
      </details>

      {lane === "all" && consult ? (
        <Link href={href(locale, `/services/${consult.slug}`)} className="index-row mt-8">
          <span>
            <span className="index-name display block text-3xl md:text-4xl">{consult.name[locale]}</span>
            <small>{consult.summary[locale]}</small>
          </span>
          <span className="price text-3xl">{consult.price}</span>
        </Link>
      ) : null}

      <div className="mt-10 space-y-16">
        {lanes.map((item) => {
          const rows = item.slugs
            .map((slug) => visible.find((service) => service.slug === slug))
            .filter((service) => service !== undefined);
          if (!rows.length) return null;
          const sparse = item.slugs.length <= 1;
          return (
            <section key={item.id} id={item.id} className={immersive || sparse ? "lane-immersive" : undefined}>
              <div className="lane-head">
                <figure className="shot lane-shot">
                  <Image
                    src={item.id === "wellness" ? "/reception.jpg" : item.image}
                    alt={
                      item.id === "wellness"
                        ? tx(
                            "Reception desk and the clinic wordmark.",
                            "Стойка ресепшен и название клиники.",
                            "Recepción y el nombre de la clínica.",
                          )[locale]
                        : item.alt[locale]
                    }
                    fill
                    sizes="(min-width: 900px) 40vw, 100vw"
                    className={`object-cover ${item.id === "wellness" ? "object-cover" : item.focus}`}
                  />
                </figure>
                <div>
                  <h2 className="display text-4xl md:text-5xl">{item.title[locale]}</h2>
                  <p className="mt-3 max-w-md text-sm leading-6">{item.text[locale]}</p>
                </div>
              </div>
              <div className="mt-4">
                {rows.map((service) => (
                  <Link key={service.slug} href={href(locale, `/services/${service.slug}`)} className="index-row">
                    <span>
                      <span className="index-name display block text-3xl md:text-4xl">{service.name[locale]}</span>
                      <small>{service.summary[locale]}</small>
                    </span>
                    <span className="text-right">
                      <span className="price block text-3xl">{service.price}</span>
                      <small>{service.unit[locale]}</small>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className="filter-link">
      {children}
    </button>
  );
}
