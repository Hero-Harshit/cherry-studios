'use client';

import React from 'react';

type SilverPillProps = {
  label: string;
  startDelay: number;
  onClick?: () => void;
};

export function SilverPill({ label, startDelay, onClick }: SilverPillProps) {
  const letters = label.split('');
  const borderDelay = startDelay + letters.length * 36 + 140;
  const glowDelay = borderDelay + 420;
  const glassDelay = borderDelay + 550;

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative inline-flex items-center rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CBD5E1]/60 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.14em]"
      style={{
        color: '#E5EAF0',
        textShadow: '0 1px 8px rgba(226, 232, 240, 0.22)',
      }}
    >
      {/* Subtle static silver glow behind the pill */}
      <span
        aria-hidden="true"
        className="studio-badge-glow pointer-events-none absolute -inset-x-3 -inset-y-2 rounded-full blur-md"
        style={
          {
            background:
              'radial-gradient(ellipse at center, rgba(226, 232, 240, 0.22) 0%, rgba(203, 213, 225, 0.08) 55%, transparent 78%)',
            '--glow-delay': `${glowDelay}ms`,
          } as React.CSSProperties
        }
      />

      {/* Frosted light-silver glass fill */}
      <span
        aria-hidden="true"
        className="studio-badge-glass pointer-events-none absolute inset-0 rounded-full backdrop-blur-md"
        style={
          {
            background:
              'linear-gradient(135deg, rgba(226, 232, 240, 0.12), rgba(148, 163, 184, 0.05))',
            boxShadow:
              'inset 0 1px 0 rgba(241, 245, 249, 0.28), 0 4px 16px rgba(15, 23, 42, 0.22)',
            '--glass-delay': `${glassDelay}ms`,
          } as React.CSSProperties
        }
      />

      {/* Revolving silver border that draws smoothly around the label */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <rect
          x="0.5"
          y="0.5"
          width="calc(100% - 1px)"
          height="calc(100% - 1px)"
          rx="18"
          ry="18"
          fill="none"
          stroke="rgba(226, 232, 240, 0.56)"
          strokeWidth="1.15"
          pathLength={100}
          className="studio-badge-border"
          style={{ '--border-delay': `${borderDelay}ms` } as React.CSSProperties}
        />
      </svg>

      {/* Letter-by-letter reveal */}
      <span className="relative z-10 inline-flex" aria-label={label}>
        {letters.map((char, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className="studio-badge-letter inline-block"
            style={{ '--letter-delay': `${startDelay + idx * 36}ms` } as React.CSSProperties}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </button>
  );
}
