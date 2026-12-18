'use client';

import { useEffect } from 'react';
import StringTune, {
  StringProgress,
  StringParallax,
  StringMagnetic,
  StringImpulse,
  StringSpotlight,
  StringSplit,
  StringResponsive,
  StringLazy,
  StringVideoAutoplay,
} from '@fiddle-digital/string-tune';

export function MotionRuntime() {
  useEffect(() => {
    const tune = StringTune.getInstance();

    tune.use(StringProgress);
    tune.use(StringParallax);
    tune.use(StringMagnetic);
    tune.use(StringImpulse);
    tune.use(StringSpotlight);
    tune.use(StringSplit);
    tune.use(StringResponsive);
    tune.use(StringLazy);
    tune.use(StringVideoAutoplay);

    let destroyed = false;
    let started = false;
    let raf1 = 0;
    let raf2 = 0;
    let idleId: number | null = null;
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

    const beginTune = () => {
      if (destroyed || started) return;
      started = true;
      // Double-rAF after load + intro guarantees React 19 selective hydration has finished
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          if (!destroyed) tune.start(60);
        });
      });
    };

    const scheduleAfterLoad = () => {
      if (destroyed || started) return;
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(beginTune, { timeout: 600 });
      } else {
        fallbackTimer = setTimeout(beginTune, 120);
      }
    };

    const waitUntilReady = () => {
      if (document.readyState === 'complete') {
        scheduleAfterLoad();
      } else {
        window.addEventListener('load', scheduleAfterLoad, { once: true });
      }
    };

    if (document.documentElement.getAttribute('data-intro-done') === 'true') {
      waitUntilReady();
    } else {
      window.addEventListener('intro:complete', waitUntilReady, { once: true });
    }

    return () => {
      destroyed = true;
      window.removeEventListener('intro:complete', waitUntilReady);
      window.removeEventListener('load', scheduleAfterLoad);
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (fallbackTimer !== null) clearTimeout(fallbackTimer);
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (started) tune.destroy();
    };
  }, []);

  return null;
}
