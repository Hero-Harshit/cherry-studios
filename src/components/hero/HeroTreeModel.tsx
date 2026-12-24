'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { TREE_BLOSSOM_CLUSTERS, TREE_CLUSTER_ATLAS } from '@/data/tree-clusters';
import { subscribeStageActive } from '@/lib/stage-active';

const CANOPY_PETALS = [
  { left: '34%', top: '34%', size: 13, dx: '-46px', dy: '135px', rot: '125deg', dur: '7.2s', delay: '4.6s' },
  { left: '56%', top: '26%', size: 11, dx: '-32px', dy: '150px', rot: '-95deg', dur: '8.1s', delay: '5.5s' },
  { left: '72%', top: '42%', size: 14, dx: '-54px', dy: '120px', rot: '140deg', dur: '7.6s', delay: '5.1s' },
  { left: '44%', top: '48%', size: 12, dx: '-28px', dy: '145px', rot: '85deg', dur: '8.4s', delay: '6.2s' },
  { left: '64%', top: '54%', size: 10, dx: '-42px', dy: '130px', rot: '-120deg', dur: '7.0s', delay: '5.9s' },
  { left: '28%', top: '56%', size: 12, dx: '-36px', dy: '118px', rot: '105deg', dur: '7.8s', delay: '6.8s' },
];

const GUST_PETALS = [
  { left: '30%', top: '30%', size: 13, dx: '-95px', dy: '95px', rot: '145deg', dur: '1.45s', delay: '0ms' },
  { left: '44%', top: '22%', size: 11, dx: '-70px', dy: '125px', rot: '-120deg', dur: '1.55s', delay: '40ms' },
  { left: '58%', top: '24%', size: 14, dx: '-50px', dy: '110px', rot: '170deg', dur: '1.5s', delay: '70ms' },
  { left: '70%', top: '34%', size: 12, dx: '-88px', dy: '85px', rot: '-95deg', dur: '1.4s', delay: '20ms' },
  { left: '38%', top: '44%', size: 11, dx: '-105px', dy: '105px', rot: '115deg', dur: '1.6s', delay: '90ms' },
  { left: '54%', top: '40%', size: 13, dx: '-64px', dy: '135px', rot: '-150deg', dur: '1.5s', delay: '50ms' },
  { left: '66%', top: '48%', size: 10, dx: '-82px', dy: '115px', rot: '130deg', dur: '1.45s', delay: '110ms' },
  { left: '24%', top: '48%', size: 12, dx: '-92px', dy: '92px', rot: '-110deg', dur: '1.55s', delay: '60ms' },
];

// Act 3: wait for headline & subheading to land before slowly growing the tree
const TREE_START_DELAY_MS = 1950;
const GROW_DURATION = 3400;
const CLUSTER_BLOOM_DURATION = 1050;

