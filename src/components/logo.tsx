import { href, type Locale } from "@/lib/locale";
import Link from "next/link";

export function Mark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M18 46V22l10 14 10-14v24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M28 36c6-1 10-6 10-12 0-7-5-11-11-9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M38 16c8 2 12 10 8 18-5 9-16 8-16 16 0 6 6 10 13 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M50 14c2 1 3 3 2 5-1 2-3 2-4 1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="49.2" cy="15.2" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link href={href(locale)} className="group flex items-center gap-3 text-snake">
      <span className="logo-plate">
        <Mark className="h-8 w-8" />
      </span>
      <span className="leading-none">
        <span className="block text-[13px] font-semibold tracking-[0.22em]">MED YOU SPA</span>
        <span className="logo-tag mt-1 block text-[9px] uppercase tracking-[0.28em]">
          Aesthetic & Wellness
        </span>
      </span>
    </Link>
  );
}
