'use client';

import React, { useState } from 'react';
import { SectionStage } from '@/components/layout/SectionStage';
import { GlassSectionCard } from '@/components/layout/GlassSectionCard';
import { AccessibleModal } from '@/components/ui/AccessibleModal';
import { BlurText } from '@/components/ui/BlurText';
import { SilverPill } from '@/components/hero/SilverPill';
import { ArrowUpRight } from 'lucide-react';

export function WebDevelopmentSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <SectionStage id="section-web" stringId="stage-web">
      <GlassSectionCard tone="green" spotlightId="web-card-spotlight">
        {/* Atmospheric cherry-plum velvet glow matching the rest of the site */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(56% 65% at 72% 48%, rgba(240, 140, 180, 0.24) 0%, rgba(110, 34, 68, 0.24) 44%, transparent 76%), radial-gradient(48% 54% at 20% 24%, rgba(217, 111, 152, 0.16) 0%, transparent 70%), radial-gradient(45% 50% at 30% 72%, rgba(229, 185, 102, 0.08) 0%, transparent 72%)',
          }}
        />

        <div className="relative z-10 grid h-full grid-cols-1 items-center gap-5 px-5 py-7 sm:gap-8 sm:p-12 lg:grid-cols-12 lg:p-16">
          {/* Left Copy */}
          <div className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F4F8F2]/85 sm:text-xs">
              WEBSITE DESIGN &amp;
            </span>
            <h2
              className="mt-2 font-sans text-[clamp(2rem,9.2vw,3.9rem)] font-extrabold leading-[0.98] tracking-[-0.02em]"
              style={{
                color: '#F7A6C4',
                textShadow: '0 4px 22px rgba(242, 165, 194, 0.32)',
              }}
            >
              <BlurText text="DEVELOPMENT" delay={100} stepDelay={40} animateBy="letters" />
            </h2>
            <p
              className="reveal-item mt-3.5 max-w-sm text-sm leading-relaxed text-[#E3EBE0]/80 sm:mt-4 sm:text-base"
              style={{ '--reveal-delay': '220ms' } as React.CSSProperties}
            >
              Beautiful, fast and functional web experiences that grow your brand.
            </p>

            {/* Silver service pills matching Pages 1 & 2 */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:mt-6 sm:gap-2.5 lg:justify-start">
              <SilverPill label="UI / UX" startDelay={480} />
              <SilverPill label="FRONTEND" startDelay={720} />
              <SilverPill label="BACKEND" startDelay={960} />
            </div>

            <div
              className="reveal-item"
              style={{ '--reveal-delay': '420ms' } as React.CSSProperties}
            >
              <button
                type="button"
                string="magnetic"
                string-id="web-process-cta"
                string-strength="0.18"
                string-radius="120"
                onClick={() => setModalOpen(true)}
                className="magnetic-button mt-6 inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/30 bg-white/[0.09] px-6 py-3 text-xs font-semibold tracking-[0.06em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#F7A6C4]/55 hover:bg-white/[0.14] focus:outline-none focus:ring-2 focus:ring-[#F7A6C4] sm:mt-7"
              >
                <span>See Our Process</span>
                <ArrowUpRight className="h-4 w-4 text-[#F7A6C4]" />
              </button>
            </div>
          </div>

          {/* Right: 3D Perspective Angled Browser Stack + Code Editor + Rose-Gold Glow Ring */}
          <div
            className="reveal-item relative flex h-[285px] w-full items-center justify-center overflow-hidden sm:h-[430px] sm:overflow-visible lg:col-span-7 lg:h-[490px]"
            style={{ '--reveal-delay': '240ms', perspective: '1150px' } as React.CSSProperties}
          >
            {/* Glowing cherry-rose orbital light ring */}
            <svg
              aria-hidden="true"
              viewBox="0 0 520 320"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
            >
              <defs>
                <filter id="roseOrbitGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <ellipse
                cx="265"
                cy="170"
                rx="215"
                ry="102"
                transform="rotate(-11 265 170)"
                fill="none"
                stroke="#F7A6C4"
                strokeOpacity="0.62"
                strokeWidth="1.6"
                filter="url(#roseOrbitGlow)"
              />
              <ellipse
                cx="265"
                cy="170"
                rx="190"
                ry="88"
                transform="rotate(-11 265 170)"
                fill="none"
                stroke="#F5D28A"
                strokeOpacity="0.34"
                strokeWidth="1.1"
              />
            </svg>

            {/* 3D tilted window stack container */}
            <div
              className="relative flex h-[265px] w-full max-w-[560px] origin-center scale-[0.86] items-center justify-center sm:h-[360px] sm:scale-100"
              style={{
                transformStyle: 'preserve-3d',
                transform: 'rotateY(-13deg) rotateX(3deg)',
              }}
            >
              {/* Window 1 (Back-most peeking browser header) */}
              <div
                className="absolute right-[10%] top-[2%] hidden h-56 w-[62%] rounded-2xl border border-white/20 bg-[#1B0E17]/85 p-3 shadow-2xl backdrop-blur-md sm:block"
                style={{ transform: 'translateZ(-50px)' }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                </div>
              </div>

              {/* Window 2 (Middle Dark Code Editor Window) */}
              <div
                className="absolute left-[2%] top-[12%] z-10 h-60 w-[76%] rounded-2xl border border-white/22 bg-[#140A11]/92 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.72)] backdrop-blur-xl sm:h-68 sm:w-[70%]"
                style={{ transform: 'translateZ(0px)' }}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="font-mono text-[9px] text-[#F7B7CE]/85">cherry-ui.tsx</span>
                </div>
                <div className="mt-3.5 space-y-2 font-mono text-[10px] leading-relaxed">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-8 rounded-full bg-[#F4A8C6]/75" />
                    <span className="h-1.5 w-14 rounded-full bg-[#F5D28A]/80" />
                  </div>
                  <div className="flex items-center gap-2 pl-4">
                    <span className="h-1.5 w-16 rounded-full bg-white/40" />
                    <span className="h-1.5 w-10 rounded-full bg-[#F7A6C4]/75" />
                  </div>
                  <div className="flex items-center gap-2 pl-6">
                    <span className="h-1.5 w-20 rounded-full bg-[#F7A6C4]/90" />
                    <span className="h-1.5 w-8 rounded-full bg-[#F5D28A]/65" />
                  </div>
                  <div className="flex items-center gap-2 pl-6">
                    <span className="h-1.5 w-12 rounded-full bg-white/35" />
                    <span className="h-1.5 w-16 rounded-full bg-[#EBCB63]/75" />
                  </div>
                  <div className="flex items-center gap-2 pl-4">
                    <span className="h-1.5 w-14 rounded-full bg-[#F4A8C6]/75" />
                    <span className="h-1.5 w-10 rounded-full bg-white/30" />
                  </div>
                  <div className="flex items-center gap-2 pl-2">
                    <span className="h-1.5 w-10 rounded-full bg-white/40" />
                  </div>
                </div>
              </div>

              {/* Floating translucent </> badge at bottom-left of code window */}
              <div
                aria-hidden="true"
                className="animate-float-gentle absolute bottom-[6%] left-[0%] z-30 flex h-11 w-12 items-center justify-center rounded-2xl border border-white/35 bg-gradient-to-br from-[#F4A8C6]/35 via-white/15 to-[#F5D28A]/25 text-xs font-bold text-white shadow-[0_12px_30px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-lg sm:bottom-[8%] sm:left-[1%] sm:h-14 sm:w-16 sm:text-base"
                style={{ transform: 'translateZ(65px)' }}
              >
                &lt;/&gt;
              </div>

              {/* Window 3 (Front Glass Showcase Browser using our existing cherry blossom assets!) */}
              <div
                className="group relative z-20 ml-auto mt-10 w-[82%] overflow-hidden rounded-2xl border border-white/35 bg-[#190C13]/85 shadow-[0_28px_70px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 sm:mt-14 sm:w-[74%]"
                style={{ transform: 'translateZ(48px)' }}
              >
                {/* Browser chrome */}
                <div className="flex items-center justify-between border-b border-white/15 bg-black/25 px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[9px] text-white/75">
                    cherrystudios.web
                  </span>
                </div>

                {/* Live site hero preview inside browser using hero-sakura-background & hero-sakura-tree */}
                <div className="relative flex min-h-[146px] items-center justify-between overflow-hidden px-3.5 py-4 sm:min-h-[192px] sm:px-6 sm:py-5">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-cover bg-center opacity-80"
                    style={{
                      backgroundImage:
                        'linear-gradient(95deg, rgba(22, 10, 17, 0.88) 0%, rgba(36, 15, 26, 0.55) 55%, rgba(28, 12, 20, 0.35) 100%), url("/images/hero-sakura-background.png")',
                    }}
                  />

                  <div className="relative z-10 max-w-[56%]">
                    <h3 className="text-sm font-bold leading-tight text-white sm:text-lg">
                      Crafting Digital Experiences
                    </h3>
                    <div className="mt-2.5 inline-flex rounded-full bg-gradient-to-r from-[#FCE0EB] via-[#F4A8C6] to-[#E882AA] px-3 py-1 text-[9px] font-bold text-[#2B0F1E] shadow-md sm:mt-3 sm:px-3.5 sm:text-[10px]">
                      Get Started
                    </div>
                  </div>

                  <img
                    src="/images/hero-sakura-tree.webp"
                    alt=""
                    aria-hidden="true"
                    decoding="async"
                    className="pointer-events-none relative z-10 h-24 w-24 object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)] sm:h-40 sm:w-40"
                  />
                </div>
              </div>

              {/* Crisp glowing cursor arrow at bottom-right of front browser */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 28"
                className="pointer-events-none absolute -bottom-2 right-[4%] z-30 h-9 w-9 drop-shadow-[0_4px_14px_rgba(244,168,198,0.75)]"
                style={{ transform: 'translateZ(80px)' }}
              >
                <path
                  d="M5 3l17 11-7.5 2.4L11 24z"
                  fill="#190E15"
                  stroke="#F8BFD6"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </GlassSectionCard>

      <AccessibleModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Web Design & Development Process"
        subtitle="From architecture to production launch"
        accent="pink"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { step: '01', title: 'Discovery & UX', desc: 'Information architecture, wireframes, and interaction design.' },
            { step: '02', title: 'Visual & Glass UI', desc: 'Bespoke typography, colour systems, and responsive layouts.' },
            { step: '03', title: 'Engineering', desc: 'Next.js, TypeScript, WebGL, and accessible components.' },
            { step: '04', title: 'Performance QA', desc: 'Core Web Vitals, reduced-motion, and cross-device verification.' },
          ].map((item) => (
            <div key={item.step} className="rounded-2xl border border-[#F3A7C4]/25 bg-white/5 p-4">
              <span className="font-mono text-xs text-[#F7A6C4]">{item.step}</span>
              <h4 className="mt-1 font-semibold text-[#F7F3F5]">{item.title}</h4>
              <p className="mt-1 text-xs text-[#B7AEB4]">{item.desc}</p>
            </div>
          ))}
        </div>
      </AccessibleModal>
    </SectionStage>
  );
}
