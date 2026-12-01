import { isLocale, href, pageMeta } from "@/lib/locale";
import { getCopy } from "@/lib/copy";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getCopy(locale);
  return {
    ...pageMeta(locale, "/services", t.services.hero, t.services.lead),
    robots: { index: false, follow: true },
  };
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  permanentRedirect(href(raw, "/services"));
}
