'use client';

/**
 * Intentionally no perpetual scroll/rAF loop so desktop trackpad & wheel scrolling
 * stay 100% native and jitter-free across all 5 full-viewport cards.
 */
export function MotionRuntime() {
  return null;
}
