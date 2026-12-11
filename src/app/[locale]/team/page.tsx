import { InlineLink, InnerClose, InnerHero } from "@/components/inner";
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

const page = {
  title: tx("The people", "Люди,", "Las personas"),
  accent: tx("behind your visit.", "которые ведут ваш визит.", "detrás de tu visita."),
  roles: tx("Who does", "Кто", "Quién"),
  rolesAccent: tx("what.", "за что отвечает.", "hace qué."),
  photoAlt: tx(
    "Two women in white shirts, standing close in a bright studio.",
    "Две женщины в белых рубашках стоят рядом в светлой студии.",
    "Dos mujeres con camisas blancas, juntas en un estudio luminoso.",
  ),
  closeTitle: tx("Meet us", "Познакомимся", "Conócenos"),
  closeAccent: tx("at the consultation.", "на консультации.", "en la consulta."),
  closeBody: tx(
    "Your plan is made in person, by the people who will carry it through. Tell us your language when you book — EN, RU or ES.",
    "План составляют лично — те, кто потом будет его вести. При записи укажите удобный язык: EN, RU или ES.",
    "Tu plan se hace en persona, con quienes lo van a llevar adelante. Al reservar, dinos tu idioma: EN, RU o ES.",
  ),
  closeAlt: tx("Two women in pale silk against a warm wall.", "Две женщины в светлом шёлке у тёплой стены.", "Dos mujeres en seda clara junto a una pared cálida."),
};

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const t = getCopy(raw);

  return (
    <main className="dl-inner dl-team">
      <InnerHero title={page.title[raw]} accent={page.accent[raw]} lead={t.team.lead}>
        <InlineLink locale={raw} to="/first-visit">{t.nav.first}</InlineLink>
      </InnerHero>

      <section className="wrap dl-team-spread" aria-labelledby="team-roles">
        <figure className="dl-media dl-team-photo">
          <Image
            src="/photos/new-3.JPG"
            alt={page.photoAlt[raw]}
            fill
            sizes="(min-width: 800px) 41vw, 100vw"
            priority
          />
        </figure>
        <div className="dl-team-body">
          <h2 id="team-roles" className="display dl-section-title">
            <span>{page.roles[raw]}</span> <mark>{page.rolesAccent[raw]}</mark>
          </h2>
          <ol className="dl-team-roles" role="list">
            {team.map((role, index) => (
              <li key={role.id}>
                <span className="day-number" aria-hidden="true">0{index + 1}</span>
                <div>
                  <p className="day-label">{role.role[raw]}</p>
                  <h3 className="display">{role.name[raw]}</h3>
                  <p className="dl-copy">{role.text[raw]}</p>
                  <p className="dl-team-lang">
                    <span>{t.team.languages}</span> {role.languages}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="dl-fine">{t.team.note}</p>
        </div>
      </section>

      <InnerClose
        locale={raw}
        title={page.closeTitle[raw]}
        accent={page.closeAccent[raw]}
        body={page.closeBody[raw]}
        link={{ href: "/first-visit", label: t.nav.first }}
        image="/photos/new-6.JPG"
        imageAlt={page.closeAlt[raw]}
        focus="50% 22%"
      />
    </main>
  );
}
