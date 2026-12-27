import React, { useId } from 'react';

interface CrossedAxesMarkProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
}

const AXE_SIZES = {
  xs: 'w-4 h-4',
  sm: 'w-6 h-6',
  md: 'w-9 h-9',
  lg: 'w-14 h-14',
  hero: 'w-[420px] h-[420px] sm:w-[540px] sm:h-[540px]',
};

/**
 * Twin crossed battle axes derived from Logo.tsx.
 * Emerald left blade (#34d399), cyan right blade (#38bdf8), forged slate hafts.
 */
export function CrossedAxesMark({ size = 'sm', className = '' }: CrossedAxesMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const haftId = `axeHaft-${uid}`;
  const leftId = `axeLeft-${uid}`;
  const rightId = `axeRight-${uid}`;

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`${AXE_SIZES[size]} shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id={haftId} x1="10" y1="8" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="50%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={leftId} x1="3" y1="8" x2="15" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="55%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id={rightId} x1="45" y1="8" x2="33" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>

      {/* Subtle separation outline where hafts cross */}
      <path d="M10.5 11 L35.5 41" stroke="#020617" strokeOpacity="0.85" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M37.5 11 L12.5 41" stroke="#020617" strokeOpacity="0.85" strokeWidth="4.2" strokeLinecap="round" />

      {/* Left-to-right Axe (Emerald edge) */}
      <path d="M10.5 11 L35.5 41" stroke={`url(#${haftId})`} strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M11.6 9.8 L6.2 9.8 L2.4 8.6 C1.6 13.0 3.2 17.8 6.6 21.6 L10.2 17.2 L12.6 15.0 Z"
        fill={`url(#${leftId})`}
        stroke="#34d399"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M12.0 10.4 L14.2 9.0 L13.4 12.6" stroke="#94a3b8" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right-to-left Axe (Cyan edge) */}
      <path d="M37.5 11 L12.5 41" stroke={`url(#${haftId})`} strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M36.4 9.8 L41.8 9.8 L45.6 8.6 C46.4 13.0 44.8 17.8 41.4 21.6 L37.8 17.2 L35.4 15.0 Z"
        fill={`url(#${rightId})`}
        stroke="#38bdf8"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M36.0 10.4 L33.8 9.0 L34.6 12.6" stroke="#94a3b8" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />

      {/* Rivet ring at crossing */}
      <circle cx="24" cy="26" r="2.2" fill="#060a12" stroke="#34d399" strokeWidth="1.1" />
      <circle cx="24" cy="26" r="0.8" fill="#38bdf8" />
    </svg>
  );
}

interface SingleAxeBulletProps {
  tone?: 'emerald' | 'cyan';
  className?: string;
}

/** Compact 16×16 single battle axe icon for Axonwall feature lists. */
export function SingleAxeBullet({ tone = 'emerald', className = '' }: SingleAxeBulletProps) {
  const edge = tone === 'cyan' ? '#38bdf8' : '#34d399';
  const fill = tone === 'cyan' ? '#0c4a6e' : '#064e3b';

  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`w-4 h-4 shrink-0 ${className}`}
    >
      <path d="M3.5 13.5 L11.5 3.5" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M9.6 2.8 L12.8 1.6 C14.0 4.0 13.6 6.8 11.4 8.6 L9.0 6.4 Z"
        fill={fill}
        stroke={edge}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle cx="10.2" cy="5.0" r="0.7" fill={edge} />
    </svg>
  );
}

/** Full-width horizontal hairline split around a centered crossed-axes emblem. */
export function AxeSectionDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/45 to-cyan-400/50" />
      <div className="mx-3 flex items-center justify-center w-10 h-10 rounded-full border border-emerald-500/35 bg-[#060a12]/90 shadow-[0_0_20px_rgba(16,185,129,0.22)]">
        <CrossedAxesMark size="sm" />
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-cyan-400/45 to-emerald-500/50" />
    </div>
  );
}

/** Subtle top-right crossed-axes watermark for cards; intensifies on parent .group hover. */
export function AxeCornerAccent({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute -top-2 -right-2 opacity-[0.08] group-hover:opacity-[0.26] transition-opacity duration-200 ${className}`}
    >
      <CrossedAxesMark size="lg" />
    </div>
  );
}
