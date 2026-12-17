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

    let raf = 0;
    const timer = setTimeout(() => {
      raf = requestAnimationFrame(() => {
        tune.start(60);
      });
    }, 300);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      tune.destroy();
    };
  }, []);

  return null;
}