export function HeroTreeModel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const treeStageRef = useRef<HTMLDivElement>(null);
  const trunkLayerRef = useRef<HTMLDivElement>(null);
  const clustersLayerRef = useRef<HTMLDivElement>(null);
  const finalTreeRef = useRef<HTMLDivElement>(null);
  const trunkImgRef = useRef<HTMLImageElement>(null);
  const treeImgRef = useRef<HTMLImageElement>(null);

  const [trunkStatus, setTrunkStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [treeStatus, setTreeStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [atlasStatus, setAtlasStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [introDone, setIntroDone] = useState(false);
  const [growStarted, setGrowStarted] = useState(false);
  const [settled, setSettled] = useState(false);
  const [gustId, setGustId] = useState(0);

  const gustRef = useRef({ amp: 0, phase: 0, lastAt: 0 });

  const triggerGust = () => {
    const now = performance.now();
    if (now - gustRef.current.lastAt < 650) return;
    gustRef.current.lastAt = now;
    gustRef.current.amp = 1;
    gustRef.current.phase = 0;
    setGustId((id) => id + 1);
  };

  useEffect(() => {
    if (gustId === 0) return;
    const timer = setTimeout(() => setGustId(0), 1700);
    return () => clearTimeout(timer);
  }, [gustId]);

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
    let cancelled = false;
    const atlasImg = new Image();
    atlasImg.decoding = 'async';
    atlasImg.addEventListener(
      'load',
      () => {
        if (!cancelled) setAtlasStatus(atlasImg.naturalWidth > 0 ? 'loaded' : 'error');
      },
      { once: true }
    );
    atlasImg.addEventListener(
      'error',
      () => {
        if (!cancelled) setAtlasStatus('error');
      },
      { once: true }
    );
    atlasImg.src = TREE_CLUSTER_ATLAS.src;
    if (atlasImg.complete) {
      const id = requestAnimationFrame(() => {
        if (!cancelled) setAtlasStatus(atlasImg.naturalWidth > 0 ? 'loaded' : 'error');
      });
      return () => {
        cancelled = true;
        cancelAnimationFrame(id);
      };
    }
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const syncCached = () => {
      const trunkEl = trunkImgRef.current;
      if (trunkEl?.complete) {
        setTrunkStatus(trunkEl.naturalWidth > 0 ? 'loaded' : 'error');
      }
      const treeEl = treeImgRef.current;
      if (treeEl?.complete) {
        setTreeStatus(treeEl.naturalWidth > 0 ? 'loaded' : 'error');
      }
    };
    const id = requestAnimationFrame(syncCached);
    return () => cancelAnimationFrame(id);
  }, []);

  // Wait for IntroCurtain completion
  useEffect(() => {
    if (document.documentElement.getAttribute('data-intro-done') === 'true') {
      const id = requestAnimationFrame(() => setIntroDone(true));
      return () => cancelAnimationFrame(id);
    }
    const onIntroDone = () => setIntroDone(true);
    window.addEventListener('intro:complete', onIntroDone, { once: true });
    return () => window.removeEventListener('intro:complete', onIntroDone);
  }, []);

  // Simultaneous timelapse: trunk grows up while 64 blossom clusters bud along grown branches
  useEffect(() => {
    const trunkReady = trunkStatus !== 'loading';
    const treeReady = treeStatus !== 'loading';
    const atlasReady = atlasStatus !== 'loading';
    if (!introDone || !trunkReady || !treeReady || !atlasReady) return;

    const stageEl = treeStageRef.current;
    const trunkEl = trunkLayerRef.current;
    const clustersEl = clustersLayerRef.current;
    const finalEl = finalTreeRef.current;
    if (!stageEl || !trunkEl || !finalEl) return;

    const showImmediate = () => {
      stageEl.style.transform = 'translateZ(20px)';
      trunkEl.style.opacity = trunkStatus === 'loaded' ? '1' : '0';
      trunkEl.style.webkitMaskImage = 'none';
      trunkEl.style.maskImage = 'none';
      finalEl.style.opacity = treeStatus === 'loaded' ? '1' : '0';
      setSettled(true);
    };

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      trunkStatus === 'error' ||
      treeStatus === 'error'
    ) {
      const id = requestAnimationFrame(showImmediate);
      return () => cancelAnimationFrame(id);
    }

    let startId = 0;
    let raf = 0;
    const maxClusterEnd =
      Math.max(...clusterTimings.map((c) => c.delayMs)) + CLUSTER_BLOOM_DURATION;
    const CROSSFADE_START = maxClusterEnd - 280;
    const CROSSFADE_DURATION = 650;
    const TOTAL_END = CROSSFADE_START + CROSSFADE_DURATION;
    const easeOutQuad = (x: number) => 1 - (1 - x) * (1 - x);

    const delayTimer = window.setTimeout(() => {
      startId = requestAnimationFrame(() => setGrowStarted(true));
      const t0 = performance.now();

      const animateTimelapse = (now: number) => {
        const elapsed = now - t0;

        // Trunk & branches rise slowly and organically from bottom to top
        const pTrunk = Math.min(1, Math.max(0, elapsed / GROW_DURATION));
        const eTrunk = easeOutQuad(pTrunk);
        const trunkTop = eTrunk * 114;
        const trunkSolid = trunkTop - 18;
        const trunkGrad = `linear-gradient(to top, rgba(0,0,0,1) ${trunkSolid.toFixed(1)}%, rgba(0,0,0,0) ${trunkTop.toFixed(1)}%)`;

        trunkEl.style.opacity = Math.min(1, pTrunk * 2.2).toFixed(3);
        trunkEl.style.webkitMaskImage = pTrunk >= 1 ? 'none' : trunkGrad;
        trunkEl.style.maskImage = pTrunk >= 1 ? 'none' : trunkGrad;

        // Keep trunk and budding clusters locked together during rooted upward growth
        const scaleY = 0.9 + 0.1 * eTrunk;
        const scaleX = 0.95 + 0.05 * eTrunk;
        stageEl.style.transform = `translateZ(20px) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;

        // Smoothly crossfade unified full tree once all 64 clusters have bloomed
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
    }, TREE_START_DELAY_MS);

    return () => {
      clearTimeout(delayTimer);
      cancelAnimationFrame(startId);
      cancelAnimationFrame(raf);
    };
  }, [introDone, trunkStatus, treeStatus, atlasStatus, clusterTimings]);

  // Rooted living breeze sway + 2.5D pointer tilt (completely stopped when hero is inactive)
  useEffect(() => {
    const el = containerRef.current;
    const tiltEl = tiltRef.current;
    if (!el || !tiltEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let isActive = false;
    let raf = 0;
    let elapsed = 0;
    let lastTick = performance.now();

    const onMove = (e: PointerEvent) => {
      if (!isActive || e.pointerType === 'touch') return;
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = (now: number) => {
      if (!isActive) {
        raf = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0, (now - lastTick) * 0.001));
      lastTick = now;
      elapsed += dt;

      current.x += (target.x - current.x) * 0.055;
      current.y += (target.y - current.y) * 0.055;

      let gustZ = 0;
      let gustY = 0;
      if (gustRef.current.amp > 0.005) {
        gustRef.current.phase += 0.12;
        gustRef.current.amp *= 0.94;
        gustZ = Math.sin(gustRef.current.phase) * 2.0 * gustRef.current.amp;
        gustY = Math.sin(gustRef.current.phase * 0.8) * 2.6 * gustRef.current.amp;
      }

      const breezeZ = Math.sin(elapsed * 0.65) * 0.35 + Math.sin(elapsed * 1.15) * 0.14 + gustZ;
      const swayY = Math.sin(elapsed * 0.75) * 0.5 + gustY;
      const swayX = Math.cos(elapsed * 0.55) * 0.25;

      const rotY = current.x * 4.2 + swayY;
      const rotX = -current.y * 2.8 + swayX;
      const shiftX = current.x * 6;
      const shiftY = 4 + Math.max(0, current.y * 3);

      tiltEl.style.transform = `perspective(1100px) translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${breezeZ.toFixed(2)}deg)`;

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    const unsub = subscribeStageActive('section-hero', (active) => {
      isActive = active;
      if (active) {
        if (!raf) {
          lastTick = performance.now();
          raf = requestAnimationFrame(tick);
        }
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });

    return () => {
      unsub();
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-[3] h-full w-full overflow-hidden"
    >
      <div className="flex h-full w-full items-end justify-center lg:justify-end lg:pr-[3%]">
        <div
          ref={tiltRef}
          className="relative flex h-[48%] w-[92%] items-end justify-center will-change-transform sm:h-[54%] sm:w-[72%] lg:h-[92%] lg:w-[56%]"
          style={{
            containerType: 'size',
            transformStyle: 'preserve-3d',
            transformOrigin: '50% 100%',
          }}
        >
          {/* Soft warm ambient glow behind tree (closest-side ensures zero edge clipping) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-65"
            style={{
              background:
                'radial-gradient(closest-side, rgba(240, 162, 189, 0.30) 0%, rgba(229, 201, 149, 0.12) 48%, transparent 100%)',
              transform: 'translateZ(-40px)',
            }}
          />
          {/* Static grounded shadow ellipse under canopy (replaces costly per-frame 38px drop-shadow) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[4%] h-[22%] w-[78%] opacity-75"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(16, 6, 13, 0.56) 0%, rgba(16, 6, 13, 0.22) 48%, transparent 74%)',
              transform: 'translateZ(-20px)',
            }}
          />

          {/* Exact 877:839 aspect stage so trunk, 64 blossom clusters, and full tree stay pixel-locked */}
          <div
            ref={treeStageRef}
            role="button"
            tabIndex={0}
            aria-label="Trigger cherry blossom wind gust"
            onPointerEnter={triggerGust}
            onClick={triggerGust}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerGust();
              }
            }}
            className="pointer-events-auto relative cursor-pointer rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7B7CE]/55"
            style={{
              width: 'min(100cqw, calc(100cqh * 877 / 839))',
              height: 'min(100cqh, calc(100cqw * 839 / 877))',
              transformOrigin: '50% 100%',
              transform: 'translateZ(20px)',
              WebkitMaskImage:
                'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 93%)',
              maskImage:
                'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 93%)',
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
                onLoad={() => setTrunkStatus('loaded')}
                onError={() => setTrunkStatus('error')}
                className={`h-full w-full select-none object-contain ${
                  trunkStatus === 'error' ? 'hidden' : ''
                }`}
              />
            </div>

            {/* 64 individual blossom clusters rendered from a single padded sprite atlas */}
            {!settled && atlasStatus !== 'error' && (
              <div
                ref={clustersLayerRef}
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
              >
                {clusterTimings.map((cluster) => {
                  const aw = TREE_CLUSTER_ATLAS.width;
                  const ah = TREE_CLUSTER_ATLAS.height;
                  const bgSizeX = (aw / cluster.atlasW) * 100;
                  const bgSizeY = (ah / cluster.atlasH) * 100;
                  const bgPosX =
                    aw === cluster.atlasW
                      ? 0
                      : (cluster.atlasX / (aw - cluster.atlasW)) * 100;
                  const bgPosY =
                    ah === cluster.atlasH
                      ? 0
                      : (cluster.atlasY / (ah - cluster.atlasH)) * 100;
                  return (
                    <div
                      key={cluster.id}
                      className={`tree-cluster-bud absolute select-none ${
                        growStarted ? 'tree-cluster-bud--active' : ''
                      }`}
                      style={
                        {
                          left: `${cluster.leftPct}%`,
                          top: `${cluster.topPct}%`,
                          width: `${cluster.widthPct}%`,
                          height: `${cluster.heightPct}%`,
                          backgroundImage: `url("${TREE_CLUSTER_ATLAS.src}")`,
                          backgroundRepeat: 'no-repeat',
                          backgroundSize: `${bgSizeX.toFixed(4)}% ${bgSizeY.toFixed(4)}%`,
                          backgroundPosition: `${bgPosX.toFixed(4)}% ${bgPosY.toFixed(4)}%`,
                          '--bud-delay': `${cluster.delayMs}ms`,
                        } as React.CSSProperties
                      }
                    />
                  );
                })}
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
                onLoad={() => setTreeStatus('loaded')}
                onError={() => setTreeStatus('error')}
                className={`h-full w-full select-none object-contain ${
                  treeStatus === 'error' ? 'hidden' : ''
                }`}
              />
            </div>

            {/* Interactive wind-gust petal burst on hover or click */}
            {gustId > 0 && (
              <div key={gustId} className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
                {GUST_PETALS.map((petal, idx) => (
                  <svg
                    key={idx}
                    viewBox="0 0 24 24"
                    className="gust-petal-burst pointer-events-none absolute"
                    style={
                      {
                        left: petal.left,
                        top: petal.top,
                        width: petal.size,
                        height: petal.size,
                        '--gust-dx': petal.dx,
                        '--gust-dy': petal.dy,
                        '--gust-rot': petal.rot,
                        '--gust-dur': petal.dur,
                        '--gust-delay': petal.delay,
                      } as React.CSSProperties
                    }
                  >
                    <path
                      d="M12 2 C17 6 19 13 13 20 C9 17 6 10 12 2 Z"
                      fill="#FBB8D0"
                    />
                  </svg>
                ))}
              </div>
            )}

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
    </div>
  );
}
