import { Finder } from "@/components/finder";
import { Kicker } from "@/components/shell";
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
  return pageMeta(locale, "/find", t.find.title, t.find.resultNote);
}

export default async function FindPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const t = getCopy(raw);

  return (
    <main className="mx-auto max-w-[980px] px-5 py-16 md:px-8 md:py-24">
      <Kicker>{t.find.kicker}</Kicker>
      <h1 className="mt-4 text-5xl font-extralight tracking-tight md:text-6xl">{t.find.title}</h1>
      <div className="mt-14">
        <Finder locale={raw} />
      </div>
    </main>
  );
}
