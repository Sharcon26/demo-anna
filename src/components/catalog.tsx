"use client";

import { concerns, services, type ConcernId } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Link from "next/link";
import { useMemo, useState } from "react";

export function Catalog({ locale, initial, query = "" }: { locale: Locale; initial?: string; query?: string }) {
  const t = getCopy(locale);
  const known = concerns.some((item) => item.id === initial);
  const [active, setActive] = useState<ConcernId | "all">(known ? (initial as ConcernId) : "all");
  const q = query.trim().toLowerCase();

  const list = useMemo(() => {
    const base = active === "all" ? services : services.filter((service) => service.concerns.includes(active));
    if (!q) return base;
    return base.filter((service) => `${service.name[locale]} ${service.summary[locale]}`.toLowerCase().includes(q));
  }, [active, locale, q]);

  return (
    <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
      <div className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
        <FilterButton active={active === "all"} onClick={() => setActive("all")}>
          {t.services.all}
        </FilterButton>
        {concerns.map((concern) => (
          <FilterButton key={concern.id} active={active === concern.id} onClick={() => setActive(concern.id)}>
            {concern.label[locale]}
          </FilterButton>
        ))}
      </div>
      <div>
        <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-mist">
          {list.length} {list.length === 1 ? t.services.countOne : t.services.count}
        </p>
        <ul className="grid gap-3">
          {list.map((service, index) => (
            <li key={service.slug}>
              <Link href={href(locale, `/services/${service.slug}`)} className="card group grid gap-3 rounded-[1.6rem] p-6 md:grid-cols-[4rem_1fr_auto] md:items-end">
                <span className="text-[11px] tracking-[0.2em] text-terra">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-3xl font-extralight tracking-tight md:text-4xl">
                    {service.name[locale]}
                  </span>
                  <span className="mt-2 block max-w-xl text-sm leading-6 text-mist">{service.summary[locale]}</span>
                </span>
                <span className="text-right">
                  <span className="display block text-3xl tabular-nums text-terra">{service.price}</span>
                  <span className="mt-2 block text-[11px] uppercase tracking-[0.16em] text-mist">
                    {service.unit[locale]}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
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
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`chip shrink-0 text-left lg:w-full ${active ? "is-on" : ""}`}
    >
      {children}
    </button>
  );
}
