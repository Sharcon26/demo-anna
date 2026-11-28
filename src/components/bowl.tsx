export function Bowl() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="terra-glow absolute inset-0" />
      <svg
        viewBox="0 0 800 900"
        className="absolute -right-16 top-10 h-[86%] w-[min(500px,40vw)] [mask-image:linear-gradient(90deg,transparent,black_36%)]"
      >
        <defs>
          <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f7f7f5" />
            <stop offset="0.28" stopColor="#9a9a98" />
            <stop offset="0.55" stopColor="#2a2a2a" />
            <stop offset="0.78" stopColor="#d5d5d3" />
            <stop offset="1" stopColor="#5c5c5c" />
          </linearGradient>
          <radialGradient id="bowlFill" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#f3f3f1" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#8a8a88" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#111" stopOpacity="0.1" />
          </radialGradient>
        </defs>
        <path
          d="M250 690c40 70 180 110 280 40 70-48 90-130 40-190"
          fill="none"
          stroke="url(#metal)"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M470 250c90-40 150 20 140 110-12 110-120 150-210 120"
          fill="none"
          stroke="url(#metal)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <ellipse cx="430" cy="640" rx="150" ry="46" fill="url(#bowlFill)" stroke="url(#metal)" strokeWidth="8" />
        <ellipse cx="430" cy="628" rx="92" ry="22" fill="#0d0d0d" opacity="0.72" />
        <path
          d="M560 180c30 10 48 40 28 78"
          fill="none"
          stroke="url(#metal)"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
