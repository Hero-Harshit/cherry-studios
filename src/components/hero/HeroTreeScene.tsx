'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ProceduralCherryTree } from './ProceduralCherryTree';
import { ReflectiveWater } from './ReflectiveWater';
import { GlassPlinth } from './GlassPlinth';
import { MossRockCluster } from './MossRockCluster';
import { BranchPetalBurst, BurstEvent } from './BranchPetalBurst';

function SceneRig({
  onBranchHover,
  burst,
}: {
  onBranchHover: (pos: [number, number, number]) => void;
  burst: BurstEvent | null;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const targetRotY = pointer.current.x * 0.09;
    const targetRotX = pointer.current.y * 0.04;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, dt * 3);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, dt * 3);
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      <ProceduralCherryTree onBranchHover={onBranchHover} />
      <GlassPlinth />
      <MossRockCluster />
      <ReflectiveWater />
      <BranchPetalBurst burst={burst} />
    </group>
  );
}

export function HeroTreeScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [burst, setBurst] = useState<BurstEvent | null>(null);
  const burstId = useRef(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleBranchHover = (position: [number, number, number]) => {
    burstId.current += 1;
    setBurst({ id: burstId.current, position });
  };

  return (
    <div ref={containerRef} className="relative h-full w-full min-h-[340px] md:min-h-[480px]">
      {isVisible && (
        <Canvas
          frameloop={isVisible ? 'always' : 'demand'}
          dpr={[1, 1.25]}
          camera={{ position: [0, 0.45, 4.2], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={1.15} color="#fff2f7" />
          <directionalLight position={[3, 5, 4]} intensity={1.35} color="#fff8e8" />
          <pointLight position={[-2.5, 1.5, 2]} intensity={0.8} color="#f3a7c4" />
          <Suspense fallback={null}>
            <SceneRig onBranchHover={handleBranchHover} burst={burst} />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}

