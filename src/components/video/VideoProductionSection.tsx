'use client';

import React, { useEffect, useRef, useState } from 'react';
import { SectionStage } from '@/components/layout/SectionStage';
import { GlassSectionCard } from '@/components/layout/GlassSectionCard';
import EdgeBlurMarqueeHero from '@/components/21st/edge-blur-marquee-hero';
import { VIDEO_ROW_IMAGES, VideoFrameItem } from '@/data/video-marquee';
import { VideoTimeline } from './VideoTimeline';
import { AccessibleModal } from '@/components/ui/AccessibleModal';
import { BlurText } from '@/components/ui/BlurText';
import { Play } from 'lucide-react';

const ALL_VIDEO_FRAMES: VideoFrameItem[] = VIDEO_ROW_IMAGES.flat();

export function VideoProductionSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedFrame, setSelectedFrame] = useState<VideoFrameItem | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedFrame) {
      previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedFrame]);

  return (
    <SectionStage id="section-video" stringId="stage-video">
      <GlassSectionCard tone="amber" spotlightId="video-card-spotlight">
        {/* Full-bleed motion film-strip background */}
        <div className="absolute inset-0 z-0">
          <EdgeBlurMarqueeHero rowImages={VIDEO_ROW_IMAGES} />
        </div>

        {/* Center readability scrim so mobile copy stays razor sharp over moving film wall */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] sm:opacity-40"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(13, 8, 11, 0.72) 0%, rgba(13, 8, 11, 0.32) 56%, transparent 88%)',
          }}
        />

        {/* Centered foreground hero content + bottom cinema timeline */}
        <div className="relative z-10 flex min-h-[500px] h-full flex-col items-center justify-between gap-8 px-4 py-7 text-center sm:min-h-0 sm:gap-0 sm:px-10 sm:py-10 lg:py-12">
          <div aria-hidden="true" className="h-1" />

          {/* Centerpiece Headline + CTA */}
          <div className="flex max-w-xl flex-col items-center">
            {/* Glowing 4-point golden star flare */}
            <div className="reveal-item relative mb-3 flex items-center justify-center" style={{ '--reveal-delay': '60ms' } as React.CSSProperties}>
              <div
                className="h-px w-36"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(252, 224, 139, 0.85) 50%, transparent 100%)',
                }}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 32 32"
                className="absolute h-7 w-7 drop-shadow-[0_0_12px_rgba(252,224,139,0.9)]"
              >
                <path
                  d="M16 1 L18.8 13.2 L31 16 L18.8 18.8 L16 31 L13.2 18.8 L1 16 L13.2 13.2 Z"
                  fill="#FCE498"
                />
              </svg>
            </div>

            <h2 className="flex flex-col items-center font-sans text-[clamp(2.05rem,9.2vw,3.9rem)] font-extrabold leading-[0.98] tracking-[-0.02em]">
              <span className="block text-[#FFFFFF] drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]">
                <BlurText text="VIDEO" delay={80} stepDelay={65} />
              </span>
              <span
                className="block"
                style={{
                  color: '#F7A6C4',
                  textShadow: '0 4px 22px rgba(242, 165, 194, 0.32)',
                }}
              >
                <BlurText text="PRODUCTION" delay={160} stepDelay={45} />
              </span>
              <span
                className="block"
                style={{
                  color: '#F7A6C4',
                  textShadow: '0 4px 22px rgba(242, 165, 194, 0.32)',
                }}
              >
                <BlurText text="& EDITING" delay={240} stepDelay={45} />
              </span>
            </h2>

            <p
              className="reveal-item mt-4 max-w-md text-sm leading-relaxed text-[#EDE3E7]/85 sm:text-base"
              style={{ '--reveal-delay': '300ms' } as React.CSSProperties}
            >
              From concept to final cut, we craft visuals that tell,
              <br />
              powerful stories.
            </p>

            <div
              className="reveal-item mt-6"
              style={{ '--reveal-delay': '400ms' } as React.CSSProperties}
            >
              <button
                type="button"
                string="magnetic"
                string-id="video-watch-cta"
                string-strength="0.2"
                string-radius="120"
                onClick={() => setModalOpen(true)}
                className="magnetic-button inline-flex min-h-[44px] items-center gap-2.5 rounded-full border px-7 py-3 text-xs font-bold tracking-[0.06em] text-[#1A1008] transition duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-white"
                style={{
                  background: 'linear-gradient(135deg, #FFF0D4 0%, #F5D59B 55%, #E3BA72 100%)',
                  borderColor: 'rgba(255, 245, 224, 0.78)',
                  boxShadow:
                    'inset 0 1.5px 0 rgba(255, 255, 255, 0.82), 0 8px 28px rgba(235, 203, 99, 0.35)',
                }}
              >
                <span>Watch Our Work</span>
                <Play className="h-3.5 w-3.5 fill-current" />
              </button>
            </div>
          </div>

          {/* Bottom Cinema Timeline Capsule */}
          <div
            className="reveal-item w-full max-w-2xl"
            style={{ '--reveal-delay': '460ms' } as React.CSSProperties}
          >
            <VideoTimeline onPlay={() => setModalOpen(true)} />
          </div>
        </div>
      </GlassSectionCard>

      <AccessibleModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedFrame(null);
        }}
        title="Video Production — Frame Gallery"
        subtitle="Curated production stills from our editing, color grading, and cinema suites"
        accent="amber"
        maxWidthClass="max-w-5xl"
      >
        {selectedFrame && (
          <div
            ref={previewRef}
            className="mb-4 overflow-hidden rounded-2xl border border-[#EBCB63]/40 bg-[#140f12] shadow-xl"
          >
            <div className="relative aspect-video w-full overflow-hidden sm:aspect-[16/7]">
              <img
                src={selectedFrame.src}
                alt={selectedFrame.alt}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110d10] via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FCE08B]">
                    {selectedFrame.label}
                  </span>
                  <p className="text-sm font-medium text-[#FFF8F2]">{selectedFrame.alt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedFrame(null)}
                  className="rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-sm transition hover:bg-black/75"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {ALL_VIDEO_FRAMES.map((item) => {
            const isSelected = selectedFrame?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedFrame(item)}
                className={`group relative flex flex-col overflow-hidden rounded-xl border text-left transition duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#EBCB63] ${
                  isSelected
                    ? 'border-[#FCE08B] ring-1 ring-[#FCE08B]/60'
                    : 'border-[#EBCB63]/20 bg-[#171216] hover:border-[#EBCB63]/55'
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#120d10]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <span className="absolute left-2 top-2 rounded-full border border-[#FCE08B]/30 bg-black/55 px-2 py-0.5 text-[9px] font-bold tracking-[0.14em] text-[#FCE08B] backdrop-blur-sm">
                    {item.label}
                  </span>
                </div>
                <div className="px-2.5 py-2">
                  <p className="truncate text-xs font-medium text-[#F7F3F5]/90">{item.alt}</p>
                </div>
              </button>
            );
          })}
        </div>
      </AccessibleModal>
    </SectionStage>
  );
}
