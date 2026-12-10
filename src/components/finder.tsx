"use client";

import { BookButton } from "@/components/book-modal";
import { concerns, services, type ConcernId } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import { href, type Locale } from "@/lib/locale";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";

export function Finder({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  const [step, setStep] = useState(0);
  const [concern, setConcern] = useState<ConcernId | null>(null);
  const [stage, setStage] = useState<number | null>(null);
  const [guard, setGuard] = useState<number | null>(null);

  const questions = [t.find.q1, t.find.q2, t.find.q3];
  const matches = concern ? services.filter((service) => service.concerns.includes(concern)).slice(0, 4) : [];
  const panel = useRef<HTMLDivElement>(null);
  const [panelMin, setPanelMin] = useState<number>();

  useLayoutEffect(() => {
    const node = panel.current;
    if (!node) return;

    const sync = () => {
      if (step !== 0) return;
      const inner = node.firstElementChild;
      const height = inner instanceof HTMLElement ? inner.getBoundingClientRect().height : node.getBoundingClientRect().height;
      setPanelMin(Math.ceil(height));
    };

    sync();
    window.addEventListener("resize", sync);
    document.fonts?.ready.then(sync).catch(() => undefined);
    return () => window.removeEventListener("resize", sync);
  }, [step, locale]);

  return (
    <div className="day-find-panel" ref={panel} style={panelMin ? { minHeight: panelMin } : undefined}>
      {step < 3 ? (
        <div>
          <p className="day-find-step">
            <span>{String(step + 1).padStart(2, "0")}</span>
            <span aria-hidden="true">/</span>
            <span>03</span>
          </p>
          <h2 className="display day-find-question">{questions[step]}</h2>
          <div className="day-find-choices">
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
                    <span className="day-find-choice-title">{title}</span>
                    <span className="day-find-choice-body">{body}</span>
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
                    <span className="day-find-choice-title">{title}</span>
                    <span className="day-find-choice-body">{body}</span>
                  </Choice>
                ))
              : null}
          </div>
          {step > 0 ? (
            <button type="button" className="day-inline day-find-back" onClick={() => setStep((value) => value - 1)}>
              {t.find.back}
            </button>
          ) : null}
        </div>
      ) : (
        <div>
          <p className="day-find-step">{t.find.result}</p>
          <p className="day-find-note">{t.find.resultNote}</p>
          <div className="day-find-results">
            {matches.map((service) => (
              <Link key={service.slug} href={href(locale, `/services/${service.slug}`)} className="day-find-result">
                <span>{service.name[locale]}</span>
                <span className="price">{service.price}</span>
              </Link>
            ))}
          </div>
          <div className="day-find-actions">
            <BookButton service={matches[0]?.slug} className="btn day-find-book">
              {t.nav.book}
            </BookButton>
            <button
              type="button"
              className="day-inline day-find-back"
              onClick={() => {
                setConcern(null);
                setStage(null);
                setGuard(null);
                setStep(0);
              }}
            >
              {t.find.again}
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
    <button type="button" onClick={onClick} className={`day-find-choice${selected ? " is-on" : ""}`}>
      {children}
    </button>
  );
}
