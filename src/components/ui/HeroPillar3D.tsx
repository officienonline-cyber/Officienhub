import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useParallax } from '../../hooks/useParallax';
import { PillarMotif } from './PillarMotif';

// Top Box Component with Logo Texture on 4 Vertical Sides
function TopBoxWithLogos({ logoUrl }: { logoUrl: string }) {
  const logoTexture = useTexture(logoUrl);
  logoTexture.colorSpace = THREE.SRGBColorSpace;

  return (
    <group position={[0, 0.9, 0]}>
      {/* Top Box Solid Mesh */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <meshStandardMaterial
          color="#0B2545"
          roughness={0.15}
          metalness={0.2}
        />
      </mesh>

      {/* Top Cap Highlight (Sky Blue) */}
      <mesh position={[0, 0.805, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.58, 1.58]} />
        <meshStandardMaterial
          color="#38BDF8"
          roughness={0.1}
          metalness={0.2}
          emissive="#38BDF8"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Logo Plane on Front Side */}
      <mesh position={[0, 0, 0.805]}>
        <planeGeometry args={[1.35, 1.35]} />
        <meshStandardMaterial map={logoTexture} transparent roughness={0.1} />
      </mesh>

      {/* Logo Plane on Back Side */}
      <mesh position={[0, 0, -0.805]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.35, 1.35]} />
        <meshStandardMaterial map={logoTexture} transparent roughness={0.1} />
      </mesh>

      {/* Logo Plane on Right Side */}
      <mesh position={[0.805, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.35, 1.35]} />
        <meshStandardMaterial map={logoTexture} transparent roughness={0.1} />
      </mesh>

      {/* Logo Plane on Left Side */}
      <mesh position={[-0.805, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.35, 1.35]} />
        <meshStandardMaterial map={logoTexture} transparent roughness={0.1} />
      </mesh>
    </group>
  );
}

// Fallback Top Box when Texture is loading
function TopBoxFallback() {
  return (
    <group position={[0, 0.9, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <meshStandardMaterial color="#1478D4" roughness={0.2} metalness={0.1} />
      </mesh>
    </group>
  );
}

// Procedural 3D Floating Dual Box Scene
function FloatingPillarScene({ mousePosition, isReducedMotion }: { mousePosition: { x: number; y: number }; isReducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const topRef = useRef<THREE.Group>(null);
  const bottomRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (!isReducedMotion) {
      // Main 3D group smooth rotation around Y axis
      groupRef.current.rotation.y += delta * 0.45;

      // Mouse tilt (subtle +/- 6deg = ~0.1 rad)
      const targetRotationX = mousePosition.y * 0.15 + 0.35; // base isometric tilt ~20deg
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.05);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -mousePosition.x * 0.1, 0.05);

      // Subtle independent bobbing float between top and bottom boxes
      const time = state.clock.elapsedTime;
      if (topRef.current) {
        topRef.current.position.y = 0.95 + Math.sin(time * 1.8) * 0.04;
      }
      if (bottomRef.current) {
        bottomRef.current.position.y = -0.95 - Math.sin(time * 1.8) * 0.04;
      }
    }
  });

  return (
    <group ref={groupRef} rotation={[0.4, 0.6, -0.1]}>
      
      {/* TOP BOX (First Box with Officien Hub Logo on 4 sides) */}
      <group ref={topRef}>
        <Suspense fallback={<TopBoxFallback />}>
          <TopBoxWithLogos logoUrl="/android-chrome-192x192.png" />
        </Suspense>
      </group>

      {/* MIDDLE GLOWING SEPARATOR RING */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.68, 0.06, 1.68]} />
        <meshStandardMaterial
          color="#7DD3FC"
          emissive="#38BDF8"
          emissiveIntensity={1.0}
        />
      </mesh>

      {/* BOTTOM BOX (Second Floating Box) */}
      <group ref={bottomRef} position={[0, -0.95, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.6, 1.6, 1.6]} />
          <meshStandardMaterial
            color="#1478D4"
            roughness={0.15}
            metalness={0.2}
          />
        </mesh>

        {/* Bottom Cap Accent */}
        <mesh position={[0, -0.805, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.58, 1.58]} />
          <meshStandardMaterial
            color="#0B2545"
            roughness={0.2}
          />
        </mesh>
      </group>

    </group>
  );
}

export const HeroPillar3D: React.FC = () => {
  const { mousePosition, isReducedMotion } = useParallax();
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setHasWebGL(false);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  if (!hasWebGL || isReducedMotion) {
    return (
      <div className="relative w-full aspect-square max-w-[420px] mx-auto flex items-center justify-center">
        {/* Soft Radial Blue Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#38BDF8]/20 via-[#1478D4]/15 to-transparent rounded-full blur-3xl" />
        <div className="relative z-10 p-8 transform hover:scale-105 transition-transform duration-500">
          <PillarMotif size={220} color="#1478D4" topColor="#38BDF8" sideColor="#0B2545" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-square max-w-[460px] mx-auto flex items-center justify-center">
      {/* Soft radial blue background glow */}
      <div className="absolute inset-4 bg-gradient-to-tr from-[#38BDF8]/25 via-[#1478D4]/20 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* R3F Canvas */}
      <div className="w-full h-full relative z-10">
        <Canvas
          camera={{ position: [0, 0, 7.5], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={1.4} />
          <directionalLight position={[5, 8, 5]} intensity={2.0} color="#FFFFFF" />
          <pointLight position={[-5, -2, -3]} intensity={1.5} color="#38BDF8" />
          <pointLight position={[3, 4, 2]} intensity={2.2} color="#1478D4" />

          <Float speed={2.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <FloatingPillarScene mousePosition={mousePosition} isReducedMotion={isReducedMotion} />
          </Float>
        </Canvas>
      </div>
    </div>
  );
};
