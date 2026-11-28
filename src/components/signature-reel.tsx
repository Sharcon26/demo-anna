"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export type ReelItem = {
  href: string;
  image: string;
  name: string;
  summary: string;
  fromLabel: string;
  from: string;
};

export function SignatureReel({
  kicker,
  title,
  items,
}: {
  kicker: string;
  title: string;
  items: ReelItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!section || !sticky || !track || !bar) return;

    const desktop = window.matchMedia("(min-width: 900px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const measure = () => {
      if (!desktop.matches || reduce.matches) {
        section.style.height = "";
        track.style.transform = "";
        bar.style.transform = "scaleX(1)";
        return;
      }
      const windowBox = track.parentElement;
      if (!windowBox) return;
      const extra = Math.max(0, track.scrollWidth - windowBox.clientWidth);
      section.style.height = `${sticky.offsetHeight + extra}px`;
    };

    const paint = () => {
      if (!desktop.matches || reduce.matches) return;
      const windowBox = track.parentElement;
      if (!windowBox) return;
      const header = 68;
      const travel = Math.max(1, section.offsetHeight - sticky.offsetHeight);
      const passed = Math.min(Math.max(header - section.getBoundingClientRect().top, 0), travel);
      const extra = Math.max(0, track.scrollWidth - windowBox.clientWidth);
      const progress = passed / travel;
      track.style.transform = `translate3d(${-progress * extra}px,0,0)`;
      bar.style.transform = `scaleX(${Math.max(0.04, progress)})`;
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };

    const onResize = () => {
      measure();
      paint();
    };

    measure();
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    desktop.addEventListener("change", onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      desktop.removeEventListener("change", onResize);
    };
  }, []);

  return (
    <section ref={sectionRef} className="reel">
      <div ref={stickyRef} className="reel-sticky">
        <div className="reel-head">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-terra">{kicker}</p>
            <h2 className="display mt-3 max-w-[14ch] text-4xl leading-[0.98] md:text-6xl">{title}</h2>
          </div>
          <div className="reel-progress" aria-hidden>
            <span ref={barRef} />
          </div>
        </div>
        <div className="reel-window">
          <div ref={trackRef} className="reel-track">
            {items.map((item, index) => (
              <Link key={item.href + item.name} href={item.href} className="reel-card">
                <img src={item.image} alt="" />
                <span className="reel-shade">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#d8d9d7]/75">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="display mt-2 block text-3xl leading-none text-[#d8d9d7] md:text-4xl">{item.name}</span>
                  <span className="mt-2 block max-w-[28ch] text-sm leading-5 text-[#d8d9d7]/75">{item.summary}</span>
                  <span className="display mt-4 block text-3xl text-terra">
                    {item.fromLabel} {item.from}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
