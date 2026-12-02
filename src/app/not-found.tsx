import { Logo } from "@/components/logo";
import { getCopy } from "@/lib/copy";
import { href, isLocale, type Locale } from "@/lib/locale";
import Link from "next/link";
import { headers } from "next/headers";

export default async function NotFound() {
  const headerLocale = (await headers()).get("x-locale") ?? "en";
  const locale: Locale = isLocale(headerLocale) ? headerLocale : "en";
  const t = getCopy(locale);

  return (
    <main className="wrap flex min-h-[70vh] flex-col justify-center py-24">
      <Logo locale={locale} />
      <h1 className="display mt-10 max-w-xl text-5xl md:text-7xl">{t.notFound.title}</h1>
      <p className="mt-4 max-w-md text-warm">{t.notFound.body}</p>
      <Link href={href(locale, "/")} className="btn mt-8 w-fit">
        {t.notFound.home}
      </Link>
    </main>
  );
}
