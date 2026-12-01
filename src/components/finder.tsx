"use client";

import { BookButton } from "@/components/book-modal";
import { concerns, services, type ConcernId } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Link from "next/link";
import { useState } from "react";

export function Finder({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  const [step, setStep] = useState(0);
  const [concern, setConcern] = useState<ConcernId | null>(null);
  const [stage, setStage] = useState<number | null>(null);
  const [guard, setGuard] = useState<number | null>(null);

  const questions = [t.find.q1, t.find.q2, t.find.q3];
  const matches = concern ? services.filter((service) => service.concerns.includes(concern)).slice(0, 4) : [];

  return (
    <div>
      {step < 3 ? (
        <div>
          <p className="eyebrow">
            {t.find.step} {step + 1} {t.find.of} 3
          </p>
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.2rem,5vw,4rem)]">{questions[step]}</h2>
          <div className="mt-10">
            {step === 0
              ? concerns.map((item) => (
                  <Choice
                    key={item.id}
                    selected={concern === item.id}
                    onClick={() => {
                      setConcern(item.id);
                      setStep(1);
                    }}
                  >
                    {item.label[locale]}
                  </Choice>
                ))
              : null}
            {step === 1
              ? t.find.stages.map(([title, body], index) => (
                  <Choice
                    key={title}
                    selected={stage === index}
                    onClick={() => {
                      setStage(index);
                      setStep(2);
                    }}
                  >
                    <span className="block">{title}</span>
                    <span className="mt-1 block font-sans text-sm tracking-normal text-warm">{body}</span>
                  </Choice>
                ))
              : null}
            {step === 2
              ? t.find.guards.map(([title, body], index) => (
                  <Choice
                    key={title}
                    selected={guard === index}
                    onClick={() => {
                      setGuard(index);
                      setStep(3);
                    }}
                  >
                    <span className="block">{title}</span>
                    <span className="mt-1 block font-sans text-sm tracking-normal text-warm">{body}</span>
                  </Choice>
                ))
              : null}
          </div>
          {step > 0 ? (
            <button type="button" className="link-quiet mt-8" onClick={() => setStep((value) => value - 1)}>
              {t.find.back}
            </button>
          ) : null}
        </div>
      ) : (
        <div>
          <p className="eyebrow">{t.find.result}</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-warm">{t.find.resultNote}</p>
          <div className="mt-8">
            {matches.map((service) => (
              <Link key={service.slug} href={href(locale, `/services/${service.slug}`)} className="index-row">
                <span className="display text-3xl">{service.name[locale]}</span>
                <span className="price text-3xl">{service.price}</span>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <BookButton service={matches[0]?.slug} className="btn">
              {t.nav.book}
            </BookButton>
            <button type="button" className="link-quiet" onClick={() => setStep(0)}>
              {t.find.back}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Choice({
  children,
  onClick,
  selected,
}: {
  children: React.ReactNode;
  onClick: () => void;
  selected: boolean;
}) {
  return (
    <button type="button" onClick={onClick} className={`choice ${selected ? "is-on" : ""}`}>
      {children}
    </button>
  );
}
