import { BookButton } from "@/components/book-modal";
import { team, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, isLocale, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
import Image from "next/image";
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
  return pageMeta(locale, "/team", t.team.title, t.team.lead);
}

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const t = getCopy(raw);

  return (
    <main className="dl-inner dl-team">
      <header className="wrap dl-masthead">
        <p className="eyebrow">{t.team.kicker}</p>
        <div className="dl-masthead-grid">
          <h1 className="display dl-title">{t.team.title}</h1>
          <div className="dl-masthead-note">
            <p className="dl-copy">{t.team.lead}</p>
            <Link href={href(raw, "/first-visit")} className="dl-link">{t.nav.first}</Link>
          </div>
        </div>
      </header>

      <section className="wrap dl-team-spread" aria-labelledby="team-roles">
        <figure>
          <div className="dl-media dl-team-photo">
            <Image
              src="/reception.jpg"
              alt={tx(
                "Reception desk and the clinic wordmark.",
                "Стойка ресепшен и название клиники.",
                "Recepción y el nombre de la clínica.",
              )[raw]}
              fill
              sizes="(min-width: 800px) 41vw, 100vw"
              priority
            />
          </div>
          <figcaption className="dl-caption">{t.contact.photoCaption}</figcaption>
        </figure>
        <div>
          <h2 id="team-roles" className="eyebrow">{t.team.rolesKicker}</h2>
          <ol className="dl-team-roles" role="list">
            {team.map((role, index) => (
              <li key={role.id}>
                <span className="dl-marker" aria-hidden="true">0{index + 1}</span>
                <div>
                  <p className="dl-fine">{role.role[raw]}</p>
                  <h3 className="display dl-subheading">{role.name[raw]}</h3>
                  <p className="dl-copy">{role.text[raw]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="dl-end">
        <div className="wrap dl-end-grid">
          <div>
            <h2 className="display dl-heading">{t.first.title}</h2>
            <p className="dl-copy">{t.team.note}</p>
          </div>
          <div className="dl-actions">
            <BookButton service="consultation" className="btn">{t.first.request}</BookButton>
          </div>
        </div>
      </section>
    </main>
  );
}
