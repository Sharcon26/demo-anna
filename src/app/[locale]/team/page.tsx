import { Kicker } from "@/components/shell";
import { team } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { isLocale, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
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
    <main className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-24">
      <Kicker index="05">{t.team.kicker}</Kicker>
      <h1 className="mt-4 max-w-4xl text-5xl font-extralight tracking-tight md:text-7xl">{t.team.title}</h1>
      <p className="mt-6 max-w-2xl text-base leading-7 text-mist">{t.team.lead}</p>
      <div className="mt-16 divide-y divide-line border-y border-line">
        {team.map((person) => (
          <article key={person.id} className="grid items-start gap-6 py-10 md:grid-cols-[8rem_1fr]">
            <div className="metal-stroke flex h-24 w-24 items-center justify-center text-xl tracking-[0.2em]">
              {person.initials}
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-terra">{person.role[raw]}</p>
              <h2 className="mt-2 text-4xl font-extralight">{person.name[raw]}</h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-mist">{person.text[raw]}</p>
              <p className="mt-4 text-[12px] uppercase tracking-[0.16em]">
                {t.team.languages} · {person.languages}
              </p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
