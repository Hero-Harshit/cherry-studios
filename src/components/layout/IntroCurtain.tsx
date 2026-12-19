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

    let w = window.innerWidth;
    let h = window.innerHeight;
    let tileSize = w < 760 ? 20 : 28;
    let tiles: Tile[] = [];

    const buildGrid = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      ctx.imageSmoothingEnabled = false;

      tileSize = w < 760 ? 20 : 28;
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
          // Smooth cinematic radial-wave with subtle organic jitter
          const distNorm = Math.hypot(x + tileSize * 0.5 - cx, y + tileSize * 0.5 - cy) / maxDist;
          const start = distNorm * 680 + Math.random() * 260;
          const duration = 520 + Math.random() * 260;
          tiles.push({ x, y, start, duration });
        }
      }
    };

    buildGrid();
    window.addEventListener('resize', buildGrid, { passive: true });

    const totalEnd = 1720;
    let raf = 0;
    const t0 = performance.now();

    const render = (now: number) => {
      const elapsed = now - t0;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        if (elapsed < t.start) {
          ctx.fillStyle = '#09070B';
          ctx.fillRect(t.x, t.y, tileSize, tileSize);
        } else {
          const local = (elapsed - t.start) / t.duration;
          if (local < 1) {
            // Smoothstep S-curve for silky cinematic dissolve
            const smooth = local * local * (3 - 2 * local);
            const alpha = 1 - smooth;
            ctx.fillStyle = `rgba(9, 7, 11, ${alpha.toFixed(3)})`;
            ctx.fillRect(t.x, t.y, tileSize, tileSize);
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
      window.removeEventListener('resize', buildGrid);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (done) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] h-full w-full"
    />
  );
}
