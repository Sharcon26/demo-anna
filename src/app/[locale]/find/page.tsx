import { Finder } from "@/components/finder";
import { PageIntro } from "@/components/shell";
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
    <main className="wrap py-14 md:py-20 pb-16 md:pb-24">
      <PageIntro kicker={t.find.kicker} title={t.find.title} />
      <div className="find-layout mt-12">
        <figure className="shot find-still" data-reveal="media" data-reveal-from="left" data-reveal-eager="" data-parallax="">
          <Image
            src="/photos/svc-dermal-fillers.webp"
            alt={tx("Profile portrait of a face.", "Портрет лица в профиль.", "Retrato de un rostro de perfil.")[raw]}
            fill
            sizes="(min-width: 900px) 36vw, 100vw"
            className="object-cover object-[center_28%]"
            priority
          />
        </figure>
        <div data-reveal="" data-reveal-eager="" data-reveal-delay="1">
          <Finder locale={raw} />
        </div>
      </div>
    </main>
  );
}
