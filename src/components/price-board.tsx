import { getService, priceGroups, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Image from "next/image";
import Link from "next/link";

function items(id: string) {
  return priceGroups.find((group) => group.id === id)?.items ?? [];
}

const protocols = items("protocols");
const harmony = protocols.filter((item) => item.name.en === "Facial harmony");
const skinProtocols = protocols.filter((item) => item.name.en !== "Facial harmony");
const laser = getService("aerolase");
const skinBoosters = getService("skin-boosters");
const tox = items("tox").map((item, index) =>
  index === 0
    ? {
        ...item,
        name: tx("Neurotoxin · per unit", "Нейротоксин · за единицу", "Neurotoxina · por unidad"),
      }
    : item,
);

export function PriceBoard({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  const jumps = [
    { id: "injectables", label: tx("Injectables", "Инъекции", "Inyectables") },
    { id: "skin", label: tx("Skin", "Кожа", "Piel") },
    { id: "laser", label: tx("Laser", "Лазер", "Láser") },
    { id: "wellness", label: tx("Wellness & body", "Восстановление и тело", "Bienestar y cuerpo") },
  ];

  return (
    <div className="mt-10 space-y-20">
      <nav className="price-jump" aria-label={tx("Price sections", "Разделы цен", "Secciones de precios")[locale]}>
        {jumps.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label[locale]}
          </a>
        ))}
      </nav>

      <section id="injectables" className="scroll-mt-28">
        <h2 className="display text-4xl md:text-6xl">
          {tx("Injectables", "Инъекции", "Inyectables")[locale]}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6">
          {tx(
            "Neurotoxin, filler and a full-face plan. The amount is confirmed before treatment.",
            "Нейротоксин, филлер и план для всего лица. Объём подтверждаем до процедуры.",
            "Neurotoxina, relleno y un plan de rostro completo. La cantidad se confirma antes del tratamiento.",
          )[locale]}
        </p>
        <p className="price-subhead">{tx("Neurotoxin", "Нейротоксин", "Neurotoxina")[locale]}</p>
        <div>
          {tox.map((item) => (
            <article key={item.name.en} className="index-row">
              <span>
                <span className="block text-lg">{item.name[locale]}</span>
                <small>{item.detail[locale]}</small>
              </span>
              <span className="price text-3xl">{item.price}</span>
            </article>
          ))}
        </div>
        <p className="price-subhead">{tx("Filler & lips", "Филлер и губы", "Relleno y labios")[locale]}</p>
        <div>
          {[...items("filler"), ...harmony].map((item) => (
            <article key={item.name.en} className="index-row">
              <span>
                <span className="block text-lg">{item.name[locale]}</span>
                <small>{item.detail[locale]}</small>
              </span>
              <span className="price text-3xl">{item.price}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="skin" className="scroll-mt-28">
        <h2 className="display text-4xl md:text-6xl">{tx("Skin", "Кожа", "Piel")[locale]}</h2>
        <p className="mt-3 max-w-xl text-sm leading-6">
          {tx(
            "Skin quality work. The figure is set for your skin at consultation.",
            "Работа с качеством кожи. Итоговую сумму подбираем под вашу кожу на консультации.",
            "Trabajo sobre la calidad de la piel. La cifra se define para tu piel en la consulta.",
          )[locale]}
        </p>
        {skinBoosters ? (
          <div className="price-feature mt-8">
            <div>
              <p className="eyebrow">{skinBoosters.name[locale]}</p>
              <p className="price mt-3">{skinBoosters.price}</p>
              <p className="mt-3 max-w-md text-sm leading-6">{skinBoosters.unit[locale]}</p>
              <Link href={href(locale, `/services/${skinBoosters.slug}`)} className="link-quiet mt-6 inline-block">
                {skinBoosters.name[locale]}
              </Link>
            </div>
            <figure className="shot lane-shot">
              <Image
                src="/photos/svc-skin-boosters.webp"
                alt={tx("A drop of serum on skin.", "Капля сыворотки на коже.", "Una gota de sérum sobre la piel.")[locale]}
                fill
                sizes="(min-width: 900px) 28vw, 100vw"
                className="object-cover object-[32%_38%]"
              />
            </figure>
          </div>
        ) : null}
        <p className="price-subhead">{tx("Face protocols", "Протоколы лица", "Protocolos de rostro")[locale]}</p>
        <div>
          {skinProtocols.map((item) => (
            <article key={item.name.en} className="index-row">
              <span>
                <span className="block text-lg">{item.name[locale]}</span>
                <small>{item.detail[locale]}</small>
              </span>
              <span className="price text-3xl">{item.price}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="laser" className="scroll-mt-28">
        <h2 className="display text-4xl md:text-6xl">
          {tx("Laser & skin technology", "Лазер и технологии кожи", "Láser y tecnología de la piel")[locale]}
        </h2>
        {laser ? (
          <div className="price-feature mt-8">
            <div>
              <p className="eyebrow">{laser.name[locale]}</p>
              <p className="price mt-3">{laser.price}</p>
              <p className="mt-3 max-w-md text-sm leading-6">{laser.unit[locale]}</p>
              <p className="mt-4 max-w-md text-sm leading-6">
                {tx(
                  "Tone, redness, acne and texture. The area and the plan change the total.",
                  "Тон, покраснение, акне и текстура. Зона и план влияют на итоговую стоимость.",
                  "Tono, rojez, acné y textura. La zona y el plan cambian el total.",
                )[locale]}
              </p>
              <Link href={href(locale, `/services/${laser.slug}`)} className="link-quiet mt-6 inline-block">
                {laser.name[locale]}
              </Link>
            </div>
            <figure className="shot lane-shot">
              <Image
                src="/photos/svc-aerolase-laser.webp"
                alt={tx(
                  "A laser handpiece held near a cheek.",
                  "Лазерная насадка у щеки.",
                  "Una pieza de láser junto a una mejilla.",
                )[locale]}
                fill
                sizes="(min-width: 900px) 28vw, 100vw"
                className="object-cover object-center"
              />
            </figure>
          </div>
        ) : null}
      </section>

      <section id="wellness" className="scroll-mt-28">
        <h2 className="display text-4xl md:text-6xl">
          {tx("Wellness & body", "Восстановление и тело", "Bienestar y cuerpo")[locale]}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6">
          {tx(
            "IV formulas and small areas. Not a weight-loss program.",
            "Капельницы и локальные зоны. Это не программа снижения веса.",
            "Fórmulas IV y zonas localizadas. No es un programa para bajar de peso.",
          )[locale]}
        </p>
        <div className="mt-6">
          {[...items("iv"), ...items("body")].map((item) => (
            <article key={item.name.en} className="index-row">
              <span>
                <span className="block text-lg">{item.name[locale]}</span>
                <small>{item.detail[locale]}</small>
              </span>
              <span className="price text-3xl">{item.price}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-xl">
        <h2 className="eyebrow">{tx("Before you book", "До записи", "Antes de reservar")[locale]}</h2>
        <p className="mt-4 text-lg leading-8">{t.pricing.lead}</p>
        <p className="mt-3 text-sm">{t.pricing.unit}</p>
      </section>
    </div>
  );
}

export function ConsultationRate({ locale }: { locale: Locale }) {
  const row = items("consult")[0];
  if (!row) return null;
  return (
    <section className="consult-rate">
      <div className="wrap consult-rate-grid py-14 md:py-20">
        <div>
          <p className="eyebrow">{row.name[locale]}</p>
          <p className="price mt-4 text-7xl md:text-8xl">{row.price}</p>
          <p className="mt-4 max-w-md text-sm leading-6">{row.detail[locale]}</p>
          <Link href={href(locale, "/services/consultation")} className="btn-text mt-8">
            {row.name[locale]}
          </Link>
        </div>
        <figure className="shot consult-shot">
          <Image
            src="/reception.jpg"
            alt={tx(
              "Reception desk and the clinic wordmark.",
              "Стойка ресепшен и название клиники.",
              "Recepción y el nombre de la clínica.",
            )[locale]}
            fill
            sizes="(min-width: 900px) 36vw, 100vw"
            className="object-cover"
          />
        </figure>
      </div>
    </section>
  );
}
