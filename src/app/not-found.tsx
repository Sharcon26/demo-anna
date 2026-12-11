import { tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, isLocale, type Locale } from "@/lib/locale";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";

const page = {
  title: tx("This page", "Такой страницы", "Esta página"),
  accent: tx("isn’t here.", "здесь нет.", "no está aquí."),
  alt: tx("A face half-hidden behind pale fabric.", "Лицо, наполовину скрытое светлой тканью.", "Un rostro medio oculto tras una tela clara."),
};

export default async function NotFound() {
  const headerLocale = (await headers()).get("x-locale") ?? "en";
  const locale: Locale = isLocale(headerLocale) ? headerLocale : "en";
  const t = getCopy(locale);

  return (
    <main className="dl-inner dl-missing">
      <div className="wrap dl-missing-grid">
        <div>
          <p className="day-number">404</p>
          <h1 className="display dl-hero-title">
            <span>{page.title[locale]}</span>
            <mark>{page.accent[locale]}</mark>
          </h1>
          <p className="dl-hero-lead">{t.notFound.body}</p>
          <div className="dl-close-actions">
            <Link href={href(locale, "/")} className="dl-btn dl-btn-dark">
              {t.notFound.home}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link href={href(locale, "/services")} className="day-inline">
              {t.nav.services}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
        <figure className="dl-media dl-missing-photo">
          <Image src="/photos/start-band.webp" alt={page.alt[locale]} fill sizes="(min-width: 860px) 36vw, 100vw" />
        </figure>
      </div>
    </main>
  );
}
