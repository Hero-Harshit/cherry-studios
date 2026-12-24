'use client';

import { useEffect } from 'react';
import { SakuraRain } from 'sakura-rain';

export function SakuraEffects() {
  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 760px)').matches;
    const isTablet = window.matchMedia('(max-width: 1199px)').matches;
    const cores = navigator.hardwareConcurrency || 4;
    const lowPower = isMobile || cores <= 4;

    const rain = new SakuraRain({
      count: lowPower ? 10 : isTablet ? 18 : 26,
      speed: 0.72,
      wind: 0.16,
      size: isMobile ? [14, 26] : isTablet ? [16, 32] : [18, 38],
      colors: ['#F7C4D3', '#F0A2BD', '#FFF0F4', '#D982A2'],
      opacity: [0.46, 0.84],
      // Deliberately layered above Hero card (z-10) and within outer gutters of Pages 2-5 (z-20..50)
      zIndex: 15,
      interactive: false,
      respectReducedMotion: true,
      autoStart: false,
    });

    let introReady = document.documentElement.getAttribute('data-intro-done') === 'true';
    let delayTimer: ReturnType<typeof setTimeout> | null = null;
    let petalsAllowed = introReady;

    const syncRunning = () => {
      const modalOpen = document.documentElement.getAttribute('data-modal-open') === 'true';
      const hidden = document.visibilityState === 'hidden';
      if (petalsAllowed && !modalOpen && !hidden) {
        rain.start();
      } else {
        rain.stop();
      }
    };

    const onIntroComplete = () => {
      introReady = true;
      // Hold drifting background petals until Act 3 when the cherry tree begins emerging
      delayTimer = setTimeout(() => {
        petalsAllowed = true;
        syncRunning();
      }, 2100);
    };

    syncRunning();
    window.addEventListener('intro:complete', onIntroComplete, { once: true });
    document.addEventListener('visibilitychange', syncRunning);

    const mo = new MutationObserver(syncRunning);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-modal-open'],
    });

    return () => {
      if (delayTimer) clearTimeout(delayTimer);
      mo.disconnect();
      window.removeEventListener('intro:complete', onIntroComplete);
      document.removeEventListener('visibilitychange', syncRunning);
      rain.destroy();
    };
  }, []);

  return null;
}
