import React from 'react';

export function OuterAtmosphere() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Merged translucent plum/rose/gold atmospheric blooms outside the cards */}
        <div
          className="absolute -left-32 -top-24 h-[520px] w-[520px] rounded-full blur-[110px]"
          style={{ background: 'rgba(217, 111, 152, 0.14)' }}
        />
        <div
          className="absolute -right-28 top-1/4 h-[560px] w-[560px] rounded-full blur-[120px]"
          style={{ background: 'rgba(184, 95, 128, 0.11)' }}
        />
        <div
          className="absolute -left-24 bottom-1/4 h-[480px] w-[480px] rounded-full blur-[110px]"
          style={{ background: 'rgba(169, 185, 154, 0.08)' }}
        />
        <div
          className="absolute -right-24 -bottom-24 h-[580px] w-[580px] rounded-full blur-[120px]"
          style={{ background: 'rgba(240, 162, 189, 0.16)' }}
        />
      </div>

      {/* Subtle static cinema film-grain overlay (eliminates dark gradient banding with zero per-frame JS) */}
      <div aria-hidden="true" className="film-grain-overlay" />
    </>
  );
}
