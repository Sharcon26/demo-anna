"use client";

import type { ConcernId } from "@/lib/content";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type ConcernGuideEntry = {
  id: ConcernId;
  label: string;
  note: string;
  photo: string;
  treatments: { href: string; name: string }[];
};

export function HomeConcernGuide({
  entries,
  groupLabel,
  treatmentsLabel,
  children,
}: {
  entries: ConcernGuideEntry[];
  groupLabel: string;
  treatmentsLabel: string;
  children: React.ReactNode;
}) {
  const [active, setActive] = useState<ConcernId>("skin");
  const selected = entries.find((entry) => entry.id === active) ?? entries[0];
  if (!selected) return null;

  return (
    <div className="day-guide-grid">
      <div className="day-guide-sidebar">
        {children}
        <div className="day-guide-choices" role="group" aria-label={groupLabel}>
          {entries.map((entry) => (
            <button
              key={entry.id}
              type="button"
              aria-pressed={selected.id === entry.id}
              aria-controls="day-guide-results"
              onClick={() => setActive(entry.id)}
            >
              <span>{entry.label}</span>
              {selected.id === entry.id ? <Check size={16} aria-hidden="true" /> : null}
            </button>
          ))}
        </div>
      </div>
      <div className="day-guide-results" id="day-guide-results">
        <div className="day-guide-photo" data-concern={selected.id}>
          <Image src={selected.photo} alt="" fill sizes="(min-width: 1450px) 820px, (min-width: 880px) 57vw, 91vw" />
        </div>
        <div className="day-guide-results-copy" aria-live="polite">
          <div className="day-guide-result-intro">
            <h3>{selected.label}</h3>
            <p>{selected.note}</p>
          </div>
          <ul role="list" aria-label={treatmentsLabel}>
            {selected.treatments.map((treatment) => (
              <li key={treatment.href}>
                <Link href={treatment.href}>
                  {treatment.name}<ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
