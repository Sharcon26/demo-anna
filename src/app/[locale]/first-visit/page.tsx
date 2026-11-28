import { Kicker } from "@/components/shell";
import { getCopy } from "@/lib/copy";
import { href, isLocale, pageMeta } from "@/lib/locale";
import type { Metadata } from "next";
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
  return pageMeta(locale, "/first-visit", t.first.title, t.first.feeNote);
}

export default async function FirstVisitPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const t = getCopy(raw);

  return (
    <main className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-24">
      <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_0.7fr]">
        <div>
          <Kicker index="04">{t.first.kicker}</Kicker>
          <h1 className="mt-4 max-w-4xl text-4xl font-light tracking-tight text-snake md:text-6xl">{t.first.title}</h1>
        </div>
        <p className="w-fit rounded-full bg-snake px-5 py-3 text-sm font-medium tracking-[0.14em] text-latex uppercase">
          $250 · {t.first.fee}
        </p>
      </div>

      <ol className="mt-12 grid gap-4 md:grid-cols-2">
        {t.first.steps.map(([index, title, body]) => (
          <li key={index} className="card rounded-[1.8rem] p-7 md:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-terra text-sm font-medium tracking-wide text-white">
              {index}
            </span>
            <h2 className="mt-6 text-2xl font-medium tracking-tight text-snake md:text-3xl">{title}</h2>
            <p className="mt-3 max-w-md text-base leading-7 text-snake">{body}</p>
          </li>
        ))}
      </ol>

      <section className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_1fr_0.95fr]">
        <article className="metal-stroke flex flex-col p-7 md:p-8">
          <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-terra">{t.first.fee}</p>
          <p className="mt-4 text-6xl font-medium tracking-tight text-snake">$250</p>
          <p className="mt-4 max-w-sm text-base leading-7 text-snake">{t.first.feeNote}</p>
          <Link href={href(raw, "/book")} className="btn mt-8 w-fit">
            {t.nav.book}
          </Link>
        </article>
        <article className="card rounded-[1.8rem] p-7 md:p-8">
          <h2 className="text-[12px] font-medium uppercase tracking-[0.18em] text-terra">{t.first.prepare}</h2>
          <ul className="mt-6 space-y-3">
            {t.first.prepareItems.map((item) => (
              <li key={item} className="rounded-2xl bg-latex px-4 py-3 text-base leading-7 text-snake">
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="card rounded-[1.8rem] p-7 md:p-8">
          <h2 className="text-[12px] font-medium uppercase tracking-[0.18em] text-terra">{t.first.cancel}</h2>
          <p className="mt-6 text-base leading-7 text-snake">{t.first.cancelBody}</p>
          <Link href={href(raw, "/policies/booking")} className="mt-6 inline-block text-base text-snake underline">
            {t.first.policy}
          </Link>
        </article>
      </section>
    </main>
  );
}
