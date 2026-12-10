"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

export type ResultPair = {
  id: string;
  label: string;
  note: string;
  before: string;
  after: string;
};

type Props = {
  kicker: string;
  title: string;
  titleEnd: string;
  lead: string;
  pairs: ResultPair[];
  beforeLabel: string;
  afterLabel: string;
};

export function BeforeAfter({ kicker, title, titleEnd, lead, pairs, beforeLabel, afterLabel }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [pos, setPos] = useState(54);
  const pair = pairs[index];

  function move(clientX: number) {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(92, Math.max(8, next)));
  }

  function show(next: number) {
    setIndex((next + pairs.length) % pairs.length);
    setPos(54);
  }

  return (
    <div className="wrap day-results-grid">
      <div className="day-results-copy">
        <p className="day-label">{kicker}</p>
        <h2 className="display" id="day-results-title">
          <span>{title}</span>
          <mark>{titleEnd}</mark>
        </h2>
        <p className="day-results-lead">{lead}</p>
        <div className="day-results-cases" role="tablist" aria-label={title}>
          {pairs.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={itemIndex === index}
              className="day-results-case"
              onClick={() => show(itemIndex)}
            >
              <span className="day-number" aria-hidden="true">{String(itemIndex + 1).padStart(2, "0")}</span>
              <span>
                <strong>{item.label}</strong>
                <span>{item.note}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="day-ba">
      <div ref={frame} className="day-ba-frame" style={{ ["--pos" as string]: pos }}>
        <img key={`${pair.id}-after`} src={pair.after} alt="" className="day-ba-after" draggable={false} />
        <div className="day-ba-before">
          <img key={`${pair.id}-before`} src={pair.before} alt="" className="day-ba-clip" draggable={false} />
        </div>
        <span className="day-ba-tag day-ba-tag-before">{beforeLabel}</span>
        <span className="day-ba-tag day-ba-tag-after">{afterLabel}</span>
        <div
          className="day-ba-hit"
          role="slider"
          tabIndex={0}
          aria-label={`${pair.label}. ${beforeLabel} / ${afterLabel}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% ${afterLabel}`}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            move(event.clientX);
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) move(event.clientX);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") setPos((value) => Math.max(8, value - 4));
            if (event.key === "ArrowRight") setPos((value) => Math.min(92, value + 4));
          }}
        >
          <span className="day-ba-line" />
          <span className="day-ba-knob" aria-hidden="true">
            <ChevronLeft size={14} />
            <ChevronRight size={14} />
          </span>
        </div>
      </div>
      </div>
    </div>
  );
}
