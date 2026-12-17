'use client';

import { useEffect, useRef } from 'react';
import { SakuraRain } from 'sakura-rain';

export function HeroSakuraRain() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const isMobile = window.matchMedia('(max-width: 760px)').matches;
    const isTablet = window.matchMedia('(max-width: 1199px)').matches;

    const rain = new SakuraRain({
      container: host,
      count: isMobile ? 18 : isTablet ? 30 : 48,
      speed: 0.78,
      wind: 0.18,
      size: isMobile ? [14, 28] : isTablet ? [16, 36] : [20, 44],
      colors: ['#F7C4D3', '#F0A2BD', '#FFF0F4', '#D982A2'],
      opacity: [0.55, 0.92],
      zIndex: 2,
      interactive: false,
      respectReducedMotion: true,
      autoStart: true,
    });

    return () => rain.destroy();
  }, []);

  return <div ref={hostRef} className="hero-sakura-rain" aria-hidden="true" />;
}

