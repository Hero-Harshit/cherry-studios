'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { subscribeStageActive } from '@/lib/stage-active';
import { STATUES, DEFAULT_STATUE_INDEX, getStatueThumbSrc } from '@/data/statues';

type GreekStatueOrbitProps = {
  onSelectTile?: (label: string) => void;
  statueIdx?: number;
};

const ORBIT_CARDS = [
  {
    id: 'c1',
    topTint: 'rgba(244, 168, 198, 0.36)',
    midTint: 'rgba(59, 24, 41, 0.80)',
    botTint: 'rgba(22, 10, 17, 0.92)',
  },
  {
    id: 'c2',
    topTint: 'rgba(251, 229, 162, 0.30)',
    midTint: 'rgba(53, 23, 38, 0.80)',
    botTint: 'rgba(22, 10, 17, 0.92)',
  },
  {
    id: 'c3',
    topTint: 'rgba(240, 140, 180, 0.36)',
    midTint: 'rgba(58, 22, 40, 0.80)',
    botTint: 'rgba(22, 10, 17, 0.92)',
  },
  {
    id: 'c4',
    topTint: 'rgba(229, 201, 149, 0.30)',
    midTint: 'rgba(46, 19, 34, 0.80)',
    botTint: 'rgba(22, 10, 17, 0.92)',
  },
  {
    id: 'c5',
    topTint: 'rgba(247, 183, 206, 0.36)',
    midTint: 'rgba(60, 24, 42, 0.80)',
    botTint: 'rgba(22, 10, 17, 0.92)',
  },
  {
    id: 'c6',
    topTint: 'rgba(244, 168, 198, 0.34)',
    midTint: 'rgba(51, 20, 36, 0.80)',
    botTint: 'rgba(22, 10, 17, 0.92)',
  },
] as const;

type OrbitCardDef = (typeof ORBIT_CARDS)[number];

/** Builds a smooth cylindrical arc patch whose center bows outward cleanly with zero seam creases. */
function createCurvedCardGeometry(
  width: number,
  height: number,
  arcRadians: number,
  segments = 44
): THREE.BufferGeometry {
  const geom = new THREE.PlaneGeometry(width, height, segments, 1);
  const pos = geom.attributes.position;
  const curveR = width / arcRadians;

  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) / width; // [-0.5 .. 0.5]
    const phi = u * arcRadians;
    const x = curveR * Math.sin(phi);
    const z = curveR * (Math.cos(phi) - 1.0); // 0 at center, sweeps smoothly backward toward edges
    pos.setX(i, x);
    pos.setZ(i, z);
  }
  pos.needsUpdate = true;
  geom.computeVertexNormals();
  return geom;
}

