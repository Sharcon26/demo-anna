import { Shell } from "@/components/shell";
import { isLocale, locales, type Locale } from "@/lib/locale";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Shell locale={locale as Locale}>{children}</Shell>;
}
