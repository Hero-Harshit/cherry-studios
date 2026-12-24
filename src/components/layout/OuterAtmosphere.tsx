import React from 'react';

export function OuterAtmosphere() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Pure radial-gradient atmospheric blooms (zero GPU blur-filter passes) */}
        <div
          className="absolute -left-56 -top-48 h-[920px] w-[920px]"
          style={{
            background: 'radial-gradient(circle, rgba(217, 111, 152, 0.14) 0%, rgba(217, 111, 152, 0.05) 38%, transparent 70%)',
          }}
        />
        <div
          className="absolute -right-56 top-[12%] h-[980px] w-[980px]"
          style={{
            background: 'radial-gradient(circle, rgba(184, 95, 128, 0.11) 0%, rgba(184, 95, 128, 0.04) 40%, transparent 70%)',
          }}
        />
        <div
          className="absolute -left-48 bottom-[10%] h-[880px] w-[880px]"
          style={{
            background: 'radial-gradient(circle, rgba(169, 185, 154, 0.08) 0%, rgba(169, 185, 154, 0.025) 42%, transparent 70%)',
          }}
        />
        <div
          className="absolute -right-52 -bottom-52 h-[1020px] w-[1020px]"
          style={{
            background: 'radial-gradient(circle, rgba(240, 162, 189, 0.15) 0%, rgba(240, 162, 189, 0.05) 40%, transparent 70%)',
          }}
        />
      </div>

      {/* Subtle static cinema film-grain overlay (eliminates dark gradient banding with zero per-frame JS) */}
      <div aria-hidden="true" className="film-grain-overlay" />
    </>
  );
}
