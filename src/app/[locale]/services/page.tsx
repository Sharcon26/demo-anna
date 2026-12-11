import { InlineLink, InnerClose, InnerHero } from "@/components/inner";
import { MenuSpy } from "@/components/menu-spy";
import { ConsultStrip, MenuChips, MenuGroup } from "@/components/price-board";
import { clinic, services, treatmentGroups, tx } from "@/lib/content";
import { isLocale, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Fragment } from "react";

const page = {
  meta: tx(
    "Botox, filler, laser & IV prices in North Miami",
    "Цены на ботокс, филлеры, лазер и капельницы в Норт-Майами",
    "Precios de bótox, rellenos, láser e IV en North Miami",
  ),
  title: tx("Treatments", "Процедуры", "Tratamientos"),
  accent: tx("and prices.", "и цены.", "y precios."),
  lead: tx(
    "Everything we do, with prices in US dollars. Your final total depends on the product and the dose — we confirm it at the consultation, before anything starts.",
    "Всё, что мы делаем, с ценами в долларах США. Итог зависит от препарата и дозы — мы называем его на консультации, до начала процедуры.",
    "Todo lo que hacemos, con precios en dólares. El total depende del producto y la dosis; lo confirmamos en la consulta, antes de empezar.",
  ),
  find: tx("Not sure what you need?", "Не знаете, что выбрать?", "¿No sabes qué necesitas?"),
  stripTitle: tx("Consultation", "Консультация", "Consulta"),
  stripLine: tx("Every plan starts here.", "С неё начинается любой план.", "Todo plan empieza aquí."),
  chipsLabel: tx("Treatment groups", "Группы процедур", "Grupos de tratamientos"),
  chips: {
    injectables: tx("Injectables", "Инъекции", "Inyectables"),
    skin: tx("Skin", "Кожа", "Piel"),
    laser: tx("Laser", "Лазер", "Láser"),
    wellness: tx("Wellness", "Тело и IV", "Bienestar"),
  },
  closeTitle: tx("Not sure", "Не знаете,", "¿No sabes"),
  closeAccent: tx("where to start?", "с чего начать?", "por dónde empezar?"),
  closeBody: tx(
    "That's what the consultation is for. Tell us what bothers you; we'll narrow it down and name the full cost first.",
    "Для этого и нужна консультация. Расскажите, что беспокоит, а мы сузим выбор и сразу назовём полную стоимость.",
    "Para eso es la consulta. Cuéntanos qué te molesta; lo acotamos y te damos el costo total primero.",
  ),
  closeLink: tx("Help me choose", "Помочь с выбором", "Ayúdame a elegir"),
};

/** Lowest dollar figure in a price string such as "$250–$1,000". */
const amount = (price: string) => Number(price.replace(/^[^\d]*/, "").split(/[^\d,.]/)[0].replace(/,/g, ""));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMeta(locale, "/services", page.meta[locale], page.lead[locale]);
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${page.title[raw]} ${page.accent[raw]}`.replace(/\.$/, ""),
    provider: { "@type": "MedicalBusiness", name: clinic.name },
    itemListElement: services.map((service) => {
      const value = amount(service.price);
      const from = /from/i.test(service.unit.en) || service.price.includes("–");
      return {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.name[raw], description: service.summary[raw] },
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "USD",
          ...(from ? { minPrice: value } : { price: value }),
          description: service.unit[raw],
        },
      };
    }),
  };

  return (
    <main className="dl-inner dl-menu">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <InnerHero title={page.title[raw]} accent={page.accent[raw]} lead={page.lead[raw]}>
        <InlineLink locale={raw} to="/find">{page.find[raw]}</InlineLink>
      </InnerHero>

      <ConsultStrip locale={raw} title={page.stripTitle[raw]} line={page.stripLine[raw]} />

      <MenuChips
        label={page.chipsLabel[raw]}
        items={treatmentGroups.map((group) => ({ id: group.id, label: page.chips[group.id][raw] }))}
      />
      <MenuSpy ids={treatmentGroups.map((group) => group.id)} />

      <div className="dl-menu-groups">
        {treatmentGroups.map((group, index) => (
          <Fragment key={group.id}>
            <MenuGroup locale={raw} group={group} />
            {index === 0 ? (
              <figure className="dl-menu-band" aria-hidden="true">
                <Image src="/photos/lounge.webp" alt="" fill sizes="100vw" />
              </figure>
            ) : null}
          </Fragment>
        ))}
      </div>

      <InnerClose
        locale={raw}
        title={page.closeTitle[raw]}
        accent={page.closeAccent[raw]}
        body={page.closeBody[raw]}
        link={{ href: "/find", label: page.closeLink[raw] }}
      />
    </main>
  );
}
