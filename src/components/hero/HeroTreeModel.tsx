'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { TREE_BLOSSOM_CLUSTERS } from '@/data/tree-clusters';

const CANOPY_PETALS = [
  { left: '34%', top: '34%', size: 13, dx: '-46px', dy: '135px', rot: '125deg', dur: '5.4s', delay: '2.4s' },
  { left: '56%', top: '26%', size: 11, dx: '-32px', dy: '150px', rot: '-95deg', dur: '6.1s', delay: '3.2s' },
  { left: '72%', top: '42%', size: 14, dx: '-54px', dy: '120px', rot: '140deg', dur: '5.8s', delay: '2.8s' },
  { left: '44%', top: '48%', size: 12, dx: '-28px', dy: '145px', rot: '85deg', dur: '6.4s', delay: '4.1s' },
  { left: '64%', top: '54%', size: 10, dx: '-42px', dy: '130px', rot: '-120deg', dur: '5.2s', delay: '3.7s' },
  { left: '28%', top: '56%', size: 12, dx: '-36px', dy: '118px', rot: '105deg', dur: '5.9s', delay: '4.6s' },
];

const GROW_DURATION = 2700;
const CLUSTER_BLOOM_DURATION = 780;

export function HeroTreeModel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const treeStageRef = useRef<HTMLDivElement>(null);
  const trunkLayerRef = useRef<HTMLDivElement>(null);
  const clustersLayerRef = useRef<HTMLDivElement>(null);
  const finalTreeRef = useRef<HTMLDivElement>(null);
  const trunkImgRef = useRef<HTMLImageElement>(null);
  const treeImgRef = useRef<HTMLImageElement>(null);

  const [trunkLoaded, setTrunkLoaded] = useState(false);
  const [treeLoaded, setTreeLoaded] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [growStarted, setGrowStarted] = useState(false);
  const [settled, setSettled] = useState(false);

  // Sync cluster delays directly to the upward trunk-growth progress
  const clusterTimings = useMemo(() => {
    return TREE_BLOSSOM_CLUSTERS.map((cluster, idx) => {
      // Invert easeOutQuad roughly so cluster buds right as the trunk reaches its height
      const y = Math.min(1, Math.max(0, cluster.heightNorm));
      const pReach = 1 - Math.sqrt(Math.max(0, 1 - y));
      // Small deterministic organic jitter (-45ms..+95ms)
      const jitter = ((idx * 47) % 140) - 45;
      const delayMs = Math.max(120, Math.round(pReach * GROW_DURATION + 60 + jitter));
      return { ...cluster, delayMs };
    });
  }, []);

  useEffect(() => {
    if (trunkImgRef.current?.complete) setTrunkLoaded(true);
    if (treeImgRef.current?.complete) setTreeLoaded(true);
  }, []);

  // Wait for IntroCurtain completion
  useEffect(() => {
    if (document.documentElement.getAttribute('data-intro-done') === 'true') {
      setIntroDone(true);
      return;
    }
    const onIntroDone = () => setIntroDone(true);
    window.addEventListener('intro:complete', onIntroDone, { once: true });
    return () => window.removeEventListener('intro:complete', onIntroDone);
  }, []);

  // Simultaneous timelapse: trunk grows up while 32 blossom clusters bud along grown branches
  useEffect(() => {
    if (!introDone || !trunkLoaded || !treeLoaded) return;

    const stageEl = treeStageRef.current;
    const trunkEl = trunkLayerRef.current;
    const clustersEl = clustersLayerRef.current;
    const finalEl = finalTreeRef.current;
    if (!stageEl || !trunkEl || !finalEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stageEl.style.transform = 'translateZ(20px)';
      trunkEl.style.opacity = '1';
      trunkEl.style.webkitMaskImage = 'none';
      trunkEl.style.maskImage = 'none';
      finalEl.style.opacity = '1';
      setSettled(true);
      return;
    }

    setGrowStarted(true);

    const maxClusterEnd =
      Math.max(...clusterTimings.map((c) => c.delayMs)) + CLUSTER_BLOOM_DURATION;
    const CROSSFADE_START = maxClusterEnd - 220;
    const CROSSFADE_DURATION = 420;
    const TOTAL_END = CROSSFADE_START + CROSSFADE_DURATION;

    let raf = 0;
    const t0 = performance.now();
    const easeOutQuad = (x: number) => 1 - (1 - x) * (1 - x);

    const animateTimelapse = (now: number) => {
      const elapsed = now - t0;

      // Trunk & branches rise smoothly from bottom to top
      const pTrunk = Math.min(1, Math.max(0, elapsed / GROW_DURATION));
      const eTrunk = easeOutQuad(pTrunk);
      const trunkTop = eTrunk * 114;
      const trunkSolid = trunkTop - 18;
      const trunkGrad = `linear-gradient(to top, rgba(0,0,0,1) ${trunkSolid.toFixed(1)}%, rgba(0,0,0,0) ${trunkTop.toFixed(1)}%)`;

      trunkEl.style.opacity = Math.min(1, pTrunk * 2.5).toFixed(3);
      trunkEl.style.webkitMaskImage = pTrunk >= 1 ? 'none' : trunkGrad;
      trunkEl.style.maskImage = pTrunk >= 1 ? 'none' : trunkGrad;

      // Keep trunk and budding clusters locked together during rooted upward growth
      const scaleY = 0.92 + 0.08 * eTrunk;
      const scaleX = 0.96 + 0.04 * eTrunk;
      stageEl.style.transform = `translateZ(20px) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;

      // Smoothly crossfade unified full tree once all 32 clusters have bloomed
      if (elapsed >= CROSSFADE_START) {
        const pFade = Math.min(1, (elapsed - CROSSFADE_START) / CROSSFADE_DURATION);
        finalEl.style.opacity = pFade.toFixed(3);
        if (clustersEl) {
          clustersEl.style.opacity = (1 - pFade).toFixed(3);
        }
      }

      if (elapsed < TOTAL_END) {
        raf = requestAnimationFrame(animateTimelapse);
      } else {
        stageEl.style.transform = 'translateZ(20px)';
        trunkEl.style.opacity = '1';
        trunkEl.style.webkitMaskImage = 'none';
        trunkEl.style.maskImage = 'none';
        finalEl.style.opacity = '1';
        setSettled(true);
      }
    };

    raf = requestAnimationFrame(animateTimelapse);
    return () => cancelAnimationFrame(raf);
  }, [introDone, trunkLoaded, treeLoaded, clusterTimings]);

  // Rooted living breeze sway + 2.5D pointer tilt (paused when off-screen)
  useEffect(() => {
    const el = containerRef.current;
    const tiltEl = tiltRef.current;
    if (!el || !tiltEl) return;

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(el);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      if (isVisible && !reducedMotion) {
        current.x += (target.x - current.x) * 0.055;
        current.y += (target.y - current.y) * 0.055;

        const t = (now - startTime) * 0.001;
        const breezeZ = Math.sin(t * 0.75) * 1.15 + Math.sin(t * 1.35) * 0.4;
        const swayY = Math.sin(t * 0.85) * 1.5;
        const swayX = Math.cos(t * 0.65) * 0.8;

        const rotY = current.x * 7.2 + swayY;
        const rotX = -current.y * 4.8 + swayX;
        const shiftX = current.x * 11;
        const shiftY = current.y * 7;

        tiltEl.style.transform = `perspective(1100px) translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${breezeZ.toFixed(2)}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-[3] h-full w-full overflow-hidden"
      style={{
        WebkitMaskImage:
          'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 72%, rgba(0,0,0,0) 97%)',
        maskImage:
          'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 72%, rgba(0,0,0,0) 97%)',
      }}
    >
      <div className="flex h-full w-full items-end justify-center lg:justify-end lg:pr-[3%]">
        <div
          ref={tiltRef}
          className="relative flex h-[78%] w-[88%] items-end justify-center will-change-transform sm:h-[84%] sm:w-[70%] lg:h-[92%] lg:w-[56%]"
          style={{
            containerType: 'size',
            transformStyle: 'preserve-3d',
            transformOrigin: '50% 92%',
          }}
        >
          {/* Soft warm ambient glow behind tree */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[12%] bottom-[8%] top-[10%] rounded-full opacity-55 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(240, 162, 189, 0.35) 0%, rgba(229, 201, 149, 0.16) 55%, transparent 78%)',
              transform: 'translateZ(-40px)',
            }}
          />

          {/* Exact 877:839 aspect stage so trunk, 32 blossom clusters, and full tree stay pixel-locked */}
          <div
            ref={treeStageRef}
            className="relative"
            style={{
              width: 'min(100cqw, calc(100cqh * 877 / 839))',
              height: 'min(100cqh, calc(100cqw * 839 / 877))',
              transformOrigin: '50% 94%',
              transform: 'translateZ(20px)',
            }}
          >
            {/* Trunk & branches growing up from roots */}
            <div
              ref={trunkLayerRef}
              className="absolute inset-0"
              style={{ opacity: 0 }}
            >
              <img
                ref={trunkImgRef}
                src="/images/hero-sakura-trunk.webp"
                alt=""
                aria-hidden="true"
                decoding="async"
                fetchPriority="high"
                onLoad={() => setTrunkLoaded(true)}
                className="h-full w-full select-none object-contain drop-shadow-[0_24px_38px_rgba(20,8,16,0.55)]"
              />
            </div>

            {/* 32 individual blossom clusters budding along the growing branches */}
            {!settled && (
              <div
                ref={clustersLayerRef}
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
              >
                {clusterTimings.map((cluster) => (
                  <img
                    key={cluster.id}
                    src={cluster.src}
                    alt=""
                    decoding="async"
                    fetchPriority="high"
                    className={`tree-cluster-bud absolute select-none ${
                      growStarted ? 'tree-cluster-bud--active' : ''
                    }`}
                    style={
                      {
                        left: `${cluster.leftPct}%`,
                        top: `${cluster.topPct}%`,
                        width: `${cluster.widthPct}%`,
                        height: `${cluster.heightPct}%`,
                        '--bud-delay': `${cluster.delayMs}ms`,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
            )}

            {/* Unified crisp full tree crossfades in seamlessly once timelapse finishes */}
            <div
              ref={finalTreeRef}
              className="absolute inset-0"
              style={{ opacity: 0 }}
            >
              <img
                ref={treeImgRef}
                src="/images/hero-sakura-tree.webp"
                alt="Japanese cherry blossom tree"
                decoding="async"
                fetchPriority="high"
                onLoad={() => setTreeLoaded(true)}
                className="h-full w-full select-none object-contain drop-shadow-[0_24px_38px_rgba(20,8,16,0.55)]"
              />
            </div>

            {/* Lightweight shedding petals drifting off the canopy */}
            {CANOPY_PETALS.map((petal, idx) => (
              <svg
                key={idx}
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="canopy-petal-fall pointer-events-none absolute z-10"
                style={
                  {
                    left: petal.left,
                    top: petal.top,
                    width: petal.size,
                    height: petal.size,
                    '--petal-dx': petal.dx,
                    '--petal-dy': petal.dy,
                    '--petal-rot': petal.rot,
                    '--petal-dur': petal.dur,
                    '--petal-delay': petal.delay,
                  } as React.CSSProperties
                }
              >
                <path
                  d="M12 2 C17 6 19 13 13 20 C9 17 6 10 12 2 Z"
                  fill="#F9C6D8"
                  opacity="0.88"
                />
              </svg>
            ))}
          </div>
        </div>
      </div>

      {/* Soft atmospheric bottom blur veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 backdrop-blur-[6px]"
        style={{
          WebkitMaskImage: 'linear-gradient(to top, black 20%, transparent 100%)',
          maskImage: 'linear-gradient(to top, black 20%, transparent 100%)',
        }}
      />
    </div>
  );
}
