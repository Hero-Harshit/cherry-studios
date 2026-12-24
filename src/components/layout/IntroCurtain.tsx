'use client';

import { useEffect, useRef, useState } from 'react';
import { TREE_CLUSTER_ATLAS } from '@/data/tree-clusters';

type Tile = {
  x: number;
  y: number;
  start: number;
  duration: number;
};

const HERO_LETTER_ASSETS = [
  '/images/letters/we-0-w.webp',
  '/images/letters/we-1-e.webp',
  '/images/letters/make-0-m.webp',
  '/images/letters/make-1-a.webp',
  '/images/letters/make-2-k.webp',
  '/images/letters/make-3-e.webp',
  '/images/letters/ideas-0-i.webp',
  '/images/letters/ideas-1-d.webp',
  '/images/letters/ideas-2-e.webp',
  '/images/letters/ideas-3-a.webp',
  '/images/letters/ideas-4-s.webp',
  '/images/letters/bloom-0-b.webp',
  '/images/letters/bloom-1-l.webp',
  '/images/letters/bloom-2-o.webp',
  '/images/letters/bloom-3-o.webp',
  '/images/letters/bloom-4-m.webp',
  '/images/letters/bloom-5-dot.webp',
] as const;

const HERO_CORE_ASSETS = [
  '/images/hero-sakura-trunk.webp',
  '/images/hero-sakura-tree.webp',
  TREE_CLUSTER_ATLAS.src,
] as const;

const PRELOAD_TIMEOUT_MS = 5500;

function preloadAndDecode(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    img.addEventListener(
      'load',
      () => {
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {}).finally(finish);
        } else {
          finish();
        }
      },
      { once: true }
    );
    img.addEventListener('error', finish, { once: true });
    img.src = src;
    if (img.complete) {
      if (img.naturalWidth > 0 && typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(finish);
      } else {
        finish();
      }
    }
  });
}

export function IntroCurtain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'loading' | 'revealing' | 'done'>('loading');

  useEffect(() => {
    let cancelled = false;
    let raf = 0;

    const markIntroDone = () => {
      document.documentElement.setAttribute('data-intro-done', 'true');
      window.dispatchEvent(new Event('intro:complete'));
      if (!cancelled) setPhase('done');
    };

    const isMobile = window.matchMedia('(max-width: 760px)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const assets: string[] = [
      ...HERO_CORE_ASSETS,
      ...HERO_LETTER_ASSETS,
      ...(isMobile ? [] : ['/images/hero-sakura-background.webp']),
    ];

    const totalTasks = assets.length + 1; // +1 for fonts
    let completedTasks = 0;
    const updateProgress = () => {
      completedTasks += 1;
      const pct = Math.min(100, Math.round((completedTasks / totalTasks) * 100));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${(pct / 100).toFixed(3)})`;
      }
    };

    const runCurtainReveal = () => {
      if (cancelled) return;
      if (reducedMotion) {
        markIntroDone();
        return;
      }

      setPhase('revealing');
      const canvas = canvasRef.current;
      if (!canvas) {
        markIntroDone();
        return;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        markIntroDone();
        return;
      }

      let w = window.innerWidth;
      let h = window.innerHeight;
      let tileSize = w < 760 ? 36 : 44;
      let tiles: Tile[] = [];

      const buildGrid = () => {
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w;
        canvas.height = h;
        ctx.imageSmoothingEnabled = false;

        // Slightly larger tiles cut per-frame canvas fill calls by ~60% while staying silky smooth
        tileSize = w < 760 ? 36 : 44;
        const cols = Math.ceil(w / tileSize);
        const rows = Math.ceil(h / tileSize);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const maxDist = Math.hypot(cx, cy) || 1;

        tiles = [];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = c * tileSize;
            const y = r * tileSize;
            const distNorm = Math.hypot(x + tileSize * 0.5 - cx, y + tileSize * 0.5 - cy) / maxDist;
            const start = distNorm * 780 + Math.random() * 240;
            const duration = 620 + Math.random() * 220;
            tiles.push({ x, y, start, duration });
          }
        }
      };

      buildGrid();
      window.addEventListener('resize', buildGrid, { passive: true });

      const totalEnd = 1860;
      const t0 = performance.now();
      ctx.fillStyle = '#09070B';

      const render = (now: number) => {
        if (cancelled) return;
        const elapsed = now - t0;
        ctx.clearRect(0, 0, w, h);

        // Batch solid tiles at full alpha first, then dissolve tiles with globalAlpha (no string churn)
        ctx.globalAlpha = 1;
        for (let i = 0; i < tiles.length; i++) {
          const t = tiles[i];
          if (elapsed < t.start) {
            ctx.fillRect(t.x, t.y, tileSize, tileSize);
          }
        }
        for (let i = 0; i < tiles.length; i++) {
          const t = tiles[i];
          if (elapsed >= t.start) {
            const local = (elapsed - t.start) / t.duration;
            if (local < 1) {
              const smooth = local * local * (3 - 2 * local);
              ctx.globalAlpha = 1 - smooth;
              ctx.fillRect(t.x, t.y, tileSize, tileSize);
            }
          }
        }
        ctx.globalAlpha = 1;

        if (elapsed < totalEnd) {
          raf = requestAnimationFrame(render);
        } else {
          window.removeEventListener('resize', buildGrid);
          markIntroDone();
        }
      };

      raf = requestAnimationFrame(render);
    };

    const preloadPromises = [
      ...assets.map((src) => preloadAndDecode(src).then(updateProgress)),
      (document.fonts?.ready ?? Promise.resolve()).then(updateProgress),
    ];

    const timeout = new Promise<void>((resolve) => {
      window.setTimeout(resolve, PRELOAD_TIMEOUT_MS);
    });

    const minHold = reducedMotion
      ? Promise.resolve()
      : new Promise<void>((resolve) => {
          window.setTimeout(resolve, 260);
        });

    Promise.all([Promise.race([Promise.all(preloadPromises), timeout]), minHold]).then(() => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = 'scaleX(1)';
      }
      runCurtainReveal();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden={phase === 'revealing'}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center ${
        phase === 'revealing' ? 'pointer-events-none bg-transparent' : 'bg-[#09070B]'
      }`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 h-full w-full ${
          phase === 'revealing' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {phase === 'loading' && (
        <div
          role="status"
          aria-live="polite"
          className="relative z-10 flex flex-col items-center px-6 text-center"
        >
          <span
            className="text-xs font-semibold uppercase tracking-[0.34em] sm:text-sm"
            style={{ color: '#FBE5A2' }}
          >
            Cherry Studios
          </span>
          <div className="mt-4 h-[2px] w-40 overflow-hidden rounded-full bg-white/12 sm:w-48">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left rounded-full transition-transform duration-150 ease-out"
              style={{
                transform: 'scaleX(0.06)',
                background: 'linear-gradient(90deg, #F7A6C4 0%, #FBE5A2 100%)',
              }}
            />
          </div>
          <span className="sr-only">Loading Cherry Studios assets</span>
        </div>
      )}
    </div>
  );
}
