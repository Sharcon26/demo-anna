import type { Metadata } from "next";
import { Manrope, Piazzolla } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
});

const piazzolla = Piazzolla({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://demo-anna-ojxv.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MED YOU SPA",
    template: "%s · MED YOU SPA",
  },
  description:
    "Medical spa in North Miami for Botox, fillers, skin and laser. Listed prices, consultation-first care.",
  applicationName: "MED YOU SPA",
  keywords: [
    "MED YOU SPA",
    "Miami med spa",
    "North Miami Botox",
    "dermal fillers Miami",
    "laser skin treatment",
  ],
  authors: [{ name: "MED YOU SPA" }],
  openGraph: {
    type: "website",
    siteName: "MED YOU SPA",
    title: "MED YOU SPA · Botox, Fillers & Laser in Miami",
    description:
      "Medical spa in North Miami for Botox, fillers, skin and laser. Listed prices, consultation-first care.",
    images: [
      {
        url: "/brand/og-default.png",
        width: 1200,
        height: 630,
        alt: "MED YOU SPA — North Miami medical spa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MED YOU SPA · Botox, Fillers & Laser in Miami",
    description:
      "Medical spa in North Miami for Botox, fillers, skin and laser. Listed prices, consultation-first care.",
    images: ["/brand/og-default.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = (await headers()).get("x-locale") ?? "en";

  return (
    <html lang={locale} className={`${manrope.variable} ${piazzolla.variable}`}>
      <body className="min-h-screen bg-ivory text-espresso antialiased">{children}</body>
    </html>
  );
}
