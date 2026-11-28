"use client";

import { priceGroups } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import type { Locale } from "@/lib/locale";
import { useState } from "react";

export function PriceBoard({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  const [active, setActive] = useState(priceGroups[0].id);
  const group = priceGroups.find((item) => item.id === active) ?? priceGroups[0];
  const lead = group.items[0];
  const rest = group.items.slice(1);

  return (
    <div className="mt-12">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {priceGroups.map((item) => (
          <button
            key={item.id}
            type="button"
            className="chip shrink-0"
            aria-pressed={item.id === active}
            onClick={() => setActive(item.id)}
          >
            {item.title[locale]}
          </button>
        ))}
      </div>

      <article className="metal-stroke mt-6 grid gap-6 p-7 md:grid-cols-[1.4fr_auto] md:items-end md:p-10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-terra">{group.title[locale]}</p>
          <h2 className="mt-3 text-4xl font-extralight tracking-tight md:text-5xl">{lead.name[locale]}</h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-mist">{lead.detail[locale]}</p>
        </div>
        <p className="display text-4xl tabular-nums text-terra md:text-5xl">{lead.price}</p>
      </article>

      {rest.length ? (
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {rest.map((item) => (
            <li key={item.name.en} className="card flex items-end justify-between gap-4 rounded-[1.4rem] p-5">
              <div>
                <p className="text-lg font-light">{item.name[locale]}</p>
                <p className="mt-1 text-sm leading-6 text-mist">{item.detail[locale]}</p>
              </div>
              <p className="shrink-0 text-sm tabular-nums text-terra">{item.price}</p>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-6 text-xs uppercase tracking-[0.16em] text-mist">{t.pricing.unit}</p>
    </div>
  );
}
