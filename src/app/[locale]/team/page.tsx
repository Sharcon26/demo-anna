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

      <div className="wrap">
        <figure
          className="team-portrait relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] md:mx-0 md:max-w-[32rem]"
          data-reveal=""
        >
          <Image
            src="/photos/book-portrait.jpg"
            alt={tx(
              "Soft portrait light in the clinic.",
              "Мягкий портретный свет в клинике.",
              "Luz de retrato suave en la clínica.",
            )[raw]}
            width={512}
            height={640}
            sizes="(min-width: 900px) 32rem, 92vw"
            className="h-auto w-full"
            priority
          />
          <figcaption className="house-cap">
            {tx("Care stays with the clinic", "Наблюдение остаётся за клиникой", "El cuidado se queda en la clínica")[raw]}
          </figcaption>
        </figure>
      </div>

      <div className="wrap mt-14 md:mt-20">
        <p className="eyebrow" data-reveal="">
          {t.team.rolesKicker}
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
                <p className="meta">{person.name[raw]}</p>
                <h2 className="display mt-2 text-3xl md:text-4xl">{person.role[raw]}</h2>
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
