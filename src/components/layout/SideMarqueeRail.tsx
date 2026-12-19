'use client';

import React, { useEffect, useRef } from 'react';

type SideMarqueeRailProps = {
  side: 'left' | 'right';
  text: string;
};

const PX_PER_SECOND = 140;

function RailChunk({
  text,
  side,
  chunkRef,
}: {
  text: string;
  side: 'left' | 'right';
  chunkRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const items = Array.from({ length: 10 });
  return (
    <div ref={chunkRef} className="flex shrink-0 flex-col items-center gap-8 pb-8">
      {items.map((_, idx) => (
        <div
          key={idx}
          className="flex items-center gap-5 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.28em] text-[#D5C8CE]/80"
          style={{
            writingMode: 'vertical-rl',
            transform: side === 'left' ? 'rotate(180deg)' : undefined,
          }}
        >
          <span>{text}</span>
          <span className="text-[#F2B7CA]">✦</span>
        </div>
      ))}
    </div>
  );
}

export function SideMarqueeRail({ side, text }: SideMarqueeRailProps) {
  const trackClass = side === 'left' ? 'side-rail-track-up' : 'side-rail-track-down';
  const trackRef = useRef<HTMLDivElement>(null);
  const chunkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncSpeed = () => {
      const track = trackRef.current;
      const chunk = chunkRef.current;
      if (!track || !chunk) return;
      const h = chunk.offsetHeight;
      if (h > 0) {
        track.style.animationDuration = `${(h / PX_PER_SECOND).toFixed(2)}s`;
      }
    };

    syncSpeed();
    document.fonts?.ready.then(syncSpeed);
  }, [text]);

  return (
    <aside
      aria-hidden="true"
      className={`animate-rail-in pointer-events-none fixed top-0 bottom-0 z-[55] hidden w-7 overflow-hidden lg:flex items-start justify-center ${
        side === 'left' ? 'left-1.5' : 'right-1.5'
      }`}
    >
      <div ref={trackRef} className={`flex flex-col items-center ${trackClass}`}>
        <RailChunk text={text} side={side} chunkRef={chunkRef} />
        <RailChunk text={text} side={side} />
      </div>
    </aside>
  );
}
