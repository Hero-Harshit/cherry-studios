'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import { SectionStage } from '@/components/layout/SectionStage';
import { HeroHeadline } from './HeroHeadline';
import { SilverPill } from './SilverPill';
import { scrollToSection } from '@/lib/scroll';

const HeroTreeModel = dynamic(
  () => import('./HeroTreeModel').then((m) => m.HeroTreeModel),
  { ssr: false }
);

export function HeroSection() {
  const cardRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card || e.pointerType === 'touch') return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;

    // Subtle, barely noticeable 3D depth shift + velvet cursor spotlight
    card.style.setProperty('--hero-mx', `${(-nx * 14).toFixed(2)}px`);
    card.style.setProperty('--hero-my', `${(-ny * 10).toFixed(2)}px`);
    card.style.setProperty('--hero-rx', `${(ny * 1.4).toFixed(2)}deg`);
    card.style.setProperty('--hero-ry', `${(-nx * 1.8).toFixed(2)}deg`);
    card.style.setProperty('--hero-spot-x', `${px.toFixed(2)}%`);
    card.style.setProperty('--hero-spot-y', `${py.toFixed(2)}%`);
    card.style.setProperty('--hero-spot-opacity', '1');
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--hero-mx', '0px');
    card.style.setProperty('--hero-my', '0px');
    card.style.setProperty('--hero-rx', '0deg');
    card.style.setProperty('--hero-ry', '0deg');
    card.style.setProperty('--hero-spot-opacity', '0');
  };

  return (
    <SectionStage id="section-hero" stringId="stage-hero" variant="hero">
      <div className="flex flex-col items-center">
        <article
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="hero-card section-card"
          data-scroll-card
        >
        {/* Layer 1: Subtle mouse-reactive 3D background + gentle ambient drift */}
        <div className="hero-bg-layer" aria-hidden="true">
          <div className="hero-bg-image animate-hero-ambient" />
        </div>
        {/* Darkened inner border vignette for 3D depth */}
        <div className="hero-vignette" aria-hidden="true" />
        {/* Faint warm rose-gold velvet cursor spotlight */}
        <div className="hero-cursor-spotlight" aria-hidden="true" />

        {/* Layer 2: Subtle champagne-gold & rose pulsing halo rings behind the tree */}
        <div
          aria-hidden="true"
          className="halo-stage-reveal pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[56%] items-center justify-center lg:flex"
        >
          <div className="animate-halo-breathe relative flex h-[560px] w-[560px] items-center justify-center xl:h-[660px] xl:w-[660px]">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(240, 162, 189, 0.24) 0%, rgba(229, 201, 149, 0.12) 45%, transparent 72%)',
              }}
            />
            <svg viewBox="0 0 500 500" className="h-full w-full overflow-visible">
              <defs>
                <filter id="haloGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4.5" result="blur1" />
                  <feMerge>
                    <feMergeNode in="blur1" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* 3 staggered rings on a 9.6s cycle so 2 subtle halos are always present outside the tree */}
              <circle
                cx="250"
                cy="250"
                r="224"
                fill="none"
                stroke="rgba(255, 227, 168, 0.48)"
                strokeWidth="1.6"
                filter="url(#haloGlow)"
                className="halo-pulse-ring"
                style={{ animationDelay: '0s' }}
              />
              <circle
                cx="250"
                cy="250"
                r="224"
                fill="none"
                stroke="rgba(255, 183, 213, 0.44)"
                strokeWidth="1.4"
                filter="url(#haloGlow)"
                className="halo-pulse-ring"
                style={{ animationDelay: '-3.2s' }}
              />
              <circle
                cx="250"
                cy="250"
                r="224"
                fill="none"
                stroke="rgba(255, 227, 168, 0.45)"
                strokeWidth="1.5"
                filter="url(#haloGlow)"
                className="halo-pulse-ring"
                style={{ animationDelay: '-6.4s' }}
              />
            </svg>
          </div>
        </div>

        {/* Layer 2b: Subtle mobile champagne-rose halo behind bottom sakura tree */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] flex h-[48%] items-end justify-center overflow-hidden lg:hidden"
        >
          <div
            className="mb-2 h-72 w-72 rounded-full opacity-75 blur-2xl sm:h-80 sm:w-80"
            style={{
              background:
                'radial-gradient(circle, rgba(244, 168, 198, 0.36) 0%, rgba(229, 201, 149, 0.16) 48%, transparent 74%)',
            }}
          />
        </div>

        {/* Layer 3: Full-bleed 3D Cherry Tree Canvas (no box clipping) */}
        <HeroTreeModel />

        {/* Layer 4 & 5: Foreground layout */}
        <div className="relative z-[4] flex h-full min-h-[inherit] flex-1 flex-col justify-between px-5 pt-7 pb-3 sm:px-10 sm:pt-10 sm:pb-5 lg:px-[6.5%] lg:pt-12 lg:pb-6">
          <div className="flex flex-1 flex-col items-center justify-between gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            {/* Left content column (~43% width on desktop, centered poster header on mobile) */}
            <div className="flex w-full flex-col items-center text-center lg:w-[43%] lg:items-start lg:text-left">
              <HeroHeadline />

              <p
                className="reveal-item mt-3.5 text-xs font-medium tracking-[0.08em] sm:mt-5 sm:text-base"
                style={{ color: 'rgba(255, 241, 241, 0.80)', '--reveal-delay': '1280ms' } as React.CSSProperties}
              >
                Design • Animate • Edit • Develop
              </p>

              {/* Service pills */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:mt-7 sm:gap-2.5 lg:justify-start">
                <SilverPill
                  label="3D & MOTION"
                  startDelay={1480}
                  onClick={() => scrollToSection('#section-3d')}
                />
                <SilverPill
                  label="VIDEO"
                  startDelay={1740}
                  onClick={() => scrollToSection('#section-video')}
                />
                <SilverPill
                  label="WEB"
                  startDelay={1940}
                  onClick={() => scrollToSection('#section-web')}
                />
              </div>
            </div>

            {/* Right visual column (~48% width on desktop, clean bottom tree stage on mobile) */}
            <div className="hero-model-slot pointer-events-none min-h-[255px] w-full sm:min-h-[300px] lg:min-h-[420px] lg:w-[48%]" />
          </div>
        </div>
      </article>

      {/* Bottom-center CTA below the hero card */}
      <div
        className="reveal-item relative z-10 mt-2.5 flex justify-center"
        style={{ '--reveal-delay': '1780ms' } as React.CSSProperties}
      >
        <button
          type="button"
          string="magnetic"
          string-id="hero-scroll-cta"
          string-strength="0.18"
          string-radius="120"
          onClick={() => scrollToSection('#section-3d')}
          className="magnetic-button inline-flex items-center gap-2.5 bg-transparent px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-white transition duration-200 hover:-translate-y-0.5 hover:opacity-85 focus:outline-none focus:ring-2 focus:ring-white/40"
        >
          <span>SWIPE UP TO EXPLORE</span>
          <span aria-hidden="true" className="text-sm text-white/90">
            ↑
          </span>
        </button>
      </div>
      </div>
    </SectionStage>
  );
}
