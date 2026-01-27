'use client';

import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ExperienceContent from './ExperienceContent';
import ExperienceFallback from './ExperienceFallback';

// Register GSAP ScrollTrigger
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ExperienceScene() {
  const [show3D] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const hasReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isLowPower = navigator.hardwareConcurrency
      ? navigator.hardwareConcurrency < 4
      : false;
    return !isMobile && !hasReducedMotion && !isLowPower;
  });

  if (!show3D) {
    return <ExperienceFallback />;
  }

  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />

        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} />
        <pointLight position={[-5, 3, -5]} intensity={0.4} color="#3b82f6" />

        {/* Environment */}
        <Environment preset="city" />

        {/* Main Content */}
        <ExperienceContent />
      </Canvas>
    </div>
  );
}
