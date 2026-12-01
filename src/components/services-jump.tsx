"use client";

import { useEffect, useState } from "react";

type Jump = { id: string; label: string };

export function ServicesJump({
  items,
  label,
  initial,
}: {
  items: Jump[];
  label: string;
  initial?: string;
}) {
  const [active, setActive] = useState(
    initial && items.some((item) => item.id === initial) ? initial : (items[0]?.id ?? ""),
  );

  useEffect(() => {
    const nodes = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      {
        rootMargin: "-28% 0px -55% 0px",
        threshold: [0.08, 0.2, 0.35],
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="svc-jump" aria-label={label}>
      <div className="svc-jump-track">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={active === item.id ? "is-active" : undefined}
            aria-current={active === item.id ? "true" : undefined}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
