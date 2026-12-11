"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const BA_SIZES = "(min-width: 1024px) 60vw, 100vw";

export type ResultPair = {
  id: string;
  label: string;
  note: string;
  before: string;
  after: string;
};

type Props = {
  kicker?: string;
  title: string;
  titleEnd: string;
  titleId?: string;
  lead: string;
  pairs: ResultPair[];
  beforeLabel: string;
  afterLabel: string;
  disclaimer?: string;
};

const START = 54;
const MIN = 8;
const MAX = 92;

export function BeforeAfter({
  kicker,
  title,
  titleEnd,
  titleId = "day-proof-title",
  lead,
  pairs,
  beforeLabel,
  afterLabel,
  disclaimer,
}: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [pos, setPos] = useState(START);
  const pair = pairs[index];

  function move(clientX: number) {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(MAX, Math.max(MIN, next)));
  }

  function show(next: number, focus = false) {
    const target = (next + pairs.length) % pairs.length;
    setIndex(target);
    setPos(START);
    if (focus) tabs.current[target]?.focus();
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: pairs.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    show(keys[event.key], true);
  }

  function onSliderKey(event: KeyboardEvent<HTMLDivElement>) {
    const step: Record<string, (value: number) => number> = {
      ArrowLeft: (value) => value - 4,
      ArrowDown: (value) => value - 4,
      ArrowRight: (value) => value + 4,
      ArrowUp: (value) => value + 4,
      Home: () => MIN,
      End: () => MAX,
    };
    const next = step[event.key];
    if (!next) return;
    event.preventDefault();
    setPos((value) => Math.min(MAX, Math.max(MIN, next(value))));
  }

  // The whole frame is draggable. A touch only moves the line once it travels sideways,
  // so a vertical swipe over the photo still scrolls the page (touch-action: pan-y).
  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    if (event.pointerType !== "touch") move(event.clientX);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) move(event.clientX);
  }

  return (
    <div className="wrap day-proof-stage">
      <div className="day-proof-head" data-reveal="">
        {kicker ? <p className="day-label">{kicker}</p> : null}
        <h2 className="display" id={titleId}>
          <span>{title}</span>
          <mark>{titleEnd}</mark>
        </h2>
        <p className="day-proof-lead">{lead}</p>
      </div>

      <div
        className="day-ba"
        id="day-proof-panel"
        role="tabpanel"
        aria-labelledby={`day-proof-tab-${pair.id}`}
      >
        <div
          ref={frame}
          className="day-ba-frame"
          style={{ ["--pos" as string]: pos }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
        >
          <Image key={`${pair.id}-after`} src={pair.after} alt="" width={1024} height={1024} sizes={BA_SIZES} className="day-ba-after" draggable={false} />
          <div className="day-ba-before">
            <Image key={`${pair.id}-before`} src={pair.before} alt="" width={1024} height={1024} sizes={BA_SIZES} className="day-ba-clip" draggable={false} />
          </div>
          <span className="day-ba-tag day-ba-tag-before" aria-hidden="true">{beforeLabel}</span>
          <span className="day-ba-tag day-ba-tag-after" aria-hidden="true">{afterLabel}</span>
          <div
            className="day-ba-hit"
            role="slider"
            tabIndex={0}
            aria-label={`${pair.label}. ${beforeLabel} / ${afterLabel}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${Math.round(pos)}% ${beforeLabel}`}
            onKeyDown={onSliderKey}
          >
            <span className="day-ba-line" />
            <span className="day-ba-knob" aria-hidden="true">
              <ChevronLeft size={14} />
              <ChevronRight size={14} />
            </span>
          </div>
        </div>
      </div>

      <div className="day-proof-tabs" role="tablist" aria-label={`${title} ${titleEnd}`}>
        {pairs.map((item, itemIndex) => {
          const selected = itemIndex === index;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabs.current[itemIndex] = node;
              }}
              id={`day-proof-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="day-proof-panel"
              tabIndex={selected ? 0 : -1}
              className="day-proof-tab display"
              onClick={() => show(itemIndex)}
              onKeyDown={onTabKey}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <p className="day-proof-note" aria-live="polite">
        <span key={pair.id}>{pair.note}</span>
      </p>
      {disclaimer ? <p className="day-proof-disclaimer">{disclaimer}</p> : null}
    </div>
  );
}
