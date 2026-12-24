'use client';

/*
 * Deep concave 3D cylindrical cinema wall:
 * 3 rows of film frames glide left-to-right along an inward-curved arc,
 * physically transforming (X, Z depth, scale, and Y-yaw) in 3D perspective.
 */

import React, { useEffect, useRef } from 'react';
import { VideoFrameItem } from '@/data/video-marquee';
import { subscribeStageActive } from '@/lib/stage-active';

export type EdgeBlurMarqueeHeroProps = {
  rowImages: VideoFrameItem[][];
};

const CARDS_PER_ROW = 9;
const ROW_SPEEDS = [0.036, 0.044, 0.032]; // calm cinematic glide left -> right
const ROW_OFFSETS = [0, 0.06, 0.03];

export default function EdgeBlurMarqueeHero({ rowImages }: EdgeBlurMarqueeHeroProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[][]>([[], [], []]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isActive = false;
    let hostW = host.clientWidth || 1200;
    let hostH = host.clientHeight || 640;

    // Cache host dimensions via ResizeObserver so rAF loop causes zero layout reads/thrash
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        hostW = rect.width;
        hostH = rect.height;
      }
    });
    ro.observe(host);

    const layoutFrames = (elapsedSec: number) => {
      const w = hostW;
      const h = hostH;
      const isNarrow = w < 640;
      // Spread across ~1.22x container width on desktop, tuned tighter for mobile portrait walls
      const halfSpanX = isNarrow ? w * 0.72 : w * 0.54;
      const maxPhi = isNarrow ? 1.16 : 1.24; // deep obvious concave curve
      const depthAmp = isNarrow ? Math.min(220, w * 0.48) : Math.min(460, w * 0.42);
      const zBias = isNarrow ? 70 : 160;
      const rowSpacing = isNarrow ? h * 0.28 : h * 0.305;

      for (let r = 0; r < 3; r++) {
        const speed = reducedMotion ? 0 : ROW_SPEEDS[r];
        const rowShift = ROW_OFFSETS[r];
        const yBase = (r - 1) * rowSpacing;

        for (let i = 0; i < CARDS_PER_ROW; i++) {
          const el = cardRefs.current[r]?.[i];
          if (!el) continue;

          // p in [0, 1), wrapping seamlessly left -> right
          const p = (i / CARDS_PER_ROW + rowShift + elapsedSec * speed) % 1;
          // u in [-1, 1] (left edge -> center -> right edge)
          const u = p * 2 - 1;
          const phi = u * maxPhi;

          // Concave cylindrical arc: edges close (+Z), center deeply recessed (-Z)
          const x = Math.sin(phi) * halfSpanX;
          const z = zBias - Math.cos(phi) * depthAmp;

          // Positive rotateY on left (u < 0), negative rotateY on right (u > 0) faces inward
          const yawDeg = (-phi * 180) / Math.PI;

          // Subtle keystone tilt on top/bottom rows enhances the deep dome illusion
          const pitchDeg = (r - 1) * -4.5 * Math.cos(phi);

          // Fade cards cleanly at the very far wrap boundary (|u| > 0.94)
          const edgeFade = Math.abs(u) > 0.92 ? Math.max(0, (1 - Math.abs(u)) / 0.08) : 1;

          el.style.opacity = edgeFade.toFixed(3);
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${yBase.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${yawDeg.toFixed(2)}deg) rotateX(${pitchDeg.toFixed(2)}deg)`;
        }
      }
    };

    layoutFrames(0);
    if (reducedMotion) {
      return;
    }

    let raf = 0;
    let elapsedSec = 0;
    let lastTick = performance.now();

    const tick = (now: number) => {
      if (!isActive) {
        raf = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0, (now - lastTick) * 0.001));
      lastTick = now;
      elapsedSec += dt;
      layoutFrames(elapsedSec);
      raf = requestAnimationFrame(tick);
    };

    const unsub = subscribeStageActive('section-video', (active) => {
      isActive = active;
      if (active) {
        if (!raf) {
          lastTick = performance.now();
          raf = requestAnimationFrame(tick);
        }
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });

    return () => {
      ro.disconnect();
      unsub();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none relative h-full w-full overflow-hidden bg-[#0D080B] select-none"
      style={{
        perspective: '420px',
        perspectiveOrigin: '50% 48%',
      }}
    >
      {/* 3D concave stage */}
      <div
        className="relative flex h-full w-full items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {[0, 1, 2].map((rowIdx) => {
          const sourceRow = rowImages[rowIdx % rowImages.length];
          return Array.from({ length: CARDS_PER_ROW }).map((_, cardIdx) => {
            const item = sourceRow[cardIdx % sourceRow.length];
            return (
              <div
                key={`${rowIdx}-${cardIdx}`}
                ref={(node) => {
                  if (!cardRefs.current[rowIdx]) cardRefs.current[rowIdx] = [];
                  cardRefs.current[rowIdx][cardIdx] = node;
                }}
                className={`absolute h-24 w-36 overflow-hidden rounded-xl border border-[#F5D28A]/35 bg-gradient-to-br ${item.tone} will-change-transform sm:h-36 sm:w-56 lg:h-40 lg:w-64`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src={item.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover opacity-95"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,8,12,0.08) 0%, transparent 45%, rgba(12,6,10,0.45) 100%)',
                  }}
                />
              </div>
            );
          });
        })}
      </div>

      {/* Deep radial center backdrop so middle typography pops clearly */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 42% 58% at 50% 48%, rgba(11, 6, 9, 0.90) 0%, rgba(13, 7, 10, 0.52) 55%, rgba(10, 6, 8, 0.14) 85%, rgba(8, 5, 7, 0.78) 100%)',
        }}
      />

      {/* Left/right outer soft edge shadow + golden warm side rim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(10, 6, 8, 0.72) 0%, transparent 14%, transparent 86%, rgba(10, 6, 8, 0.72) 100%)',
        }}
      />
    </div>
  );
}
