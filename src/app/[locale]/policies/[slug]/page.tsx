import { PageIntro } from "@/components/shell";
import { getCopy } from "@/lib/copy";
import { href, isLocale, locales, pageMeta } from "@/lib/locale";
import { tx } from "@/lib/content";
import type { Metadata } from "next";
import Image from "next/image";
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
    <main className="wrap py-14 md:py-20">
      <div className="policy-layout">
        <div className="policy-nav">
          <nav aria-label={t.footer.legal}>
            {slugs.map((item) => (
              <Link key={item} href={href(raw, `/policies/${item}`)} aria-current={item === slug ? "page" : undefined}>
                {titles[item]}
              </Link>
            ))}
          </nav>
          <figure className="shot team-still mt-8" data-reveal="media" data-reveal-from="up">
            <Image
              src="/reception.jpg"
              alt={tx(
                "Reception desk and the clinic wordmark.",
                "Стойка ресепшен и название клиники.",
                "Recepción y el nombre de la clínica.",
              )[raw]}
              fill
              sizes="(min-width: 900px) 16rem, 100vw"
              className="object-cover"
            />
          </figure>
        </div>
        <article>
          <PageIntro kicker={t.footer.legal} title={title} />
          <div className="prose mt-10 space-y-6">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
