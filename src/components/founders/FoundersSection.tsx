'use client';

import React, { useState } from 'react';
import { SectionStage } from '@/components/layout/SectionStage';
import { GlassSectionCard } from '@/components/layout/GlassSectionCard';
import { FOUNDERS } from '@/data/founders';
import { Mail } from 'lucide-react';

export function FoundersSection() {
  const [selectedIndex, setSelectedIndex] = useState(1);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const activeFounder = FOUNDERS[selectedIndex];

  const handleMailClick = () => {
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 1800);
  };

  return (
    <SectionStage id="section-founders" stringId="stage-founders" variant="founders">
      <GlassSectionCard tone="founders" spotlightId="founders-card-spotlight">
        {/* Top-left & top-right cherry blossom branches from available hero asset */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(55% 65% at 50% 55%, rgba(16, 7, 13, 0.88) 0%, rgba(14, 6, 11, 0.65) 55%, rgba(12, 5, 10, 0.35) 100%), url("/images/hero-sakura-background.png")',
            backgroundSize: 'cover',
            backgroundPosition: 'top center',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32"
          style={{
            background: 'linear-gradient(to top, rgba(10, 5, 9, 0.92), transparent)',
          }}
        />

        <div className="relative z-10 flex h-full flex-col items-center justify-between px-4 py-6 sm:px-12 sm:py-10 lg:px-14 lg:py-11">
          {/* Top-center glowing 4-point star flare + THE FOUNDERS */}
          <div className="reveal-item flex flex-col items-center text-center" style={{ '--reveal-delay': '80ms' } as React.CSSProperties}>
            <div className="relative mb-2.5 flex items-center justify-center">
              <div
                className="h-px w-48 sm:w-64"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(247, 183, 206, 0.85) 50%, transparent 100%)',
                }}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 32 32"
                className="absolute h-6 w-6 drop-shadow-[0_0_10px_rgba(247,183,206,0.95)]"
              >
                <path
                  d="M16 1 L18.8 13.2 L31 16 L18.8 18.8 L16 31 L13.2 18.8 L1 16 L13.2 13.2 Z"
                  fill="#FFD5E4"
                />
              </svg>
            </div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.38em] text-[#FFF4F8] sm:text-sm">
              THE FOUNDERS
            </h2>
          </div>

          {/* Center Row: 3 Pixel-Art Portrait Cards + Luminous Pink Profile Card */}
          <div className="my-6 flex w-full max-w-5xl flex-col items-center justify-center gap-6 lg:flex-row lg:gap-8">
            {/* 3 Tucked Portrait Cards (fitted cleanly even on 360px phones) */}
            <div
              className="reveal-item flex items-center justify-center -space-x-1.5 sm:-space-x-1"
              style={{ '--reveal-delay': '200ms' } as React.CSSProperties}
            >
              {FOUNDERS.map((founder, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={founder.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    aria-label={`Show ${founder.name}`}
                    aria-pressed={isActive}
                    className={`group relative overflow-hidden rounded-[20px] border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#F7B7CE] sm:rounded-[22px] ${
                      isActive
                        ? 'z-20 h-40 w-[108px] scale-105 border-[#FFD2E3] shadow-[0_0_28px_rgba(244,152,188,0.62),inset_0_1px_0_rgba(255,255,255,0.85)] sm:h-56 sm:w-44'
                        : 'z-10 h-32 w-[84px] border-white/15 opacity-75 hover:border-[#F7B7CE]/50 hover:opacity-95 sm:h-48 sm:w-36'
                    }`}
                  >
                    <img
                      src={founder.avatar}
                      alt={founder.name}
                      decoding="async"
                      className="h-full w-full select-none object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: isActive
                          ? 'linear-gradient(180deg, rgba(255,215,230,0.08) 0%, transparent 45%, rgba(20,8,14,0.35) 100%)'
                          : 'linear-gradient(180deg, rgba(16,8,12,0.28) 0%, rgba(12,6,10,0.52) 100%)',
                      }}
                    />
                  </button>
                );
              })}
            </div>

            {/* Luminous Frosted Pink Profile Card */}
            <div
              role="region"
              aria-label={`${activeFounder.name} profile`}
              className="reveal-item relative w-full max-w-md rounded-[24px] border border-[#FFE0EC]/75 p-5 text-[#230E18] backdrop-blur-xl transition-all duration-300 sm:rounded-[28px] sm:p-7"
              style={{
                '--reveal-delay': '300ms',
                background:
                  'linear-gradient(135deg, rgba(255, 232, 241, 0.94) 0%, rgba(246, 186, 210, 0.88) 54%, rgba(235, 148, 184, 0.86) 100%)',
                boxShadow:
                  'inset 0 1.5px 0 rgba(255, 255, 255, 0.85), 0 0 38px rgba(244, 152, 188, 0.42), 0 18px 40px rgba(0, 0, 0, 0.45)',
              } as React.CSSProperties}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-extrabold tracking-tight text-[#1E0B14] sm:text-2xl">
                    {activeFounder.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold tracking-wide text-[#5C2D42] sm:text-sm">
                    {activeFounder.role}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleMailClick}
                  aria-label={`Contact ${activeFounder.name}`}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/65 bg-white/35 text-[#2B101D] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition hover:scale-105 hover:bg-white/55 focus:outline-none focus:ring-2 focus:ring-[#D96F98]"
                >
                  <Mail className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#381C2A] sm:text-[15px]">
                {copiedNotice ? 'Studio contact ready — hello@cherrystudios.com' : activeFounder.bio}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeFounder.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/55 bg-white/45 px-3.5 py-1 text-[11px] font-semibold text-[#230E18] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom-center Selection Dots with generous touch targets */}
          <div className="flex items-center justify-center gap-0.5">
            {FOUNDERS.map((f, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Select ${f.name}`}
                  className="flex items-center justify-center p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7B7CE] rounded-full"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      active
                        ? 'w-7 bg-[#F9BBD2] shadow-[0_0_10px_rgba(249,187,210,0.75)]'
                        : 'w-2 bg-white/30 hover:bg-white/55'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </GlassSectionCard>
    </SectionStage>
  );
}
