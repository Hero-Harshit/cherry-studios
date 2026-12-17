'use client';

import { useEffect, useRef, useState } from 'react';

type Tile = {
  x: number;
  y: number;
  start: number;
  duration: number;
};

export function IntroCurtain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const markIntroDone = () => {
      document.documentElement.setAttribute('data-intro-done', 'true');
      window.dispatchEvent(new Event('intro:complete'));
      setDone(true);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      markIntroDone();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      markIntroDone();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const tileSize = w < 760 ? 22 : 30;
    const cols = Math.ceil(w / tileSize);
    const rows = Math.ceil(h / tileSize);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxDist = Math.hypot(cx, cy) || 1;

    const tiles: Tile[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * tileSize;
        const y = r * tileSize;
        // Smooth radial-wave + organic random jitter
        const distNorm = Math.hypot(x + tileSize * 0.5 - cx, y + tileSize * 0.5 - cy) / maxDist;
        const start = distNorm * 420 + Math.random() * 480;
        const duration = 260 + Math.random() * 140;
        tiles.push({ x, y, start, duration });
      }
    }

    const totalEnd = 1320;
    let raf = 0;
    const t0 = performance.now();

    const render = (now: number) => {
      const elapsed = now - t0;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        if (elapsed < t.start) {
          ctx.fillStyle = '#09070B';
          ctx.fillRect(t.x, t.y, tileSize + 0.5, tileSize + 0.5);
        } else {
          const local = (elapsed - t.start) / t.duration;
          if (local < 1) {
            // Smooth cubic ease-out alpha fade per square
            const alpha = 1 - (1 - Math.pow(1 - local, 3));
            ctx.fillStyle = `rgba(9, 7, 11, ${alpha.toFixed(3)})`;
            ctx.fillRect(t.x, t.y, tileSize + 0.5, tileSize + 0.5);
          }
        }
      }

      if (elapsed < totalEnd) {
        raf = requestAnimationFrame(render);
      } else {
        markIntroDone();
      }
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
    };
  }, []);

  if (done) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
