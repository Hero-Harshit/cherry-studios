'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function SculptureMesh() {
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
    groupRef.current.rotation.y += dt * 0.25;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.current.y * 0.12,
      dt * 3
    );
  });

  const petals = Array.from({ length: 5 });

  return (
    <group ref={groupRef}>
      {/* Central glowing core */}
      <mesh>
        <icosahedronGeometry args={[0.32, 1]} />
        <meshStandardMaterial
          color="#ebcb63"
          emissive="#ebcb63"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>

      {/* 5 sculptural glass petals */}
      {petals.map((_, i) => {
        const angle = (i / 5) * Math.PI * 2;
        return (
          <group key={i} rotation={[0.35, angle, 0]}>
            <mesh position={[0, 0.52, 0.22]} rotation={[0.45, 0, 0]} scale={[0.48, 0.78, 0.16]}>
              <sphereGeometry args={[1, 24, 24]} />
              <meshPhysicalMaterial
                color="#f3a7c4"
                emissive="#e94f86"
                emissiveIntensity={0.22}
                transmission={0.65}
                transparent
                opacity={0.9}
                roughness={0.12}
                ior={1.45}
                thickness={0.5}
              />
            </mesh>
          </group>
        );
      })}

      {/* Gold orbital ring */}
      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[1.25, 0.02, 16, 72]} />
        <meshStandardMaterial
          color="#ebcb63"
          emissive="#ebcb63"
          emissiveIntensity={0.5}
          metalness={0.7}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

export function SakuraSculpture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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

  return (
    <div ref={containerRef} className="h-full w-full min-h-[260px]">
      {isVisible && (
        <Canvas
          frameloop={isVisible ? 'always' : 'demand'}
          dpr={[1, 1.25]}
          camera={{ position: [0, 0.2, 3.4], fov: 38 }}
          gl={{ alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.9} color="#ffe8f0" />
          <directionalLight position={[2, 4, 3]} intensity={1.4} color="#ffffff" />
          <pointLight position={[-2, -1, 2]} intensity={0.9} color="#e94f86" />
          <Suspense fallback={null}>
            <SculptureMesh />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}

