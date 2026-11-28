import { Kicker } from "@/components/shell";
import { getCopy } from "@/lib/copy";
import { isLocale, locales, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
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

  return (
    <main className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
      <Kicker>{t.footer.legal}</Kicker>
      <h1 className="mt-4 text-5xl font-extralight tracking-tight">{title}</h1>
      <div className="mt-10 space-y-6 text-base leading-7 text-mist">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </main>
  );
}
