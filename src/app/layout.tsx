import type { Metadata } from "next";
import { Golos_Text, Prata } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import "./daylight.css";
import "./daylight-inner.css";

const golos = Golos_Text({
  variable: "--font-golos",
  subsets: ["latin", "cyrillic"],
});

const prata = Prata({
  variable: "--font-prata",
  subsets: ["latin", "cyrillic"],
  weight: "400",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://demo-anna-ojxv.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MED YOU SPA",
    template: "%s · MED YOU SPA",
  },
  description:
    "Aesthetic medicine on Biscayne Boulevard. The first visit is a consultation. The plan and the price come before treatment.",
  applicationName: "MED YOU SPA",
  icons: {
    icon: [
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/brand/favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/brand/favicon-32.png",
  },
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
    title: "MED YOU SPA · North Miami",
    description:
      "Aesthetic medicine on Biscayne Boulevard. The first visit is a consultation. The plan and the price come before treatment.",
    images: [
      {
        url: "/brand/og-default.png",
        width: 1200,
        height: 630,
        alt: "MED YOU SPA — North Miami",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MED YOU SPA · North Miami",
    description:
      "Aesthetic medicine on Biscayne Boulevard. The first visit is a consultation. The plan and the price come before treatment.",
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
    <html lang={locale} className={`${golos.variable} ${prata.variable}`}>
      <body className="min-h-screen bg-ivory text-espresso antialiased">{children}</body>
    </html>
  );
}
