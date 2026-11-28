import { Footer, MobileBar } from "@/components/footer";
import { Header } from "@/components/header";
import type { Locale } from "@/lib/locale";

export function Shell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <>
      <Header locale={locale} />
      <div className="pb-24 pt-[4.25rem] md:pb-0">{children}</div>
      <Footer locale={locale} />
      <MobileBar locale={locale} />
    </>
  );
}

export function Kicker({ index, children }: { index?: string; children: React.ReactNode }) {
  return (
    <p className="kicker flex items-center gap-3 text-[11px] uppercase tracking-[0.28em]">
      {index ? <span className="kicker-index">{index}</span> : null}
      {children}
    </p>
  );
}
