"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function revealAll(nodes: Element[]) {
  nodes.forEach((node) => node.classList.add("is-in"));
}

function setupReveals(root: ParentNode) {
  const nodes = [...root.querySelectorAll("[data-reveal]")];
  if (!nodes.length) return () => undefined;

  if (prefersReducedMotion()) {
    revealAll(nodes);
    return () => undefined;
  }

  const eager: Element[] = [];
  const scroll: Element[] = [];
  nodes.forEach((node) => {
    if (node.hasAttribute("data-reveal-eager") || node.classList.contains("is-in")) {
      eager.push(node);
    } else {
      scroll.push(node);
    }
  });

  requestAnimationFrame(() => revealAll(eager));

  if (!scroll.length) return () => undefined;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );

  scroll.forEach((node) => observer.observe(node));

  // Client islands can mount after the first pass; pick up late reveal nodes.
  const seen = new WeakSet<Element>(scroll);
  const late = new MutationObserver(() => {
    root.querySelectorAll("[data-reveal]:not(.is-in)").forEach((node) => {
      if (seen.has(node)) return;
      seen.add(node);
      if (node.hasAttribute("data-reveal-eager")) {
        node.classList.add("is-in");
        return;
      }
      observer.observe(node);
    });
  });
  late.observe(root instanceof Element ? root : document.body, { childList: true, subtree: true });

  return () => {
    observer.disconnect();
    late.disconnect();
  };
}

function setupParallax(root: ParentNode) {
  const nodes = [...root.querySelectorAll<HTMLElement>("[data-parallax]")];
  if (!nodes.length || prefersReducedMotion()) return () => undefined;
  if (window.matchMedia("(max-width: 899px)").matches) return () => undefined;

  let frame = 0;

  const update = () => {
    frame = 0;
    const vh = window.innerHeight || 1;
    nodes.forEach((node) => {
      const host = node.closest("[data-reveal]") ?? node;
      if (!host.classList.contains("is-in") && !host.hasAttribute("data-reveal-eager")) return;
      const rect = node.getBoundingClientRect();
      const progress = (vh / 2 - (rect.top + rect.height / 2)) / vh;
      const amount = Math.max(-14, Math.min(14, progress * 18));
      node.style.setProperty("--parallax-y", `${amount.toFixed(2)}px`);
    });
  };

  const onScroll = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    if (frame) window.cancelAnimationFrame(frame);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    nodes.forEach((node) => node.style.removeProperty("--parallax-y"));
  };
}

export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.body;
    const stopReveal = setupReveals(root);
    const stopParallax = setupParallax(root);
    return () => {
      stopReveal();
      stopParallax();
    };
  }, [pathname]);

  return null;
}
