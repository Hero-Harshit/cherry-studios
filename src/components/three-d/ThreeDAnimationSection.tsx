'use client';

import React, { useState } from 'react';
import { SectionStage } from '@/components/layout/SectionStage';
import { GlassSectionCard } from '@/components/layout/GlassSectionCard';
import { GreekStatueOrbit } from './GreekStatueOrbit';
import { AccessibleModal } from '@/components/ui/AccessibleModal';
import { BlurText } from '@/components/ui/BlurText';
import { SilverPill } from '@/components/hero/SilverPill';
import { STATUES } from '@/data/statues';
import { ArrowUpRight } from 'lucide-react';

export function ThreeDAnimationSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedConcept, setSelectedConcept] = useState<string>('3D Models Collection');
  const [activeStatueIdx, setActiveStatueIdx] = useState(2);

  const openViewer = (title: string) => {
    setSelectedConcept(title);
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
        <div className="relative z-10 grid h-full grid-cols-1 items-center gap-8 p-7 sm:p-12 lg:grid-cols-12 lg:p-16">
          {/* Left copy */}
          <div className="relative z-10 flex flex-col items-start lg:col-span-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#FFFCFA]/75">
              <BlurText text="3D MODELS" delay={40} stepDelay={65} />
            </span>
            <h2 className="mt-3 flex flex-col items-start font-sans text-[clamp(2.5rem,4.6vw,4.15rem)] font-extrabold leading-[0.98] tracking-[-0.02em]">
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
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E4D6DC]/80 sm:text-base">
              <BlurText
                text="Bringing imagination to life in three dimensions."
                delay={420}
                stepDelay={50}
              />
            </p>

            {/* Silver service pills matching landing page reveal */}
            <div className="mt-6 flex flex-wrap gap-2.5">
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
                className="magnetic-button mt-7 inline-flex items-center gap-2 rounded-full border px-6 py-3 text-xs font-bold tracking-[0.04em] text-[#2B0F1E] transition duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-white"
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
              onSelectTile={(label) => openViewer(label)}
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
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {STATUES.map((statue, idx) => {
            const isSelected = idx === activeStatueIdx;
            return (
              <button
                key={statue.id}
                type="button"
                onClick={() => {
                  setActiveStatueIdx(idx);
                  setModalOpen(false);
                }}
                className={`group relative flex flex-col items-center overflow-hidden rounded-2xl border p-3 text-left transition duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#F3A7C4] ${
                  isSelected
                    ? 'border-[#F7B7CE]/80 bg-[#2c1220]/90 shadow-[0_0_24px_rgba(244,168,198,0.28)]'
                    : 'border-white/10 bg-[#17121a]/85 hover:border-[#F7B7CE]/45 hover:bg-[#22141e]/90'
                }`}
              >
                <span className="self-start rounded-full border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#F7B7CE]">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div className="relative my-2 flex h-36 w-full items-center justify-center sm:h-40">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-full opacity-55 blur-xl transition-opacity group-hover:opacity-85"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(244, 168, 198, 0.34) 0%, transparent 72%)',
                    }}
                  />
                  <img
                    src={statue.src}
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
