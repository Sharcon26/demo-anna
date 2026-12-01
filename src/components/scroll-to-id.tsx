"use client";

import { useEffect } from "react";

export function ScrollToId({ id }: { id?: string }) {
  useEffect(() => {
    if (!id) return;
    const node = document.getElementById(id);
    if (!node) return;
    const frame = window.requestAnimationFrame(() => {
      node.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [id]);

  return null;
}
