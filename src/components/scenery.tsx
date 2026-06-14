import type { SVGProps } from "react";

/** Layered Rocky Mountain range with pines and a walker + dog silhouette. */
export function MountainScene({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe3ef" />
          <stop offset="1" stopColor="#e7f2f0" />
        </linearGradient>
        <linearGradient id="ridgeFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb0b8" />
          <stop offset="1" stopColor="#a9c3c4" />
        </linearGradient>
        <linearGradient id="ridgeMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f7a6b" />
          <stop offset="1" stopColor="#3f6a5b" />
        </linearGradient>
        <linearGradient id="ridgeNear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c5740" />
          <stop offset="1" stopColor="#1d4530" />
        </linearGradient>
      </defs>

      <rect width="1440" height="420" fill="url(#sky)" />
      <circle cx="1180" cy="92" r="46" fill="#fff" opacity="0.85" />

      {/* far range */}
      <path
        d="M0 250 L150 150 L260 215 L380 120 L520 220 L650 140 L800 235 L940 150 L1080 225 L1230 140 L1340 215 L1440 165 L1440 420 L0 420 Z"
        fill="url(#ridgeFar)"
      />
      {/* snow caps */}
      <path d="M380 120 L345 158 L415 158 Z" fill="#fff" opacity="0.8" />
      <path d="M1230 140 L1198 175 L1262 175 Z" fill="#fff" opacity="0.8" />

      {/* mid range */}
      <path
        d="M0 310 L120 230 L240 300 L360 215 L500 305 L640 225 L780 305 L920 230 L1080 305 L1220 225 L1360 300 L1440 250 L1440 420 L0 420 Z"
        fill="url(#ridgeMid)"
      />

      {/* near range */}
      <path
        d="M0 360 L180 300 L340 355 L520 295 L700 360 L880 300 L1060 360 L1240 300 L1440 360 L1440 420 L0 420 Z"
        fill="url(#ridgeNear)"
      />

      {/* pines */}
      <g fill="#16341f">
        <Pine x={120} y={372} s={1.2} />
        <Pine x={250} y={380} s={0.9} />
        <Pine x={1180} y={372} s={1.15} />
        <Pine x={1300} y={382} s={0.85} />
      </g>

      {/* walker + dog silhouette */}
      <g fill="#143524" transform="translate(640 366)">
        <circle cx="0" cy="-34" r="5" />
        <path d="M-2 -29 h4 v18 l5 12 h-4 l-5 -10 -5 10 h-4 l5 -12 z" />
        <path d="M-2 -27 l9 6 -2 3 -9 -6 z" />
        {/* dog */}
        <g transform="translate(34 -2)">
          <ellipse cx="6" cy="2" rx="9" ry="4" />
          <path d="M14 -1 q4 -1 5 2 l-3 1 z" />
          <rect x="-3" y="3" width="2" height="6" />
          <rect x="3" y="3" width="2" height="6" />
          <rect x="9" y="3" width="2" height="6" />
          <path d="M-3 1 q-3 -3 -1 -6 l2 1 z" />
        </g>
      </g>
    </svg>
  );
}

function Pine({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 0 h3 v-6 l5 0 -7 -9 4 0 -6 -9 -6 9 4 0 -7 9 5 0 v6 h3 v0 h-3 v6 h-3 v-6 z"
    />
  );
}

/** Simple repeating ridge used as a section divider. */
export function RidgeDivider({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      style={flip ? { transform: "scaleY(-1)" } : undefined}
    >
      <path
        d="M0 90 L180 38 L340 78 L520 30 L700 78 L880 32 L1060 78 L1240 32 L1440 78 L1440 90 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PawIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
      <ellipse cx="7" cy="8.5" rx="2.1" ry="2.8" fill="currentColor" />
      <ellipse cx="12" cy="6.6" rx="2.1" ry="2.9" fill="currentColor" />
      <ellipse cx="17" cy="8.5" rx="2.1" ry="2.8" fill="currentColor" />
      <path
        d="M12 11c3 0 5.4 2 5.4 4.4 0 2-1.7 3.1-3.6 3.1-.8 0-1.3.3-1.8.3s-1-.3-1.8-.3c-1.9 0-3.6-1.1-3.6-3.1C6.6 13 9 11 12 11Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LeafIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
      <path
        d="M5 19c0-7 5-13 14-14 1 9-4 15-11 15-1 0-2-.3-3-1Zm3-1c3-4 6-6 9-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
