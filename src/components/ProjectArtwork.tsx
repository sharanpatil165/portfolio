"use client";

export function ProjectArtwork({ id }: { id: string }) {
  if (id === "pda-campus-website") {
    return (
      <svg
        className="relative z-[1] w-full h-full pointer-events-none"
        viewBox="0 0 600 630"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g transform="translate(80, 175)">
          <rect
            width="440"
            height="280"
            rx="10"
            fill="rgba(7, 15, 24, 0.82)"
            stroke="rgba(94, 234, 212, 0.28)"
          />
          {/* Search bar */}
          <rect
            x="24"
            y="22"
            width="392"
            height="34"
            rx="6"
            fill="rgba(255,255,255,0.06)"
            stroke="rgba(94,234,212,0.22)"
          />
          <text
            x="40"
            y="43"
            fill="#99f6e4"
            fontFamily="var(--font-jetbrains-mono), monospace"
            fontSize="12"
          >
            search: PDACEK Block · CSE Dept
          </text>
          {/* Campus SVG map paths */}
          <g stroke="rgba(94,234,212,0.45)" strokeWidth="1.5" fill="none">
            <rect x="44" y="84" width="110" height="72" rx="4" fill="rgba(94,234,212,0.08)" />
            <rect x="195" y="78" width="105" height="62" rx="4" fill="rgba(94,234,212,0.12)" />
            <rect x="330" y="96" width="76" height="90" rx="4" fill="rgba(94,234,212,0.06)" />
            <rect x="120" y="185" width="160" height="64" rx="4" fill="rgba(94,234,212,0.08)" />
            <path
              d="M154 120 L195 109 M300 109 L330 140 M248 140 L200 185"
              strokeDasharray="4 4"
            />
          </g>
          <circle cx="248" cy="109" r="6" fill="#5eead4" />
          <circle cx="248" cy="109" r="14" fill="none" stroke="#5eead4" opacity="0.45" />
        </g>
      </svg>
    );
  }

  if (id === "reverse-tor") {
    return (
      <svg
        className="relative z-[1] w-full h-full pointer-events-none"
        viewBox="0 0 600 630"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="rgba(232, 121, 249, 0.38)" strokeWidth="1.5" fill="none">
          <path d="M130 330 Q 220 200 300 315 T 470 295" />
          <path d="M130 330 Q 240 420 350 370 T 470 295" strokeDasharray="5 6" />
          <circle cx="300" cy="315" r="145" stroke="rgba(255,255,255,0.12)" />
        </g>
        <g fill="#f5d0fe" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="12">
          <circle cx="130" cy="330" r="10" fill="#a855f7" stroke="#f5d0fe" strokeWidth="2" />
          <circle cx="300" cy="315" r="12" fill="#e879f9" stroke="#ffffff" strokeWidth="2" />
          <circle cx="470" cy="295" r="10" fill="#a855f7" stroke="#f5d0fe" strokeWidth="2" />
          <text x="108" y="362">HOP_01</text>
          <text x="274" y="286">AES-128</text>
          <text x="444" y="328">EXIT</text>
        </g>
      </svg>
    );
  }

  if (id === "c-practice") {
    return (
      <svg
        className="relative z-[1] w-full h-full pointer-events-none"
        viewBox="0 0 600 630"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle
          cx="300"
          cy="315"
          r="185"
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.5"
        />
        <circle
          cx="300"
          cy="315"
          r="128"
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        <circle
          cx="300"
          cy="315"
          r="68"
          fill="rgba(147,197,253,0.14)"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="1.5"
        />
        <text
          x="300"
          y="321"
          fill="rgba(255,255,255,0.92)"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="15"
          textAnchor="middle"
        >
          O(log n)
        </text>
        <g stroke="rgba(255,255,255,0.22)" strokeWidth="1">
          <line x1="115" y1="315" x2="485" y2="315" />
          <line x1="300" y1="130" x2="300" y2="500" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className="relative z-[1] w-full h-full pointer-events-none"
      viewBox="0 0 600 630"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g transform="translate(80, 195)">
        <rect
          width="440"
          height="240"
          rx="10"
          fill="rgba(11, 11, 12, 0.92)"
          stroke="rgba(11,11,12,0.18)"
        />
        <circle cx="24" cy="22" r="5" fill="#ef4444" opacity="0.85" />
        <circle cx="42" cy="22" r="5" fill="#f59e0b" opacity="0.85" />
        <circle cx="60" cy="22" r="5" fill="#10b981" opacity="0.85" />
        <text
          x="26"
          y="74"
          fill="#93c5fd"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="16"
        >
          sharan@mini-shell ~ %
        </text>
        <text
          x="26"
          y="108"
          fill="#e5e7eb"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="15"
        >
          &gt; parse(stdin) -&gt; exec()
        </text>
        <text
          x="26"
          y="140"
          fill="#9ca3af"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="14"
        >
          loop: active | stdio.h
        </text>
        <rect x="26" y="168" width="10" height="20" fill="#60a5fa" opacity="0.9" />
      </g>
    </svg>
  );
}
