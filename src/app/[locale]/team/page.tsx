import { BookButton } from "@/components/book-modal";
import { PageIntro } from "@/components/shell";
import { team, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { isLocale, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getCopy(locale);
  return pageMeta(locale, "/team", t.team.title, t.team.lead);
}

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const t = getCopy(raw);

  return (
    <main className="pb-16 md:pb-24">
      <div className="wrap py-14 md:py-20">
        <PageIntro kicker={t.team.kicker} title={t.team.title} lede={t.team.lead} />
        <div className="mt-8" data-reveal="" data-reveal-eager="" data-reveal-delay="3">
          <BookButton className="btn">{t.nav.book}</BookButton>
        </div>
      </div>

      <figure className="shot team-bleed" data-reveal="media" data-reveal-from="up" data-parallax="">
        <Image
          src="/photos/lounge.webp"
          alt={tx("The clinic lounge.", "Лаунж клиники.", "El salón de la clínica.")[raw]}
          fill
          sizes="100vw"
          className="object-cover object-[center_60%]"
        />
        <figcaption className="house-cap">{tx("Interior", "Интерьер", "Interior")[raw]}</figcaption>
      </figure>

      <div className="wrap mt-14 md:mt-20">
        <p className="eyebrow" data-reveal="">
          {tx("Roles on the visit", "Роли на визите", "Roles en la visita")[raw]}
        </p>
        <div className="role-list mt-6">
          {team.map((person, index) => (
            <article
              key={person.id}
              className="role-row"
              data-reveal=""
              data-reveal-delay={String(Math.min(index + 1, 4))}
            >
              <span className="display text-2xl italic text-accent">0{index + 1}</span>
              <div>
                <h2 className="display text-3xl md:text-4xl">{person.role[raw]}</h2>
                <p className="mt-3 max-w-xl text-sm leading-6">{person.text[raw]}</p>
                <p className="meta mt-3">
                  {t.team.languages} · {person.languages}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-md text-sm text-warm" data-reveal="">
          {t.team.note}
        </p>
      </div>
    </main>
  );
}
