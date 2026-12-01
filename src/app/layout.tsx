import type { Metadata } from "next";
import { Manrope, Piazzolla } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
});

const piazzolla = Piazzolla({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "MED YOU SPA",
    template: "%s · MED YOU SPA",
  },
  description:
    "A medical spa in North Miami. Choose a concern, see the price, then request a consultation.",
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
