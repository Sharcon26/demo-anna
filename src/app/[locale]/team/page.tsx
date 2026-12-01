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
    <main className="wrap py-14 md:py-20">
      <div className="team-layout">
        <div className="team-intro">
          <PageIntro kicker={t.team.kicker} title={t.team.title} lede={t.team.lead} />
          <BookButton className="btn mt-8">{t.nav.book}</BookButton>
          <figure className="shot team-still mt-8">
            <Image
              src="/photos/lounge.webp"
              alt={tx("The clinic lounge.", "Лаунж клиники.", "El salón de la clínica.")[raw]}
              fill
              sizes="(min-width: 900px) 32vw, 100vw"
              className="object-cover"
            />
          </figure>
        </div>
        <div className="role-stair">
          {team.map((person, index) => (
            <article key={person.id} className={index === 0 ? "role is-ink" : "role"}>
              <p className="display text-3xl italic text-accent">0{index + 1}</p>
              <p className="eyebrow mt-4">{person.role[raw]}</p>
              <h2 className="display mt-2 text-4xl">{person.name[raw]}</h2>
              <p className="mt-3 text-sm leading-6">{person.text[raw]}</p>
              <p className="meta mt-3">
                {t.team.languages} · {person.languages}
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
