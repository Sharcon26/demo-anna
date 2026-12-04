export const locales = ["en", "ru", "es"] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function href(locale: Locale, path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") return normalized;
  if (normalized === "/") return `/${locale}`;
  return `/${locale}${normalized}`;
}

export function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/").filter(Boolean)[0];
  if (first === "ru" || first === "es") return first;
  return "en";
}

export function pageMeta(locale: Locale, path: string, title: string, description: string) {
  const link = (value: Locale) => href(value, path);
  const url = link(locale);
  const ogImage = {
    url: "/brand/og-default.png",
    width: 1200,
    height: 630,
    alt: "MED YOU SPA",
  };

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "en-US": link("en"),
        ru: link("ru"),
        "es-US": link("es"),
        "x-default": link("en"),
      },
    },
    openGraph: {
      type: "website" as const,
      siteName: "MED YOU SPA",
      title,
      description,
      url,
      locale: locale === "ru" ? "ru_RU" : locale === "es" ? "es_US" : "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [ogImage.url],
    },
  };
}

export function switchLocale(pathname: string, next: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "ru" || parts[0] === "es" || parts[0] === "en") parts.shift();
  const rest = parts.length ? `/${parts.join("/")}` : "/";
  return href(next, rest);
}
