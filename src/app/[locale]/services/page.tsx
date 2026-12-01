import { Catalog } from "@/components/catalog";
import { PageIntro } from "@/components/shell";
import { getService, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, isLocale, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const stills = [
  {
    slug: "dermal-fillers",
    lead: true,
    src: "/photos/svc-dermal-fillers.webp",
    focus: "object-[center_28%]",
    alt: tx("Profile portrait of a face.", "Портрет лица в профиль.", "Retrato de un rostro de perfil."),
  },
  {
    slug: "neurotoxins",
    src: "/photos/svc-neurotoxins.webp",
    focus: "object-center",
    alt: tx(
      "Close view of a forehead during an injection.",
      "Крупный план лба во время инъекции.",
      "Primer plano de la frente durante una inyección.",
    ),
  },
  {
    slug: "aerolase",
    src: "/photos/svc-aerolase-laser.webp",
    focus: "object-center",
    alt: tx(
      "A laser handpiece held near a cheek.",
      "Лазерная насадка у щеки.",
      "Una pieza de láser junto a una mejilla.",
    ),
  },
  {
    slug: "skin-boosters",
    src: "/photos/svc-skin-boosters.webp",
    focus: "object-[32%_38%]",
    alt: tx("A drop of serum on skin.", "Капля сыворотки на коже.", "Una gota de sérum sobre la piel."),
  },
  {
    slug: "lip-filler",
    src: "/photos/svc-lip-filler.webp",
    focus: "object-[22%_42%]",
    alt: tx("Close portrait of lips.", "Крупный план губ.", "Retrato cercano de los labios."),
  },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getCopy(locale);
  return pageMeta(locale, "/services", t.services.title, t.services.lead);
}

export default async function ServicesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ concern?: string; q?: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const { concern, q } = await searchParams;
  const t = getCopy(raw);

  return (
    <main className="pb-16">
      <div className="wrap flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-end md:py-20">
        <PageIntro kicker={t.services.kicker} title={t.services.title} lede={t.services.lead} />
        <Link href={href(raw, "/find")} className="btn">
          {t.footer.find}
        </Link>
      </div>
      <div className="wrap">
        <div className="plates">
          {stills.map((still) => {
            const service = getService(still.slug);
            if (!service) return null;
            return (
              <Link
                key={still.slug}
                href={href(raw, `/services/${still.slug}`)}
                className={"lead" in still ? "plate plate-lead" : "plate"}
              >
                <Image
                  src={still.src}
                  alt={still.alt[raw]}
                  fill
                  sizes="(min-width: 900px) 34vw, 100vw"
                  className={`object-cover ${still.focus}`}
                />
                <span className="plate-shade" />
                <span className="plate-meta">
                  <span className="display">{service.name[raw]}</span>
                  <span className="price">{service.price}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="wrap mt-14 pb-8">
        <Catalog locale={raw} initial={concern} query={q} />
      </div>
    </main>
  );
}
