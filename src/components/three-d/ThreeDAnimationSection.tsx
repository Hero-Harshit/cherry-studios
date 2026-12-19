'use client';

import React, { useState } from 'react';
import { SectionStage } from '@/components/layout/SectionStage';
import { GlassSectionCard } from '@/components/layout/GlassSectionCard';
import { GreekStatueOrbit } from './GreekStatueOrbit';
import { AccessibleModal } from '@/components/ui/AccessibleModal';
import { BlurText } from '@/components/ui/BlurText';
import { SilverPill } from '@/components/hero/SilverPill';
import { STATUES, DEFAULT_STATUE_INDEX, getStatueThumbSrc } from '@/data/statues';
import { ArrowUpRight } from 'lucide-react';

export function ThreeDAnimationSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedConcept, setSelectedConcept] = useState<string>('3D Models Collection');
  const [highlightedLabel, setHighlightedLabel] = useState<string | null>(null);
  const [activeStatueIdx, setActiveStatueIdx] = useState(DEFAULT_STATUE_INDEX);

  const openViewer = (title: string, highlight?: string | null) => {
    setSelectedConcept(title);
    setHighlightedLabel(highlight ?? null);
    setModalOpen(true);
  };

  return (
    <SectionStage id="section-3d" stringId="stage-3d">
      <GlassSectionCard tone="pink" spotlightId="3d-card-spotlight">
        {/* Photorealistic cherry blossom background asset matching the landing page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-55"
          style={{
            backgroundImage:
              'linear-gradient(125deg, rgba(16, 6, 12, 0.58) 0%, rgba(28, 10, 20, 0.72) 52%, rgba(14, 5, 10, 0.85) 100%), url("/images/hero-sakura-background.png")',
            backgroundSize: 'cover',
            backgroundPosition: 'left top',
          }}
        />
        <div className="relative z-10 grid h-full grid-cols-1 items-center gap-6 px-5 py-7 sm:gap-8 sm:p-12 lg:grid-cols-12 lg:p-16">
          {/* Left copy */}
          <div className="relative z-10 flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#FFFCFA]/75">
              <BlurText text="3D MODELS" delay={40} stepDelay={65} />
            </span>
            <h2 className="mt-2.5 flex flex-col items-center font-sans text-[clamp(2.35rem,10vw,4.15rem)] font-extrabold leading-[0.98] tracking-[-0.02em] lg:mt-3 lg:items-start">
              <span className="block text-[#FFFFFF]">
                <BlurText text="3D" delay={140} stepDelay={90} />
              </span>
              <span
                className="block"
                style={{
                  color: '#F7A6C4',
                  textShadow: '0 4px 22px rgba(242, 165, 194, 0.28)',
                }}
              >
                <BlurText text="ANIMATION" delay={260} stepDelay={55} animateBy="letters" />
              </span>
            </h2>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-[#E4D6DC]/80 sm:mt-4 sm:text-base">
              <BlurText
                text="Bringing imagination to life in three dimensions."
                delay={420}
                stepDelay={50}
              />
            </p>

            {/* Silver service pills matching landing page reveal */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:mt-6 sm:gap-2.5 lg:justify-start">
              <SilverPill label="3D MODELLING" startDelay={620} />
              <SilverPill label="VISUALISATION" startDelay={880} />
              <SilverPill label="MOTION GRAPHICS" startDelay={1140} />
            </div>

            <div
              className="reveal-item"
              style={{ '--reveal-delay': '680ms' } as React.CSSProperties}
            >
              <button
                type="button"
                string="magnetic"
                string-id="3d-explore-cta"
                string-strength="0.18"
                string-radius="120"
                onClick={() => openViewer('3D Models Collection')}
                className="magnetic-button mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border px-6 py-3 text-xs font-bold tracking-[0.04em] text-[#2B0F1E] transition duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-white sm:mt-7"
                style={{
                  background: 'linear-gradient(135deg, #FCE0EB 0%, #F4A8C6 52%, #E882AA 100%)',
                  borderColor: 'rgba(255, 240, 246, 0.72)',
                  boxShadow:
                    'inset 0 1.5px 0 rgba(255, 255, 255, 0.8), 0 8px 26px rgba(242, 165, 194, 0.38)',
                }}
              >
                <span>Explore 3D</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Greek Statue + Revolving Curved Showcase Cards */}
          <div
            className="reveal-item lg:col-span-7"
            style={{ '--reveal-delay': '240ms' } as React.CSSProperties}
          >
            <GreekStatueOrbit
              statueIdx={activeStatueIdx}
              onSelectTile={(label) => openViewer('3D Models Collection', label)}
            />
          </div>
        </div>
      </GlassSectionCard>

      <AccessibleModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedConcept}
        subtitle="Select any of the 10 classical 3D sculptures to inspect it on the orbital stage"
        accent="pink"
        maxWidthClass="max-w-5xl"
      >
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5 lg:gap-4">
          {STATUES.map((statue, idx) => {
            const isSelected = idx === activeStatueIdx;
            const isPreviewHighlighted = highlightedLabel === statue.label && !isSelected;
            return (
              <button
                key={statue.id}
                type="button"
                onClick={() => {
                  setActiveStatueIdx(idx);
                  setHighlightedLabel(null);
                  setModalOpen(false);
                }}
                className={`group relative flex flex-col items-center overflow-hidden rounded-2xl border p-2.5 text-left transition duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#F3A7C4] sm:p-3 ${
                  isSelected
                    ? 'border-[#F7B7CE]/80 bg-[#2c1220]/90 shadow-[0_0_24px_rgba(244,168,198,0.28)]'
                    : isPreviewHighlighted
                      ? 'border-[#F5D28A]/80 bg-[#281b14]/90 shadow-[0_0_22px_rgba(245,210,138,0.24)]'
                      : 'border-white/10 bg-[#17121a]/85 hover:border-[#F7B7CE]/45 hover:bg-[#22141e]/90'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1">
                  <span className="rounded-full border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#F7B7CE]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {isSelected && (
                    <span className="rounded-full bg-[#F7B7CE]/20 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#FFD8E6]">
                      Active
                    </span>
                  )}
                  {isPreviewHighlighted && (
                    <span className="rounded-full bg-[#F5D28A]/20 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#FBE5A2]">
                      Selected
                    </span>
                  )}
                </div>

                <div className="relative my-1.5 flex h-28 w-full items-center justify-center sm:my-2 sm:h-40">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-full opacity-55 blur-xl transition-opacity group-hover:opacity-85"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(244, 168, 198, 0.34) 0%, transparent 72%)',
                    }}
                  />
                  <img
                    src={getStatueThumbSrc(statue.src)}
                    alt={statue.alt}
                    loading="lazy"
                    decoding="async"
                    className="relative z-10 h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.7)] transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <span className="w-full truncate text-center text-xs font-semibold tracking-wide text-[#FFF4F8]">
                  {statue.label}
                </span>
              </button>
            );
          })}
        </div>
      </AccessibleModal>
    </SectionStage>
  );
}
