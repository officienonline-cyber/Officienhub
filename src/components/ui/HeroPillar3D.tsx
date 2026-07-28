import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useParallax } from '../../hooks/useParallax';
import { PillarMotif } from './PillarMotif';

// Procedural 3D Isometric Pillar Mesh
function IsometricPillarMesh({ mousePosition, isReducedMotion }: { mousePosition: { x: number; y: number }; isReducedMotion: boolean }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    if (!meshRef.current) return;

    if (!isReducedMotion) {
      // Idle slow rotation
      meshRef.current.rotation.y += delta * 0.4;

      // Mouse tilt (subtle +/- 6deg = ~0.1 rad)
      const targetRotationX = mousePosition.y * 0.15 + 0.35; // base isometric tilt ~20deg

      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotationX, 0.05);
      meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, -mousePosition.x * 0.1, 0.05);
    }
  });

  return (
    <group ref={meshRef} rotation={[0.4, 0.6, -0.1]}>
      {/* Central 3D Extruded Pillar Box */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[1.6, 3.2, 1.6]} />
        <meshStandardMaterial
          color="#1478D4"
          roughness={0.2}
          metalness={0.1}
          envMapIntensity={1}
        />
      </mesh>

      {/* Top Cap Highlight (Sky Blue) */}
      <mesh position={[0, 1.61, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.58, 1.58]} />
        <meshStandardMaterial
          color="#38BDF8"
          roughness={0.1}
          metalness={0.2}
          emissive="#38BDF8"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Subtle Inner Core Glow Line */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.64, 0.05, 1.64]} />
        <meshStandardMaterial
          color="#7DD3FC"
          emissive="#38BDF8"
          emissiveIntensity={0.8}
        />
      </mesh>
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
          <ambientLight intensity={1.2} />
          <directionalLight position={[5, 8, 5]} intensity={1.8} color="#FFFFFF" />
          <pointLight position={[-5, -2, -3]} intensity={1.5} color="#38BDF8" />
          <pointLight position={[3, 4, 2]} intensity={2.0} color="#1478D4" />

          <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
            <IsometricPillarMesh mousePosition={mousePosition} isReducedMotion={isReducedMotion} />
          </Float>
        </Canvas>
      </div>
    </div>
  );
};
