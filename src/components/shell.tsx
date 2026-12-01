import { BookProvider } from "@/components/book-modal";
import { Footer, MobileBar } from "@/components/footer";
import { Header } from "@/components/header";
import { MotionRoot } from "@/components/motion-root";
import type { Locale } from "@/lib/locale";

export function Shell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <BookProvider locale={locale}>
      <Header locale={locale} />
      <div id="content" className="pt-[4.25rem] pb-16 lg:pb-0">
        {children}
      </div>
      <Footer locale={locale} />
      <MobileBar locale={locale} />
      <MotionRoot />
    </BookProvider>
  );
}

export function PageIntro({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede?: string;
}) {
  return (
    <header className="max-w-4xl">
      <p className="eyebrow" data-reveal="" data-reveal-eager="">
        {kicker}
      </p>
      <h1 className="display mt-4 text-[clamp(2.8rem,6vw,5.4rem)]" data-reveal="" data-reveal-eager="" data-reveal-delay="1">
        {title}
      </h1>
      {lede ? (
        <p className="lede mt-6 max-w-xl" data-reveal="" data-reveal-eager="" data-reveal-delay="2">
          {lede}
        </p>
      ) : null}
    </header>
  );
}
