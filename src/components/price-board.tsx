import { priceGroups, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import type { Locale } from "@/lib/locale";
import Image from "next/image";

const shots: Record<string, { src: string; focus: string; alt: ReturnType<typeof tx> }> = {
  consult: {
    src: "/reception.jpg",
    focus: "object-center",
    alt: tx(
      "Reception desk and the clinic wordmark.",
      "Стойка ресепшен и название клиники.",
      "Recepción y el nombre de la clínica.",
    ),
  },
  tox: {
    src: "/photos/svc-neurotoxins.webp",
    focus: "object-center",
    alt: tx(
      "Close view of a forehead during an injection.",
      "Крупный план лба во время инъекции.",
      "Primer plano de la frente durante una inyección.",
    ),
  },
  filler: {
    src: "/photos/svc-lip-filler.webp",
    focus: "object-[22%_42%]",
    alt: tx("Close portrait of lips.", "Крупный план губ.", "Retrato cercano de los labios."),
  },
  protocols: {
    src: "/photos/svc-aerolase-laser.webp",
    focus: "object-center",
    alt: tx(
      "A laser handpiece held near a cheek.",
      "Лазерная насадка у щеки.",
      "Una pieza de láser junto a una mejilla.",
    ),
  },
};

export function PriceBoard({ locale }: { locale: Locale }) {
  const t = getCopy(locale);

  return (
    <div className="mt-10">
      <nav className="jump" aria-label={t.pricing.kicker}>
        {priceGroups.map((group, index) => (
          <a key={group.id} href={`#${group.id}`}>
            <small>
              0{index + 1} · {group.items[0]?.price}
            </small>
            <span>{group.title[locale]}</span>
          </a>
        ))}
      </nav>
      <div className="mt-12 space-y-16">
        {priceGroups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-28">
            <div className={shots[group.id] ? "price-head" : undefined}>
              {shots[group.id] ? (
                <figure className="shot price-shot">
                  <Image
                    src={shots[group.id].src}
                    alt={shots[group.id].alt[locale]}
                    fill
                    sizes="(min-width: 900px) 18rem, 100vw"
                    className={`object-cover ${shots[group.id].focus}`}
                  />
                </figure>
              ) : null}
              <h2 className="display text-4xl md:text-6xl">{group.title[locale]}</h2>
            </div>
            <div className="mt-4">
              {group.items.map((item) => (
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
        ))}
      </div>
      <p className="mt-8 text-sm text-warm">{t.pricing.unit}</p>
    </div>
  );
}
