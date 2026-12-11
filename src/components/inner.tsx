import { BookButton } from "@/components/book-modal";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/** Opening of an inner page, in the home page's voice: a tight heading whose second line is in the accent colour. */
export function InnerHero({
  title,
  accent,
  lead,
  children,
  id,
}: {
  title: ReactNode;
  accent?: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  id?: string;
}) {
  return (
    <header className="wrap dl-hero">
      <h1 id={id} className="display dl-hero-title">
        <span>{title}</span>
        {accent ? <mark>{accent}</mark> : null}
      </h1>
      {lead || children ? (
        <div className="dl-hero-side">
          {lead ? <p className="dl-hero-lead">{lead}</p> : null}
          {children}
        </div>
      ) : null}
    </header>
  );
}

/** The dark closing band that ends every inner page with one clear next step. Without `image` it is a centred, text-only close. */
export function InnerClose({
  locale,
  title,
  accent,
  body,
  note,
  service = "consultation",
  link,
  image,
  imageAlt = "",
  focus = "50% 30%",
}: {
  locale: Locale;
  title: ReactNode;
  accent?: ReactNode;
  body: ReactNode;
  note?: ReactNode;
  service?: string;
  link?: { href: string; label: string };
  /** Omit for the text-only close: one centred column, no photo. */
  image?: string;
  imageAlt?: string;
  focus?: string;
}) {
  const t = getCopy(locale);
  return (
    <section className={image ? "dl-close" : "dl-close dl-close--text"} aria-labelledby="dl-close-title">
      <div className="wrap dl-close-grid">
        <div className="dl-close-copy">
          <h2 id="dl-close-title" className="display dl-close-title">
            <span>{title}</span>
            {accent ? <mark>{accent}</mark> : null}
          </h2>
          <p className="dl-close-body">{body}</p>
          {note ? <p className="dl-close-note">{note}</p> : null}
          <div className="dl-close-actions">
            <BookButton service={service} className="dl-btn">
              {t.service.book}
              <ArrowRight aria-hidden="true" size={16} />
            </BookButton>
            {link ? (
              <Link href={href(locale, link.href)} className="dl-close-link">
                {link.label}
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            ) : null}
          </div>
        </div>
        {image ? (
          <figure className="dl-close-photo">
            <Image src={image} alt={imageAlt} fill sizes="(min-width: 860px) 34vw, 100vw" style={{ objectPosition: focus }} />
          </figure>
        ) : null}
      </div>
    </section>
  );
}

/** Home-style inline link with an arrow. */
export function InlineLink({ locale, to, children }: { locale: Locale; to: string; children: ReactNode }) {
  return (
    <Link href={href(locale, to)} className="day-inline">
      {children}
      <ArrowRight aria-hidden="true" size={16} />
    </Link>
  );
}
