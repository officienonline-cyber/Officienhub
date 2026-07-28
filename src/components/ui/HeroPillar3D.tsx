import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, useTexture, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useParallax } from '../../hooks/useParallax';
import { PillarMotif } from './PillarMotif';

// Reusable 3D Box Component with Officien Hub Logo Texture on 4 Vertical Sides & Optional Top Plate Text
function TexturedBoxWithLogos({
  position,
  logoUrl,
  boxColor = '#0B2545',
  capColor = '#38BDF8',
  capPosition = 'top',
  topText,
}: {
  position: [number, number, number];
  logoUrl: string;
  boxColor?: string;
  capColor?: string;
  capPosition?: 'top' | 'bottom';
  topText?: string;
}) {
  const logoTexture = useTexture(logoUrl);
  logoTexture.colorSpace = THREE.SRGBColorSpace;

  return (
    <group position={position}>
      {/* Solid Box Mesh */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <meshStandardMaterial
          color={boxColor}
          roughness={0.15}
          metalness={0.2}
        />
      </mesh>

      {/* Cap Highlight (Top or Bottom Plate) */}
      <mesh
        position={[0, capPosition === 'top' ? 0.805 : -0.805, 0]}
        rotation={[capPosition === 'top' ? -Math.PI / 2 : Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[1.58, 1.58]} />
        <meshStandardMaterial
          color={capColor}
          roughness={0.1}
          metalness={0.2}
          emissive={capColor}
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Top Plate Text ("Work smart. Grow together.") */}
      {topText && (
        <Text
          position={[0, 0.81, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={0.14}
          color="#0B2545"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.4}
          textAlign="center"
          lineHeight={1.3}
          letterSpacing={-0.02}
          fontWeight={700}
        >
          {topText}
        </Text>
      )}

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

// Fallback Box when Texture is loading
function BoxFallback({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.1} />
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
      
      {/* TOP BOX (First Floating Box with Logo on 4 sides & Tagline on Top Plate) */}
      <group ref={topRef}>
        <Suspense fallback={<BoxFallback position={[0, 0.9, 0]} color="#0B2545" />}>
          <TexturedBoxWithLogos
            position={[0, 0.9, 0]}
            logoUrl="/android-chrome-192x192.png"
            boxColor="#0B2545"
            capColor="#38BDF8"
            capPosition="top"
            topText={`Work smart.\nGrow together.`}
          />
        </Suspense>
      </group>

      {/* MIDDLE GLOWING SEPARATOR PLATE WITH TAGLINE TEXT */}
      <group position={[0, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.72, 0.18, 1.72]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#1478D4"
            emissiveIntensity={0.5}
            roughness={0.1}
            metalness={0.2}
          />
        </mesh>

        {/* Text on Front Side of Middle Plate */}
        <Text
          position={[0, 0, 0.865]}
          fontSize={0.075}
          color="#0B2545"
          anchorX="center"
          anchorY="middle"
          fontWeight={700}
          letterSpacing={0.02}
        >
          Work smart. Grow together.
        </Text>

        {/* Text on Back Side of Middle Plate */}
        <Text
          position={[0, 0, -0.865]}
          rotation={[0, Math.PI, 0]}
          fontSize={0.075}
          color="#0B2545"
          anchorX="center"
          anchorY="middle"
          fontWeight={700}
          letterSpacing={0.02}
        >
          Work smart. Grow together.
        </Text>

        {/* Text on Right Side of Middle Plate */}
        <Text
          position={[0.865, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          fontSize={0.075}
          color="#0B2545"
          anchorX="center"
          anchorY="middle"
          fontWeight={700}
          letterSpacing={0.02}
        >
          Work smart. Grow together.
        </Text>

        {/* Text on Left Side of Middle Plate */}
        <Text
          position={[-0.865, 0, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          fontSize={0.075}
          color="#0B2545"
          anchorX="center"
          anchorY="middle"
          fontWeight={700}
          letterSpacing={0.02}
        >
          Work smart. Grow together.
        </Text>
      </group>

      {/* BOTTOM BOX (Second Floating Box with Logo on 4 sides) */}
      <group ref={bottomRef}>
        <Suspense fallback={<BoxFallback position={[0, -0.95, 0]} color="#1478D4" />}>
          <TexturedBoxWithLogos
            position={[0, -0.95, 0]}
            logoUrl="/android-chrome-192x192.png"
            boxColor="#1478D4"
            capColor="#38BDF8"
            capPosition="bottom"
          />
        </Suspense>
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
