'use client';

import React from 'react';
import { Play } from 'lucide-react';

const TIMELINE_CLIPS = [
  { id: 't1', src: '/images/video/strips/strip-09.webp', tint: 'from-[#f4a8c6]/45 via-[#7d3556]/60 to-[#24101c]' },
  { id: 't2', src: '/images/video/strips/strip-12.webp', tint: 'from-[#ffd2e2]/40 via-[#883a5e]/60 to-[#26111e]' },
  { id: 't3', src: '/images/video/strips/strip-13.webp', tint: 'from-[#f08cb4]/45 via-[#6f2c4c]/60 to-[#220e1a]' },
  { id: 't4', src: '/images/video/strips/strip-15.webp', tint: 'from-[#fbe5a2]/35 via-[#8e4163]/60 to-[#27111f]' },
  { id: 't5', src: '/images/video/strips/strip-19.webp', tint: 'from-[#f7b7ce]/45 via-[#7a3354]/60 to-[#24101c]' },
];

const WAVEFORM_BARS = [
  16, 28, 46, 30, 68, 52, 86, 62, 95, 48, 76, 88, 42, 66, 92, 54, 74, 38, 60, 44, 32, 22, 16,
];

export function VideoTimeline({ onPlay }: { onPlay: () => void }) {
  return (
    <div className="mx-auto flex w-full items-center gap-2 rounded-2xl border border-[#F5D59B]/28 bg-[#120B0F]/85 px-2.5 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-md sm:gap-3 sm:px-3.5 sm:py-2.5">
      {/* Play button */}
      <button
        type="button"
        onClick={onPlay}
        aria-label="Open showreel preview"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:scale-105 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-[#FCE08B] sm:h-9 sm:w-9"
      >
        <Play className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
      </button>

      {/* 5 pink-tinted film thumbnails with yellow playhead */}
      <div className="relative flex flex-1 items-center gap-1 overflow-hidden rounded-lg sm:gap-1.5">
        {TIMELINE_CLIPS.map((clip) => (
          <div
            key={clip.id}
            className={`relative h-8 flex-1 overflow-hidden rounded-md border border-white/15 bg-gradient-to-br sm:h-10 ${clip.tint}`}
          >
            <img
              src={clip.src}
              alt=""
              decoding="async"
              className="h-full w-full object-cover opacity-80 mix-blend-screen"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-black/55 to-transparent"
            />
          </div>
        ))}

        {/* Sweeping yellow playhead line + top triangle marker */}
        <div
          aria-hidden="true"
          className="animate-playhead-sweep absolute bottom-0 top-0 z-10 w-0.5 bg-[#FCE08B] shadow-[0_0_10px_#FCE08B]"
        >
          <span
            className="absolute -left-[4px] -top-[1px] h-0 w-0 border-x-[5px] border-t-[6px] border-x-transparent border-t-[#FCE08B]"
          />
        </div>
      </div>

      {/* Compact mobile golden waveform */}
      <div
        aria-hidden="true"
        className="flex h-8 w-10 shrink-0 items-center justify-center gap-[2px] sm:hidden"
      >
        {WAVEFORM_BARS.slice(0, 8).map((h, i) => (
          <span
            key={i}
            className="w-[2px] rounded-full bg-[#FCE08B] shadow-[0_0_5px_rgba(252,224,139,0.7)]"
            style={{ height: `${Math.max(20, h)}%`, opacity: 0.72 + (h / 100) * 0.28 }}
          />
        ))}
      </div>

      {/* Full glowing golden audio waveform (tablet & desktop) */}
      <div
        aria-hidden="true"
        className="hidden h-10 w-36 shrink-0 items-center justify-center gap-[2.5px] sm:flex md:w-44"
      >
        {WAVEFORM_BARS.map((h, i) => (
          <span
            key={i}
            className="w-[2.5px] rounded-full bg-[#FCE08B] shadow-[0_0_6px_rgba(252,224,139,0.75)]"
            style={{ height: `${Math.max(16, h)}%`, opacity: 0.72 + (h / 100) * 0.28 }}
          />
        ))}
      </div>
    </div>
  );
}
