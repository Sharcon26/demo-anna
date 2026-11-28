"use client";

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
          <p className="text-[11px] uppercase tracking-[0.22em] text-terra">
            {t.find.step} {step + 1} {t.find.of} 3
          </p>
          <h2 className="mt-4 max-w-3xl text-4xl font-extralight tracking-tight md:text-6xl">{questions[step]}</h2>
          <div className="mt-10 grid gap-3">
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
                    <span className="mt-1 block text-sm normal-case tracking-normal text-mist">{body}</span>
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
                    <span className="mt-1 block text-sm normal-case tracking-normal text-mist">{body}</span>
                  </Choice>
                ))
              : null}
          </div>
          {step > 0 ? (
            <button type="button" className="mt-8 text-[11px] uppercase tracking-[0.18em] text-mist" onClick={() => setStep((value) => value - 1)}>
              {t.find.back}
            </button>
          ) : null}
        </div>
      ) : (
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-terra">{t.find.result}</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-mist">{t.find.resultNote}</p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {matches.map((service) => (
              <li key={service.slug} className="flex items-end justify-between gap-6 py-6">
                <Link href={href(locale, `/services/${service.slug}`)} className="text-3xl font-extralight">
                  {service.name[locale]}
                </Link>
                <span className="tabular-nums">{service.price}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={href(locale, concern ? `/book?service=${matches[0]?.slug ?? ""}` : "/book")} className="btn">
              {t.nav.book}
            </Link>
            <button type="button" className="text-[12px] uppercase tracking-[0.18em] text-mist" onClick={() => setStep(0)}>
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
    <button
      type="button"
      onClick={onClick}
      className={`rounded-[1.4rem] border px-5 py-5 text-left text-xl font-light uppercase tracking-[0.08em] ${
        selected ? "border-terra bg-terra/10" : "border-line bg-ink hover:border-snake/40"
      }`}
    >
      {children}
    </button>
  );
}
