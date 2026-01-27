'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import {
  RoundedBox,
  Float,
  MeshDistortMaterial,
  Sphere,
  Environment,
} from '@react-three/drei';
import { useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

/**
 * Particle system for ambient background
 */
function Particles({ count = 100 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const random = (seed: number) => {
      const x = Math.sin(seed) * 10000;
      return x - Math.floor(x);
    };

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (random(i * 3) - 0.5) * 10;
      positions[i * 3 + 1] = (random(i * 3 + 1) - 0.5) * 10;
      positions[i * 3 + 2] = (random(i * 3 + 2) - 0.5) * 10;
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y = state.clock.getElapsedTime() * 0.05;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
          args={[particlesPosition, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#10b981"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

/**
 * Central sphere with gradient and distortion
 */
function CentralSphere() {
  const sphereRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!sphereRef.current) return;
    sphereRef.current.rotation.x =
      Math.sin(state.clock.getElapsedTime() * 0.3) * 0.2;
    sphereRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
  });

  return (
    <Sphere ref={sphereRef} args={[1.2, 64, 64]} position={[0, 0, -2]}>
      <MeshDistortMaterial
        color="#10b981"
        attach="material"
        distort={0.4}
        speed={1.5}
        roughness={0.2}
        metalness={0.8}
        transparent
        opacity={0.5}
      />
    </Sphere>
  );
}

/**
 * Individual floating document mesh with enhanced animation
 */
function FloatingDocument({
  position,
  rotation,
  scale,
  color,
  delay = 0,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  delay?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    // Add subtle wave motion
    meshRef.current.position.y =
      position[1] + Math.sin(state.clock.getElapsedTime() + delay) * 0.2;
    meshRef.current.rotation.z =
      Math.sin(state.clock.getElapsedTime() * 0.5 + delay) * 0.05;
  });

  useEffect(() => {
    if (!meshRef.current) return;

    // Initial entrance animation
    gsap.from(meshRef.current.scale, {
      x: 0,
      y: 0,
      z: 0,
      duration: 1 + delay * 0.2,
      ease: 'back.out(1.7)',
    });

    // Continuous rotation
    gsap.to(meshRef.current.rotation, {
      y: rotation[1] + Math.PI * 2,
      duration: 20 + delay * 2,
      ease: 'none',
      repeat: -1,
    });
  }, [position, rotation, delay]);

  return (
    <RoundedBox
      ref={meshRef}
      args={scale}
      radius={0.05}
      smoothness={4}
      position={position}
      rotation={rotation}
      castShadow={false}
      receiveShadow={false}
    >
      <meshStandardMaterial
        color={color}
        roughness={0.4}
        metalness={0.1}
        transparent
        opacity={0.85}
      />
    </RoundedBox>
  );
}

/**
 * Scene setup with lighting, particles, and effects
 */
function Scene() {
  return (
    <>
      {/* Environment lighting for realism */}
      <Environment preset="city" />

      {/* Ambient light */}
      <ambientLight intensity={0.4} />

      {/* Main directional light */}
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow={false} />

      {/* Accent lights */}
      <pointLight position={[-5, 0, 0]} intensity={0.5} color="#10b981" />
      <pointLight position={[5, 0, 0]} intensity={0.5} color="#06b6d4" />
      <spotLight
        position={[0, 5, 0]}
        angle={0.5}
        penumbra={1}
        intensity={0.5}
        color="#14b8a6"
      />

      {/* Particle background */}
      <Particles count={150} />

      {/* Central animated sphere */}
      <CentralSphere />

      {/* Floating documents - representing PDF files */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <FloatingDocument
          position={[-2, 0.5, 0]}
          rotation={[0.1, -0.3, 0.05]}
          scale={[1, 1.4, 0.05]}
          color="#10b981"
          delay={0}
        />
      </Float>

      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
        <FloatingDocument
          position={[2, -0.3, 0.5]}
          rotation={[-0.05, 0.2, -0.02]}
          scale={[1.1, 1.5, 0.05]}
          color="#14b8a6"
          delay={0.5}
        />
      </Float>

      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
        <FloatingDocument
          position={[1.5, 1, -0.5]}
          rotation={[0.08, 0.4, -0.03]}
          scale={[0.95, 1.35, 0.05]}
          color="#06b6d4"
          delay={1}
        />
      </Float>

      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={0.7}>
        <FloatingDocument
          position={[-1.5, -1, 0.3]}
          rotation={[-0.1, -0.15, 0.04]}
          scale={[1, 1.3, 0.05]}
          color="#059669"
          delay={1.5}
        />
      </Float>

      <Float speed={2.2} rotationIntensity={0.5} floatIntensity={0.5}>
        <FloatingDocument
          position={[0, 1.5, 1]}
          rotation={[0.06, 0.5, 0.02]}
          scale={[0.9, 1.25, 0.05]}
          color="#0d9488"
          delay={2}
        />
      </Float>
    </>
  );
}

/**
 * Main 3D Canvas Component
 * - Lazy loaded via dynamic import
 * - Performance optimized
 * - No user interaction
 */
export function Hero3DScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{
          position: [0, 0, 6],
          fov: 50,
        }}
        dpr={[1, 2]}
        frameloop="always"
        shadows={false}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        style={{
          background: 'transparent',
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
