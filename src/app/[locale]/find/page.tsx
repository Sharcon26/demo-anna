import { Finder } from "@/components/finder";
import { tx } from "@/lib/content";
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
  return pageMeta(locale, "/find", t.find.title, t.find.resultNote);
}

const page = {
  title: tx("Three questions.", "Три вопроса —", "Tres preguntas."),
  accent: tx("One place to start.", "и ясно, с чего начать.", "Un punto de partida."),
  lead: tx(
    "Tell us what bothers you and what matters most. You'll get a short list of treatments to discuss — not a diagnosis.",
    "Расскажите, что беспокоит и что для вас важнее. Получите короткий список процедур для обсуждения — это не диагноз.",
    "Cuéntanos qué te molesta y qué te importa más. Recibirás una lista corta de tratamientos para conversar, no un diagnóstico.",
  ),
};

export default async function FindPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();

  return (
    <main className="dl-inner day-find">
      <header className="wrap dl-hero day-find-head">
        <h1 className="display dl-hero-title">
          <span>{page.title[raw]}</span>
          <mark>{page.accent[raw]}</mark>
        </h1>
        <div className="dl-hero-side">
          <p className="dl-hero-lead">{page.lead[raw]}</p>
        </div>
      </header>
      <div className="wrap day-find-grid">
        <Finder locale={raw} />
        <figure className="day-find-photo">
          <Image
            src="/photos/svc-dermal-fillers.webp"
            alt={tx("Profile portrait of a face.", "Портрет лица в профиль.", "Retrato de un rostro de perfil.")[raw]}
            fill
            sizes="(min-width: 1100px) 336px, (min-width: 760px) 280px, 100vw"
            className="object-cover object-[center_28%]"
          />
        </figure>
      </div>
    </main>
  );
}
