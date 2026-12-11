"use client";

import { useEffect } from "react";

/**
 * Scroll-spy for the treatments menu. Marks the chip of the section in view,
 * turns legacy `?group=ID` links into `#ID`, and settles the initial hash once
 * the display font has loaded (so the offset doesn't drift).
 */
export function MenuSpy({ ids }: { ids: string[] }) {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>("[data-menu-chips]");
    const list = nav?.querySelector("ul");
    const links = new Map(
      ids.map((id) => [id, nav?.querySelector<HTMLAnchorElement>(`a[href="#${id}"]`) ?? null]),
    );

    const mark = (id: string | null) => {
      links.forEach((link, key) => {
        if (!link) return;
        if (key === id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      // Keep the active chip in view on narrow screens; back to the start above the menu.
      if (!list || list.scrollWidth <= list.clientWidth) return;
      const active = id ? links.get(id) : null;
      const left = active ? active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2 : 0;
      list.scrollTo({ left, behavior: "smooth" });
    };

    // The active group is the last one whose top has passed the reading line,
    // 40% down the viewport; above the menu, none is. An observer on the band
    // (30–40%) catches section edges; a throttled scroll check catches jumps
    // (Home key, fast flicks) where no edge crosses the band.
    let current: string | null = null;
    const update = () => {
      const line = window.innerHeight * 0.4 + 2;
      let next: string | null = null;
      for (const id of ids) {
        const node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top <= line) next = id;
      }
      if (next !== current) {
        current = next;
        mark(next);
      }
    };
    const observer = new IntersectionObserver(update, { rootMargin: "-30% 0px -60% 0px" });
    ids.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const params = new URLSearchParams(window.location.search);
    const legacy = params.get("group");
    let target = window.location.hash.slice(1);
    if (legacy && ids.includes(legacy)) {
      params.delete("group");
      const query = params.toString();
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${query ? `?${query}` : ""}#${legacy}`);
      target = legacy;
    }

    update();
    let cancelled = false;
    if (target && ids.includes(target)) {
      document.fonts.ready.then(() => {
        if (cancelled) return;
        document.getElementById(target)?.scrollIntoView({ block: "start" });
        update();
      });
    }

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ids]);

  return null;
}
