"use client";

import { ServicesJump } from "@/components/services-jump";
import { getServiceOptions, groupServices, treatmentGroups, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

function ServiceCard({
  locale,
  slug,
  name,
  summary,
  price,
  unit,
  learn,
}: {
  locale: Locale;
  slug: string;
  name: string;
  summary: string;
  price: string;
  unit: string;
  learn: string;
}) {
  const options = getServiceOptions(slug);

  return (
    <article className="svc-card">
      <div className="svc-card-top">
        <div className="svc-card-copy">
          <h3 className="display">{name}</h3>
          <p>{summary}</p>
        </div>
        <div className="svc-card-price">
          <span className="price">{price}</span>
          <small>{unit}</small>
        </div>
      </div>

      {options.length ? (
        <ul className="svc-card-options">
          {options.map((option) => (
            <li key={option.id}>
              <div>
                <p className="svc-option-name">{option.name[locale]}</p>
                <p className="svc-option-detail">{option.detail[locale]}</p>
              </div>
              <p className="svc-option-price">{option.price}</p>
            </li>
          ))}
        </ul>
      ) : null}

      <Link href={href(locale, `/services/${slug}`)} className="svc-card-link">
        {learn}
      </Link>
    </article>
  );
}

export function ServicesCatalog({ locale, group }: { locale: Locale; group?: string }) {
  const t = getCopy(locale);
  const tabsAnchorRef = useRef<HTMLDivElement>(null);
  const jumps = useMemo(
    () => treatmentGroups.map((item) => ({ id: item.id, label: item.title[locale] })),
    [locale],
  );

  const initial =
    group && jumps.some((item) => item.id === group) ? group : (jumps[0]?.id ?? "injectables");
  const [active, setActive] = useState(initial);

  useEffect(() => {
    if (group && jumps.some((item) => item.id === group)) {
      setActive(group);
    }
  }, [group, jumps]);

  const scrollToTabs = useCallback(() => {
    const anchor = tabsAnchorRef.current;
    if (!anchor) return;
    const headerH =
      document.querySelector<HTMLElement>(".site-header")?.getBoundingClientRect().height ?? 76;
    const top = anchor.getBoundingClientRect().top + window.scrollY - headerH - 8;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, []);

  const select = useCallback(
    (id: string) => {
      setActive(id);
      if (typeof window === "undefined") return;
      const url = new URL(window.location.href);
      url.searchParams.set("group", id);
      url.hash = "";
      window.history.replaceState(null, "", `${url.pathname}${url.search}`);
      // Wait for the new panel to mount/layout; sticky tabs report a false top.
      requestAnimationFrame(() => {
        requestAnimationFrame(scrollToTabs);
      });
    },
    [scrollToTabs],
  );

  return (
    <div>
      <div ref={tabsAnchorRef} className="svc-tabs-anchor" aria-hidden="true" />
      <ServicesJump
        items={jumps}
        label={tx("Service categories", "Разделы услуг", "Categorías de servicios")[locale]}
        active={active}
        onSelect={select}
      />

      <div className="svc-stack">
        {treatmentGroups.map((item, index) => {
          if (active !== item.id) return null;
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
            <section
              key={item.id}
              id={item.id}
              role="tabpanel"
              aria-labelledby={`tab-${item.id}`}
              className={layout}
            >
              <div className="svc-cat-head">
                <figure className="shot svc-cat-shot">
                  <Image
                    src={item.image}
                    alt={item.alt[locale]}
                    fill
                    sizes="(min-width: 900px) 42vw, 100vw"
                    className={`object-cover ${item.focus}`}
                    priority={index === 0}
                  />
                </figure>
                <div className="svc-cat-intro">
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
                <p className="svc-cat-note">{rows[0].body[locale]}</p>
              ) : null}

              <div className={`svc-cards${rows.length === 1 ? " is-single" : ""}`}>
                {rows.map((service) => (
                  <ServiceCard
                    key={service.slug}
                    locale={locale}
                    slug={service.slug}
                    name={service.name[locale]}
                    summary={service.summary[locale]}
                    price={service.price}
                    unit={service.unit[locale]}
                    learn={t.services.learn}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
