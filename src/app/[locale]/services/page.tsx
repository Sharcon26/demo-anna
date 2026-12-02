import { BookButton } from "@/components/book-modal";
import { ScrollToId } from "@/components/scroll-to-id";
import { ServicesCatalog } from "@/components/services-catalog";
import { PageIntro } from "@/components/shell";
import { getService, treatmentGroups } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, isLocale, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getCopy(locale);
  return pageMeta(locale, "/services", t.services.hero, t.services.lead);
}

export default async function ServicesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ group?: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const { group } = await searchParams;
  const t = getCopy(raw);
  const knownGroup = treatmentGroups.some((item) => item.id === group) ? group : undefined;
  const consult = getService("consultation");

  return (
    <main>
      <ScrollToId id={knownGroup} />
      <div className="wrap services-hero py-14 md:py-20">
        <PageIntro kicker={t.services.kicker} title={t.services.hero} lede={t.services.lead} />
        <aside className="svc-find" data-reveal="" data-reveal-eager="" data-reveal-delay="2">
          <p className="eyebrow">{t.services.findKicker}</p>
          <p className="svc-find-title">{t.services.findTitle}</p>
          <p className="svc-find-body">{t.services.findBody}</p>
          <Link href={href(raw, "/find")} className="btn">
            {t.services.findCta}
          </Link>
        </aside>
      </div>

      <div className="wrap pb-8">
        <ServicesCatalog locale={raw} group={knownGroup} />
      </div>

      <section className="svc-close">
        <div className="wrap svc-close-grid">
          <div data-reveal="">
            <p className="eyebrow">{t.services.closeKicker}</p>
            <h2 className="display mt-4 text-[clamp(2.4rem,4.5vw,4rem)]">{t.services.closeTitle}</h2>
            <p className="mt-5 max-w-lg text-sm leading-6">{t.services.closeBody}</p>
          </div>
          <div className="svc-close-actions" data-reveal="" data-reveal-delay="1">
            {consult ? (
              <p className="svc-close-rate">
                <span className="price">{consult.price}</span>
                <small>{consult.unit[raw]}</small>
              </p>
            ) : null}
            <BookButton service="consultation" className="btn">
              {t.nav.book}
            </BookButton>
            <Link href={href(raw, "/first-visit")} className="link-quiet">
              {t.nav.first}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
