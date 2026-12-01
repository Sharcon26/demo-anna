import { BookButton } from "@/components/book-modal";
import { getService, services, tx, type L10n } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, isLocale, locales, pageMeta, type Locale } from "@/lib/locale";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const images: Record<string, { src: string; alt: L10n }> = {
  neurotoxins: {
    src: "/photos/svc-neurotoxins.webp",
    alt: tx(
      "Close view of a forehead during an injection.",
      "Крупный план лба во время инъекции.",
      "Primer plano de la frente durante una inyección.",
    ),
  },
  "dermal-fillers": {
    src: "/photos/svc-dermal-fillers.webp",
    alt: tx(
      "Profile portrait of a face.",
      "Портрет лица в профиль.",
      "Retrato de un rostro de perfil.",
    ),
  },
  "lip-filler": {
    src: "/photos/svc-lip-filler.webp",
    alt: tx(
      "Close portrait of lips.",
      "Крупный план губ.",
      "Retrato cercano de los labios.",
    ),
  },
  aerolase: {
    src: "/photos/svc-aerolase-laser.webp",
    alt: tx(
      "A laser handpiece held near a cheek.",
      "Лазерная насадка у щеки.",
      "Una pieza de láser junto a una mejilla.",
    ),
  },
  "skin-boosters": {
    src: "/photos/svc-skin-boosters.webp",
    alt: tx(
      "A drop of serum on skin.",
      "Капля сыворотки на коже.",
      "Una gota de sérum sobre la piel.",
    ),
  },
};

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
  const locale = raw as Locale;
  const service = getService(slug);
  if (!service) notFound();
  const t = getCopy(locale);
  const image = images[service.slug];
  const related = services
    .filter((item) => item.slug !== service.slug && item.concerns.some((id) => service.concerns.includes(id)))
    .slice(0, 3);

  return (
    <main className="pb-16 md:pb-24">
      <div className="wrap pt-10">
        <Link href={href(locale, "/services")} className="link-quiet">
          {t.service.back}
        </Link>
      </div>
      <div className="wrap service-stage">
        <div className="pb-2">
          <h1 className="display mt-6 text-[clamp(3rem,6vw,5.8rem)]">{service.name[locale]}</h1>
          <p className="lede mt-6 max-w-md">{service.summary[locale]}</p>
          {!image ? (
            <div className="price-stamp mt-8 w-fit">
              <span className="eyebrow">{t.service.price}</span>
              <span className="price">{service.price}</span>
              <small className="mt-2 block text-xs tracking-[0.08em] uppercase">{service.unit[locale]}</small>
            </div>
          ) : null}
        </div>
        {image ? (
          <figure className="shot service-frame">
            <Image
              src={image.src}
              alt={image.alt[locale]}
              fill
              priority
              sizes="(min-width: 900px) 46vw, 100vw"
              className={`object-cover ${
                service.slug === "lip-filler"
                  ? "object-[22%_42%]"
                  : service.slug === "dermal-fillers"
                    ? "object-[center_28%]"
                    : service.slug === "skin-boosters"
                      ? "object-[32%_38%]"
                      : "object-center"
              }`}
            />
            <div className="price-stamp">
              <span className="eyebrow">{t.service.price}</span>
              <span className="price">{service.price}</span>
              <small className="mt-2 block text-xs tracking-[0.08em] uppercase">{service.unit[locale]}</small>
            </div>
          </figure>
        ) : null}
      </div>

      <div className="wrap service-grid mt-14">
        <article>
          <p className="prose">{service.body[locale]}</p>
          <h2 className="eyebrow mt-14">{t.service.chosen}</h2>
          <ul className="mt-4 max-w-xl">
            {service.chosen[locale].map((item) => (
              <li key={item} className="border-t border-line py-3 text-sm leading-6">
                {item}
              </li>
            ))}
          </ul>
          <h2 className="eyebrow mt-14">{t.service.questions}</h2>
          <div className="faq mt-4 max-w-xl">
            {service.faqs[locale].map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p className="mt-3 text-sm leading-6">{item.a}</p>
              </details>
            ))}
          </div>
        </article>
        <aside className="sheet h-fit lg:sticky lg:top-28">
          <p className="text-sm leading-6">{t.service.note}</p>
          <BookButton service={service.slug} className="btn mt-6">
            {t.service.book}
          </BookButton>
          <p className="mt-4">
            <Link href={href(locale, "/pricing")} className="btn-text">
              {t.nav.pricing}
            </Link>
          </p>
          {related.length ? (
            <div className="mt-10 border-t border-line pt-6">
              <p className="eyebrow">{t.service.related}</p>
              <div className="mt-2">
                {related.map((item) => (
                  <Link key={item.slug} href={href(locale, `/services/${item.slug}`)} className="index-row">
                    <span className="display text-2xl">{item.name[locale]}</span>
                    <span className="price text-2xl">{item.price}</span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </aside>
      </div>
    </main>
  );
}
