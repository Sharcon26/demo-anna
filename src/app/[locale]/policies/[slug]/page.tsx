import { tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, isLocale, locales, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const slugs = ["privacy", "booking", "terms", "accessibility"] as const;

export function generateStaticParams() {
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !slugs.includes(slug as (typeof slugs)[number])) return {};
  const t = getCopy(locale);
  const title =
    slug === "privacy"
      ? t.legal.privacyTitle
      : slug === "booking"
        ? t.legal.bookingTitle
        : slug === "terms"
          ? t.legal.termsTitle
          : t.legal.accessTitle;
  return pageMeta(locale, `/policies/${slug}`, title, title);
}

const plain = tx("in plain words.", "простыми словами.", "en palabras simples.");

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw) || !slugs.includes(slug as (typeof slugs)[number])) notFound();
  const t = getCopy(raw);
  const map = {
    privacy: [t.legal.privacyTitle, t.legal.privacy],
    booking: [t.legal.bookingTitle, t.legal.booking],
    terms: [t.legal.termsTitle, t.legal.terms],
    accessibility: [t.legal.accessTitle, t.legal.access],
  } as const;
  const [title, paragraphs] = map[slug as keyof typeof map];

  const titles = {
    privacy: t.legal.privacyTitle,
    booking: t.legal.bookingTitle,
    terms: t.legal.termsTitle,
    accessibility: t.legal.accessTitle,
  } as const;

  return (
    <main className="dl-inner dl-policy">
      <header className="wrap dl-hero dl-policy-hero">
        <h1 className="display dl-hero-title">
          <span>{title}</span>
          <mark>{plain[raw]}</mark>
        </h1>
      </header>
      <div className="wrap dl-policy-grid">
        <article className="dl-policy-text">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="dl-copy">{paragraph}</p>
          ))}
        </article>
        <nav className="dl-policy-nav" aria-label={t.footer.legal}>
          <p className="day-label">{t.footer.legal}</p>
          <ul role="list">
            {slugs.map((item) => (
              <li key={item}>
                <Link href={href(raw, `/policies/${item}`)} aria-current={item === slug ? "page" : undefined}>
                  {titles[item]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
