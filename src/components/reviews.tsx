"use client";

import { tx } from "@/lib/content";
import type { Locale } from "@/lib/locale";
import { reviews } from "@/lib/showcase";
import { useEffect, useRef, useState } from "react";

export function Reviews({ locale }: { locale: Locale }) {
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const dragging = useRef(false);
  const paused = useRef(false);
  const lastX = useRef(0);
  const [grabbing, setGrabbing] = useState(false);
  const label = tx("Reviews", "Отзывы", "Reseñas")[locale];

  useEffect(() => {
    const track = trackRef.current;
    const set = setRef.current;
    if (!track || !set) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const width = set.offsetWidth;
      const dt = now - last;
      last = now;
      if (width > 0 && !dragging.current && !paused.current && !reduce.matches) {
        offset.current += (dt / 1000) * 36;
      }
      if (width > 0) offset.current = ((offset.current % width) + width) % width;
      track.style.transform = `translate3d(${-offset.current}px,0,0)`;
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  function wrap(delta: number) {
    const width = setRef.current?.offsetWidth ?? 0;
    if (width <= 0) return;
    offset.current = ((offset.current + delta) % width + width) % width;
  }

  return (
    <div
      ref={railRef}
      className={`review-rail${grabbing ? " is-dragging" : ""}`}
      role="region"
      aria-label={label}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        dragging.current = true;
        lastX.current = event.clientX;
        setGrabbing(true);
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!dragging.current) return;
        const dx = event.clientX - lastX.current;
        lastX.current = event.clientX;
        wrap(-dx);
      }}
      onPointerUp={() => {
        dragging.current = false;
        setGrabbing(false);
      }}
      onPointerCancel={() => {
        dragging.current = false;
        setGrabbing(false);
      }}
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
        dragging.current = false;
        setGrabbing(false);
      }}
    >
      <div ref={trackRef} className="review-track">
        {[0, 1].map((copy) => (
          <div key={copy} ref={copy === 0 ? setRef : undefined} className="review-set" aria-hidden={copy === 1}>
            {reviews.map((review) => (
              <article key={`${copy}-${review.tag.en}`} className="review-card copy-plate">
                <p className="text-[11px] uppercase tracking-[0.18em] text-terra">{review.tag[locale]}</p>
                <p className="display mt-4 text-2xl leading-snug">{review.quote[locale]}</p>
              </article>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
