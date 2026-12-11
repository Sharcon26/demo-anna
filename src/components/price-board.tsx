import { Amp } from "@/components/amp";
import { BookButton } from "@/components/book-modal";
import { getService, getServiceOptions, groupServices, type TreatmentGroup } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

/** Slim dark band: the consultation fee, one line about it, and the way to book it. */
export function ConsultStrip({
  locale,
  title,
  line,
}: {
  locale: Locale;
  title: string;
  line: string;
}) {
  const service = getService("consultation");
  if (!service) return null;
  const t = getCopy(locale);
  return (
    <section id="consult" className="dl-consult-strip" aria-labelledby="consult-rate-title">
      <div className="wrap dl-consult-strip-grid">
        <div className="dl-consult-strip-copy">
          <h2 id="consult-rate-title" className="display">{title}</h2>
          <p>
            {line} {t.first.creditNote}
          </p>
        </div>
        <p className="dl-consult-strip-price">
          <span>{service.price}</span>
          <small>{service.unit[locale]}</small>
        </p>
        <BookButton service="consultation" className="dl-btn dl-consult-strip-book">
          {t.service.book}
          <ArrowRight aria-hidden="true" size={16} />
        </BookButton>
      </div>
    </section>
  );
}

/** Sticky row of section chips. `MenuSpy` marks the one in view with aria-current. */
export function MenuChips({
  label,
  items,
}: {
  label: string;
  items: { id: string; label: string }[];
}) {
  return (
    <nav className="dl-index-nav dl-chips" aria-label={label} data-menu-chips="">
      <div className="wrap">
        <ul role="list">
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/** One group of the menu: a type-only head, then every treatment with its prices open. */
export function MenuGroup({ locale, group }: { locale: Locale; group: TreatmentGroup }) {
  return (
    <section id={group.id} className="dl-menu-group" aria-labelledby={`menu-${group.id}`}>
      <div className="wrap">
        <header className="dl-menu-head">
          <h2 id={`menu-${group.id}`} className="display">
            <Amp>{group.title[locale]}</Amp>
          </h2>
          <p>{group.text[locale]}</p>
        </header>
        <ul className="dl-menu-list" role="list">
          {groupServices(group.id).map((service) => {
            // Guard: an option that only repeats its parent line adds nothing.
            const options = getServiceOptions(service.slug).filter(
              (option) => !(option.price === service.price && option.name[locale] === service.name[locale]),
            );
            return (
              <li key={service.slug} className="dl-menu-item">
                <div className="dl-menu-main">
                  <h3 className="display dl-menu-name">
                    <Link href={href(locale, `/services/${service.slug}`)}>
                      <NameWithArrow name={service.name[locale]} />
                    </Link>
                  </h3>
                  <p className="dl-menu-summary">{service.summary[locale]}</p>
                </div>
                <p className="dl-menu-price">
                  <span>{service.price}</span>
                  <small>{service.unit[locale]}</small>
                </p>
                {options.length > 0 ? (
                  <ul className="dl-menu-options" role="list">
                    {options.map((option) => (
                      <li key={option.id}>
                        <span>
                          <strong>{option.name[locale]}</strong>
                          <small>{option.detail[locale]}</small>
                        </span>
                        <span className="dl-menu-option-price">{option.price}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Keeps the arrow glued to the last word, so it never wraps onto a line of its own. */
function NameWithArrow({ name }: { name: string }) {
  const cut = name.lastIndexOf(" ");
  const head = cut > 0 ? name.slice(0, cut + 1) : "";
  const tail = cut > 0 ? name.slice(cut + 1) : name;
  return (
    <>
      {head ? <Amp>{head}</Amp> : null}
      <span className="dl-menu-name-tail">
        <Amp>{tail}</Amp>
        <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
      </span>
    </>
  );
}
