"use client";

import { concerns, services, tx, type ConcernId } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Link from "next/link";
import { useMemo, useState } from "react";

export function Catalog({ locale, initial, query = "" }: { locale: Locale; initial?: string; query?: string }) {
  const t = getCopy(locale);
  const known = concerns.some((item) => item.id === initial);
  const [active, setActive] = useState<ConcernId | "all">(known ? (initial as ConcernId) : "all");
  const [q, setQ] = useState(query);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const base = active === "all" ? services : services.filter((service) => service.concerns.includes(active));
    if (!term) return base;
    return base.filter((service) => `${service.name[locale]} ${service.summary[locale]}`.toLowerCase().includes(term));
  }, [active, locale, q]);

  return (
    <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <div>
        <label className="mb-6 grid gap-2 text-sm text-warm">
          {tx("Search", "Поиск", "Buscar")[locale]}
          <input
            value={q}
            onChange={(event) => setQ(event.target.value)}
            className="field"
            type="search"
          />
        </label>
        <div className="flex gap-4 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
          <FilterButton active={active === "all"} onClick={() => setActive("all")}>
            {t.services.all}
          </FilterButton>
          {concerns.map((concern) => (
            <FilterButton key={concern.id} active={active === concern.id} onClick={() => setActive(concern.id)}>
              {concern.label[locale]}
            </FilterButton>
          ))}
        </div>
      </div>
      <div>
        <p className="eyebrow">
          {list.length} {list.length === 1 ? t.services.countOne : t.services.count}
        </p>
        {list.length ? (
          <div className="mt-4">
            {list.map((service) => (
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
        ) : (
          <p className="mt-8 text-warm">
            {tx(
              "Nothing matches that search.",
              "По этому запросу ничего нет.",
              "Nada coincide con esa búsqueda.",
            )[locale]}
          </p>
        )}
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
