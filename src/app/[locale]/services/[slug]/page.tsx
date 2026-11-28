import { Kicker } from "@/components/shell";
import { getService, services } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, isLocale, locales, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((service) => ({ locale, slug: service.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!isLocale(locale) || !service) return {};
  return pageMeta(locale, `/services/${slug}`, service.name[locale], service.summary[locale]);
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const service = getService(slug);
  if (!service) notFound();
  const t = getCopy(raw);
  const related = services
    .filter((item) => item.slug !== service.slug && item.concerns.some((id) => service.concerns.includes(id)))
    .slice(0, 3);

  return (
    <main className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.3fr_0.7fr]">
      <article>
        <Link href={href(raw, "/services")} className="text-[11px] uppercase tracking-[0.2em] text-mist">
          ← {t.service.back}
        </Link>
        <h1 className="mt-6 max-w-4xl text-5xl font-extralight tracking-tight md:text-7xl">{service.name[raw]}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-mist">{service.body[raw]}</p>
        <h2 className="mt-14 text-[11px] uppercase tracking-[0.22em] text-terra">{t.service.chosen}</h2>
        <ul className="mt-4 max-w-xl space-y-3 text-sm leading-6">
          {service.chosen[raw].map((item) => (
            <li key={item} className="border-t border-line pt-3">
              {item}
            </li>
          ))}
        </ul>
        <h2 className="mt-14 text-[11px] uppercase tracking-[0.22em] text-terra">{t.service.questions}</h2>
        <div className="mt-4 divide-y divide-line border-y border-line">
          {service.faqs[raw].map((item) => (
            <details key={item.q} className="py-5">
              <summary className="cursor-pointer list-none text-xl font-light">{item.q}</summary>
              <p className="mt-3 max-w-xl text-sm leading-6 text-mist">{item.a}</p>
            </details>
          ))}
        </div>
      </article>
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="metal-stroke p-7">
          <Kicker>{t.service.price}</Kicker>
          <p className="mt-4 text-5xl font-extralight tabular-nums">{service.price}</p>
          <p className="mt-2 text-[12px] uppercase tracking-[0.16em] text-mist">{service.unit[raw]}</p>
          <p className="mt-6 text-sm leading-6 text-mist">{t.service.note}</p>
          <Link
            href={href(raw, `/book?service=${service.slug}`)}
            className="btn mt-8"
          >
            {t.service.book}
          </Link>
        </div>
        {related.length ? (
          <div className="mt-8">
            <p className="text-[11px] uppercase tracking-[0.18em] text-mist">{t.service.related}</p>
            <ul className="mt-3 space-y-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={href(raw, `/services/${item.slug}`)} className="text-lg font-light">
                    {item.name[raw]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </aside>
    </main>
  );
}
