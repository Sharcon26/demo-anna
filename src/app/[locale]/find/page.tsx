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

export default async function FindPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const t = getCopy(raw);

  return (
    <main className="day-find">
      <header className="wrap day-find-head">
        <p className="day-label">{t.find.kicker}</p>
        <h1 className="display">{t.find.title}</h1>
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
