import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { headers } from "next/headers";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "cyrillic"],
  weight: ["200", "300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "MED YOU SPA",
    template: "%s · MED YOU SPA",
  },
  description:
    "A medical spa in North Miami. Choose by concern, see the price, then book a consultation.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = (await headers()).get("x-locale") ?? "en";

  return (
    <html lang={locale} data-theme="dark" className={`${montserrat.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-latex text-snake antialiased">
        <Script id="mys-theme" strategy="beforeInteractive">
          {`try{if(localStorage.getItem('mys-theme')==='light')delete document.documentElement.dataset.theme}catch(e){}`}
        </Script>
        {children}
      </body>
    </html>
  );
}
