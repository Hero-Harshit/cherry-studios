'use client';

import React from 'react';

const STUDIO_TEXT = 'Cherry Studios';

export function StudioBadge() {
  return (
    <div
      className="relative inline-flex items-center rounded-full px-4 py-1.5 text-[13px] font-semibold tracking-[0.14em]"
      style={{
        color: '#FBE5A2',
        textShadow: '0 1px 10px rgba(245, 204, 118, 0.28)',
      }}
    >
      {/* Subtle static golden glow behind the pill (fades in from 0 and stays) */}
      <span
        aria-hidden="true"
        className="studio-badge-glow pointer-events-none absolute -inset-x-5 -inset-y-3 rounded-full blur-md"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(245, 208, 128, 0.34) 0%, rgba(224, 178, 92, 0.14) 55%, transparent 78%)',
        }}
      />

      {/* Frosted warm-gold glass fill fades in as the border completes */}
      <span
        aria-hidden="true"
        className="studio-badge-glass pointer-events-none absolute inset-0 rounded-full backdrop-blur-md"
        style={{
          background:
            'linear-gradient(135deg, rgba(250, 224, 158, 0.14), rgba(212, 165, 86, 0.06))',
          boxShadow:
            'inset 0 1px 0 rgba(255, 240, 198, 0.34), 0 6px 24px rgba(229, 185, 102, 0.16)',
        }}
      />

      {/* Revolving golden pill border that draws smoothly around the words and joins at the end */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <rect
          x="0.5"
          y="0.5"
          width="calc(100% - 1px)"
          height="calc(100% - 1px)"
          rx="16"
          ry="16"
          fill="none"
          stroke="rgba(248, 218, 146, 0.68)"
          strokeWidth="1.2"
          pathLength={100}
          className="studio-badge-border"
        />
      </svg>

      {/* Letter-by-letter reveal */}
      <span className="relative z-10 inline-flex" aria-label={STUDIO_TEXT}>
        {STUDIO_TEXT.split('').map((char, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className="studio-badge-letter inline-block"
            style={{ '--letter-delay': `${idx * 42}ms` } as React.CSSProperties}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </div>
  );
}