/** Paints a single crisp high-DPI card surface with statue name on top and model number below. */
function paintCardCanvas(
  canvas: HTMLCanvasElement,
  card: OrbitCardDef,
  thumbImg: HTMLImageElement | null,
  statueName: string,
  modelLabel: string
) {
  const W = 512;
  const H = 686;
  const TEX_H = 1024; // Power-of-two texture height unlocks sharp WebGL mipmaps with zero aliasing
  if (canvas.width !== W || canvas.height !== TEX_H) {
    canvas.width = W;
    canvas.height = TEX_H;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, W, TEX_H);
  ctx.save();
  ctx.scale(1, TEX_H / H);
  const pad = 4;
  const radius = 44;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(pad, pad, W - pad * 2, H - pad * 2, radius);
  ctx.clip();

  // Glass card body gradient
  const bg = ctx.createLinearGradient(0, 0, W * 0.78, H);
  bg.addColorStop(0, card.topTint);
  bg.addColorStop(0.45, card.midTint);
  bg.addColorStop(1, card.botTint);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle curved cylindrical glass specular highlights on outer rim & center crown
  const sheen = ctx.createLinearGradient(0, 0, W, 0);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
  sheen.addColorStop(0.14, 'rgba(255, 255, 255, 0.04)');
  sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.10)');
  sheen.addColorStop(0.86, 'rgba(255, 255, 255, 0.04)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0.22)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, W, H);

  // Top badge pill showing the statue name
  ctx.font = '600 17px ui-sans-serif, system-ui, sans-serif';
  const tagText = statueName.toUpperCase();
  const measuredW = ctx.measureText(tagText).width;
  const maxPillW = W - 60;
  const tagW = Math.min(maxPillW, measuredW + 34);
  const tagX = 30;
  const tagY = 28;
  const tagH = 34;

  ctx.beginPath();
  ctx.roundRect(tagX, tagY, tagW, tagH, tagH / 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.26)';
  ctx.stroke();

  ctx.fillStyle = '#FFE8F0';
  ctx.textBaseline = 'middle';
  ctx.fillText(tagText, tagX + 17, tagY + tagH / 2 + 1, maxPillW - 34);

  // Inner frosted glass vitrine with low-res miniature of another statue
  const vx = 28;
  const vy = 82;
  const vw = W - 56;
  const vh = H - 166;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(vx, vy, vw, vh, 26);
  ctx.clip();

  ctx.fillStyle = 'rgba(18, 6, 12, 0.72)';
  ctx.fillRect(vx, vy, vw, vh);

  const glow = ctx.createRadialGradient(
    vx + vw * 0.5,
    vy + vh * 0.45,
    10,
    vx + vw * 0.5,
    vy + vh * 0.45,
    vw * 0.62
  );
  glow.addColorStop(0, 'rgba(247, 183, 206, 0.28)');
  glow.addColorStop(0.55, 'rgba(229, 201, 149, 0.08)');
  glow.addColorStop(1, 'rgba(18, 6, 12, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(vx, vy, vw, vh);

  if (thumbImg && thumbImg.naturalWidth > 0 && thumbImg.naturalHeight > 0) {
    const padX = 24;
    const padTop = 22;
    const maxW = vw - padX * 2;
    const maxH = vh - padTop;
    const scale = Math.min(maxW / thumbImg.naturalWidth, maxH / thumbImg.naturalHeight);
    const dw = thumbImg.naturalWidth * scale;
    const dh = thumbImg.naturalHeight * scale;
    const dx = vx + (vw - dw) * 0.5;
    const dy = vy + vh - dh;

    ctx.save();
    ctx.globalAlpha = 0.9;
    ctx.shadowColor = 'rgba(8, 2, 5, 0.78)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.drawImage(thumbImg, dx, dy, dw, dh);
    ctx.restore();
  }

  const vOverlay = ctx.createLinearGradient(0, vy, 0, vy + vh);
  vOverlay.addColorStop(0, 'rgba(255, 255, 255, 0.06)');
  vOverlay.addColorStop(0.45, 'rgba(22, 10, 17, 0)');
  vOverlay.addColorStop(1, 'rgba(22, 10, 17, 0.86)');
  ctx.fillStyle = vOverlay;
  ctx.fillRect(vx, vy, vw, vh);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(vx, vy, vw, vh, 26);
  ctx.stroke();
  ctx.restore();

  // Bottom model number label (e.g. MODEL 001 .. MODEL 010)
  ctx.font = '600 24px ui-sans-serif, system-ui, sans-serif';
  ctx.fillStyle = '#FFF7FA';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(modelLabel, 30, H - 36);

  ctx.restore();

  // Outer rose-gold glass rim stroke
  ctx.beginPath();
  ctx.roundRect(pad, pad, W - pad * 2, H - pad * 2, radius);
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(247, 183, 206, 0.48)';
  ctx.stroke();
  ctx.restore();
}

export function GreekStatueOrbit({
  onSelectTile,
  statueIdx = DEFAULT_STATUE_INDEX,
}: GreekStatueOrbitProps) {
  const [shouldMountGl, setShouldMountGl] = useState(false);
  const [glReady, setGlReady] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const statueIdxRef = useRef(statueIdx);
  const onSelectTileRef = useRef(onSelectTile);
  const syncActiveStatueRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    onSelectTileRef.current = onSelectTile;
  }, [onSelectTile]);

  useEffect(() => {
    if (statueIdxRef.current !== statueIdx) {
      statueIdxRef.current = statueIdx;
      syncActiveStatueRef.current?.();
    }
  }, [statueIdx]);

  // Lazy-mount WebGL context only when the 3D section approaches the viewport
  useEffect(() => {
    if (shouldMountGl) return;
    const stage = stageRef.current;
    if (!stage) return;

    if (typeof IntersectionObserver !== 'function') {
      const id = requestAnimationFrame(() => setShouldMountGl(true));
      return () => cancelAnimationFrame(id);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountGl(true);
          io.disconnect();
        }
      },
      { rootMargin: '420px 0px' }
    );
    io.observe(stage);
    return () => io.disconnect();
  }, [shouldMountGl]);

  const activeStatue = STATUES[statueIdx] ?? STATUES[DEFAULT_STATUE_INDEX];

  useEffect(() => {
    if (!shouldMountGl) return;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchViewport = window.matchMedia('(max-width: 760px)').matches;
    const lowPower = isTouchViewport || (navigator.hardwareConcurrency || 4) <= 4;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !lowPower,
        powerPreference: lowPower ? 'default' : 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.35 : 1.75));
    renderer.sortObjects = true;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0, 1.02, 7.45);
    camera.lookAt(0, -0.02, 0);

    const maxAniso = Math.min(lowPower ? 2 : 4, renderer.capabilities.getMaxAnisotropy());

    // Persistent decoded image cache so switching statues or previews is instantaneous
    const imgCache = new Map<string, HTMLImageElement>();
    const loadImage = (
      src: string,
      onReady: (img: HTMLImageElement) => void,
      onError?: () => void
    ) => {
      const cached = imgCache.get(src);
      if (cached && cached.complete && cached.naturalWidth > 0) {
        onReady(cached);
        return;
      }
      const img = cached ?? new Image();
      imgCache.set(src, img);
      img.addEventListener('load', () => onReady(img), { once: true });
      img.addEventListener(
        'error',
        () => {
          imgCache.delete(src);
          onError?.();
        },
        { once: true }
      );
      if (!cached) img.src = src;
    };

    // Central Greek statue plane at Z = 0
    const statueGeo = new THREE.PlaneGeometry(1, 1);
    const statueMat = new THREE.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    const statueMesh = new THREE.Mesh(statueGeo, statueMat);
    statueMesh.position.set(0, 0.04, 0);
    scene.add(statueMesh);

    const statueSortEntry = { mesh: statueMesh as THREE.Object3D, sortKey: 0 };

    let currentStatueTex: THREE.Texture | null = null;
    const updateCenterStatueTexture = (src: string) => {
      loadImage(src, (img) => {
        if (statueIdxRef.current !== STATUES.findIndex((s) => s.src === src)) return;
        const maxW = 3.52;
        const maxH = 4.708;
        const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
        let planeW = maxH * aspect;
        let planeH = maxH;
        if (planeW > maxW) {
          planeW = maxW;
          planeH = maxW / aspect;
        }
        statueMesh.scale.set(planeW, planeH, 1);

        const tex = new THREE.Texture(img);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.anisotropy = maxAniso;
        tex.needsUpdate = true;

        if (currentStatueTex) currentStatueTex.dispose();
        currentStatueTex = tex;
        statueMat.map = tex;
        statueMat.needsUpdate = true;
      });
    };

    // 6 smoothly curved cylindrical glass cards around the central statue
    const ORBIT_R = 2.48;
    const ringGeo = new THREE.RingGeometry(ORBIT_R - 0.012, ORBIT_R + 0.012, 128);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf7b7ce,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      depthTest: false,
      side: THREE.DoubleSide,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = -0.79;
    ringMesh.renderOrder = 0;
    scene.add(ringMesh);

    const cardGeo = createCurvedCardGeometry(1.0656, 1.4256, 0.98, 28); // -10% smaller, ~56 deg outward curve

    type SortEntry = { mesh: THREE.Object3D; sortKey: number };
    type CardRuntime = {
      def: OrbitCardDef;
      baseAngle: number;
      mesh: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
      canvas2d: HTMLCanvasElement;
      tex: THREE.CanvasTexture;
      thumbSrc: string;
      hovered: boolean;
      currentScale: number;
      sortEntry: SortEntry;
    };

    const cards: CardRuntime[] = ORBIT_CARDS.map((def, idx) => {
      const c2d = document.createElement('canvas');
      paintCardCanvas(c2d, def, null, 'LOADING', `MODEL ${String(idx + 1).padStart(3, '0')}`);
      const tex = new THREE.CanvasTexture(c2d);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = maxAniso;

      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        toneMapped: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(cardGeo, mat);
      mesh.userData = { cardIndex: idx, label: '' };
      scene.add(mesh);

      return {
        def,
        baseAngle: (idx * Math.PI) / 3,
        mesh,
        mat,
        canvas2d: c2d,
        tex,
        thumbSrc: '',
        hovered: false,
        currentScale: 1,
        sortEntry: { mesh, sortKey: 0 },
      };
    });

    const syncTexturesForStatueIndex = () => {
      const idx = statueIdxRef.current;
      const active = STATUES[idx];
      updateCenterStatueTexture(active.src);

      const indexedOthers = STATUES.map((statue, sIdx) => ({
        statue,
        modelNumber: `MODEL ${String(sIdx + 1).padStart(3, '0')}`,
      })).filter((_, sIdx) => sIdx !== idx);

      cards.forEach((c, i) => {
        const entry = indexedOthers[i % indexedOthers.length];
        const preview = entry.statue;
        const tSrc = getStatueThumbSrc(preview.src);
        c.thumbSrc = tSrc;
        c.mesh.userData.label = preview.label;

        const existing = imgCache.get(tSrc);
        if (existing && existing.complete && existing.naturalWidth > 0) {
          paintCardCanvas(c.canvas2d, c.def, existing, preview.label, entry.modelNumber);
          c.tex.needsUpdate = true;
        } else {
          paintCardCanvas(c.canvas2d, c.def, null, preview.label, entry.modelNumber);
          c.tex.needsUpdate = true;
          loadImage(tSrc, (img) => {
            if (c.thumbSrc !== tSrc) return;
            paintCardCanvas(c.canvas2d, c.def, img, preview.label, entry.modelNumber);
            c.tex.needsUpdate = true;
          });
        }
      });
    };

    syncActiveStatueRef.current = syncTexturesForStatueIndex;
    syncTexturesForStatueIndex();

    // Responsive sizing: mathematically fit full orbit ring + outer curved card edges on narrow phones
    const updateSize = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (w < 10 || h < 10) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const halfTan = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
      const requiredHalfWidth = 3.22;
      const fitZ = requiredHalfWidth / (halfTan * Math.max(0.35, camera.aspect));
      camera.position.z = w < 640 ? Math.min(13.5, Math.max(7.6, fitZ)) : Math.max(7.45, fitZ * 0.92);
      camera.updateProjectionMatrix();
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(stage);

    let isActive = false;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const pointerNdc = new THREE.Vector2(99, 99);
    let pointerInside = false;
    const raycaster = new THREE.Raycaster();
    let hoveredCardIdx = -1;
    let pointerDirty = false;
    let lastRaycastSpin = -999;

    const onWindowMove = (e: PointerEvent) => {
      if (!isActive || e.pointerType === 'touch') return;
      const rect = stage.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;

      target.x = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      target.y = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));

      pointerInside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (pointerInside) {
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        pointerDirty = true;
      } else {
        hoveredCardIdx = -1;
        pointerDirty = false;
        canvas.style.cursor = 'default';
      }
    };

    const onCanvasClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(
        cards.map((c) => c.mesh),
        false
      );
      const frontHit = hits.find((h) => h.object.position.z > -0.2);
      if (frontHit) {
        const label = frontHit.object.userData.label as string | undefined;
        if (label) onSelectTileRef.current?.(label);
      }
    };

    window.addEventListener('pointermove', onWindowMove, { passive: true });
    canvas.addEventListener('click', onCanvasClick);

    // Fixed object references sorted into `sortBuffer` cleanly each frame (no index corruption)
    const sortBuffer: SortEntry[] = [statueSortEntry, ...cards.map((c) => c.sortEntry)];
    const tempCamDist = new THREE.Vector3();

    let raf = 0;
    let elapsed = 0;
    let lastTick = performance.now();
    const ORBIT_SPEED = (Math.PI * 2) / 42;
    const hoverTint = new THREE.Color(0xfff4d8);
    const restTint = new THREE.Color(0xffffff);

    const renderFrame = (dt: number) => {
      elapsed += dt;
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;

      // 2.5D pointer parallax on central sculpture
      const floatY = reducedMotion ? 0 : Math.sin(elapsed * 1.1) * 0.05;
      statueMesh.position.set(current.x * 0.14, 0.04 - current.y * 0.08 + floatY, 0);
      statueMesh.rotation.set(-current.y * 0.08, current.x * 0.14, 0);

      // Negate squared distance so farthest object sorts FIRST (painter's algorithm)
      statueSortEntry.sortKey = -tempCamDist
        .copy(statueMesh.position)
        .sub(camera.position)
        .lengthSq();

      const spin = reducedMotion ? 0.35 : elapsed * ORBIT_SPEED;

      // Only raycast when pointer moved or ring rotated noticeably
      if (pointerInside && (pointerDirty || Math.abs(spin - lastRaycastSpin) >= 0.015)) {
        pointerDirty = false;
        lastRaycastSpin = spin;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(
          cards.map((c) => c.mesh),
          false
        );
        const frontHit = hits.find((h) => h.object.position.z > -0.2);
        hoveredCardIdx = frontHit ? (frontHit.object.userData.cardIndex as number) : -1;
        canvas.style.cursor = hoveredCardIdx >= 0 ? 'pointer' : 'default';
      }

      cards.forEach((c, i) => {
        const theta = c.baseAngle + spin;
        const x = Math.sin(theta) * ORBIT_R;
        const z = Math.cos(theta) * ORBIT_R;
        const y = Math.sin(theta * 2) * 0.035 - 0.08;

        c.mesh.position.set(x, y, z);
        c.mesh.rotation.order = 'YXZ';
        c.mesh.rotation.y = theta;
        c.mesh.rotation.x = 0;

        // Smooth depth attenuation: back cards fade softly so front cards and statue stand out crisply
        const depthRatio = (z / ORBIT_R + 1) * 0.5; // 0 in back -> 1 in front
        const baseOpacity = 0.38 + depthRatio * 0.60;
        const isHovered = i === hoveredCardIdx;
        c.hovered = isHovered;

        const targetScale = isHovered ? 1.05 : 1.0;
        c.currentScale += (targetScale - c.currentScale) * 0.14;
        c.mesh.scale.setScalar(c.currentScale);

        c.mat.opacity = isHovered ? 1 : baseOpacity;
        c.mat.color.copy(isHovered ? hoverTint : restTint);

        c.sortEntry.sortKey = -tempCamDist
          .copy(c.mesh.position)
          .sub(camera.position)
          .lengthSq();
      });

      sortBuffer.sort((a, b) => a.sortKey - b.sortKey);
      for (let i = 0; i < sortBuffer.length; i++) {
        sortBuffer[i].mesh.renderOrder = i + 1;
      }

      renderer.render(scene, camera);
    };

    renderFrame(0);
    const readyRaf = requestAnimationFrame(() => setGlReady(true));
    const tick = (now: number) => {
      if (!isActive) {
        raf = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0, (now - lastTick) * 0.001));
      lastTick = now;
      renderFrame(dt);
      raf = requestAnimationFrame(tick);
    };

    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const onContextRestored = () => {
      contextLost = false;
      syncTexturesForStatueIndex();
      renderFrame(0);
      if (isActive && !reducedMotion && !raf) {
        lastTick = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const unsub = subscribeStageActive('section-3d', (active) => {
      isActive = active;
      if (active) {
        if (contextLost) return;
        if (!reducedMotion && !raf) {
          lastTick = performance.now();
          raf = requestAnimationFrame(tick);
        } else {
          renderFrame(0);
        }
      } else {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        pointerInside = false;
        hoveredCardIdx = -1;
        canvas.style.cursor = 'default';
      }
    });

    // Sequentially preload remaining full-res statues during browser idle time after intro curtain settles
    let preloadCancelled = false;
    let idleHandle: number | null = null;
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
    let preloadIdx = 0;

    const scheduleIdle = (fn: () => void) => {
      if (preloadCancelled) return;
      if (typeof window.requestIdleCallback === 'function') {
        idleHandle = window.requestIdleCallback(fn, { timeout: 2500 });
      } else {
        fallbackTimer = setTimeout(fn, 180);
      }
    };

    const preloadNextStatue = () => {
      if (preloadCancelled || preloadIdx >= STATUES.length) return;
      const src = STATUES[preloadIdx].src;
      preloadIdx += 1;

      const existing = imgCache.get(src);
      if (existing && existing.complete && existing.naturalWidth > 0) {
        scheduleIdle(preloadNextStatue);
        return;
      }

      loadImage(
        src,
        (img) => {
          if (preloadCancelled) return;
          img.decode?.().catch(() => {}).finally(() => {
            scheduleIdle(preloadNextStatue);
          });
        },
        () => {
          if (preloadCancelled) return;
          scheduleIdle(preloadNextStatue);
        }
      );
    };

    const startIdlePreload = () => {
      scheduleIdle(preloadNextStatue);
    };

    if (document.documentElement.getAttribute('data-intro-done') === 'true') {
      startIdlePreload();
    } else {
      window.addEventListener('intro:complete', startIdlePreload, { once: true });
    }

    return () => {
      preloadCancelled = true;
      cancelAnimationFrame(readyRaf);
      window.removeEventListener('intro:complete', startIdlePreload);
      if (idleHandle !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      }
      if (fallbackTimer !== null) {
        clearTimeout(fallbackTimer);
      }
      syncActiveStatueRef.current = null;
      unsub();
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onWindowMove);
      canvas.removeEventListener('click', onCanvasClick);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      statueGeo.dispose();
      statueMat.dispose();
      if (currentStatueTex) currentStatueTex.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      cardGeo.dispose();
      cards.forEach((c) => {
        c.mat.dispose();
        c.tex.dispose();
      });
      renderer.dispose();
    };
  }, [shouldMountGl]);

  return (
    <div className="relative flex w-full flex-col items-center">
      <div
        ref={stageRef}
        className="relative flex h-[340px] w-full items-center justify-center overflow-hidden sm:h-[440px] sm:overflow-visible lg:h-[540px]"
      >
        {/* Soft rose-gold ambient halo behind the statue (pure radial-gradient, zero blur-3xl) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[380px] w-[380px] sm:h-[580px] sm:w-[580px]"
          style={{
            background:
              'radial-gradient(circle, rgba(244, 168, 198, 0.32) 0%, rgba(229, 201, 149, 0.14) 38%, transparent 70%)',
          }}
        />

        {/* Seamless 3D curved glass cards & central sculpture (lazy-mounted on proximity) */}
        {shouldMountGl && (
          <canvas
            ref={canvasRef}
            aria-label={`${activeStatue.alt} surrounded by six curved 3D showcase cards`}
            className={`relative z-10 h-full w-full transform-gpu touch-pan-y transition-opacity duration-500 ${
              glReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>
    </div>
  );
}
