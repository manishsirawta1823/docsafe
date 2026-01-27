'use client';

import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Sphere, Torus } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Seeded random for consistent results
const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

// Document component
function Document() {
  const groupRef = useRef<THREE.Group>(null);
  const documentRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (!groupRef.current || !documentRef.current) return;

    const tl = gsap.timeline();

    // Scene 1: Upload - Document enters and floats
    tl.fromTo(
      groupRef.current.position,
      { y: -10, z: 5 },
      {
        y: 0,
        z: 0,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#scene-upload',
          start: 'top top',
          end: 'bottom center',
          scrub: 1,
        },
      },
    );

    tl.to(groupRef.current.rotation, {
      y: Math.PI * 0.2,
      duration: 1,
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: '#scene-upload',
        start: 'center center',
        end: 'bottom center',
        scrub: 1,
      },
    });

    // Scene 2: Processing - Document moves into system
    gsap.to(groupRef.current.position, {
      x: -2,
      y: 0,
      z: -2,
      duration: 1,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#scene-processing',
        start: 'top center',
        end: 'center center',
        scrub: 1,
      },
    });

    gsap.to(groupRef.current.rotation, {
      x: Math.PI * 0.1,
      y: Math.PI * 0.5,
      duration: 1,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#scene-processing',
        start: 'top center',
        end: 'center center',
        scrub: 1,
      },
    });

    // Scene 3: Download - Document exits
    gsap.to(groupRef.current.position, {
      x: 2,
      y: 0,
      z: 1,
      duration: 1,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#scene-download',
        start: 'top center',
        end: 'center center',
        scrub: 1,
      },
    });

    gsap.to(groupRef.current.rotation, {
      x: 0,
      y: Math.PI * 0.8,
      z: Math.PI * 0.1,
      duration: 1,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#scene-download',
        start: 'top center',
        end: 'center center',
        scrub: 1,
      },
    });

    // Scene 4: Delete - Document fades away
    gsap.to(groupRef.current.scale, {
      x: 0.1,
      y: 0.1,
      z: 0.1,
      duration: 1,
      ease: 'power2.in',
      scrollTrigger: {
        trigger: '#scene-delete',
        start: 'top center',
        end: 'center center',
        scrub: 1,
      },
    });

    gsap.to(groupRef.current.position, {
      y: 5,
      duration: 1,
      ease: 'power2.in',
      scrollTrigger: {
        trigger: '#scene-delete',
        start: 'top center',
        end: 'center center',
        scrub: 1,
      },
    });

    if (documentRef.current.material instanceof THREE.MeshStandardMaterial) {
      gsap.to(documentRef.current.material, {
        opacity: 0,
        duration: 1,
        ease: 'power2.in',
        scrollTrigger: {
          trigger: '#scene-delete',
          start: 'top center',
          end: 'center center',
          scrub: 1,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Gentle floating animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y +=
        Math.sin(state.clock.elapsedTime * 0.5) * 0.003;
    }
  });

  return (
    <group ref={groupRef}>
      <RoundedBox
        ref={documentRef}
        args={[2, 2.8, 0.1]}
        radius={0.05}
        smoothness={4}
      >
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.2}
          metalness={0.1}
          transparent
          opacity={1}
        />
      </RoundedBox>

      {/* Paper lines */}
      {[0, 1, 2, 3].map((i) => (
        <RoundedBox
          key={i}
          args={[1.4, 0.08, 0.02]}
          radius={0.02}
          position={[0, 0.8 - i * 0.4, 0.06]}
        >
          <meshStandardMaterial color="#3b82f6" roughness={0.3} />
        </RoundedBox>
      ))}
    </group>
  );
}

// Shield/Lock component for Scene 2
function Shield() {
  const shieldRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (!shieldRef.current) return;

    // Appear during processing scene
    gsap.fromTo(
      shieldRef.current.scale,
      { x: 0, y: 0, z: 0 },
      {
        x: 1,
        y: 1,
        z: 1,
        duration: 0.8,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '#scene-processing',
          start: 'top center',
          end: 'center center',
          scrub: 1,
        },
      },
    );

    // Disappear after processing
    gsap.to(shieldRef.current.scale, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.6,
      ease: 'power2.in',
      scrollTrigger: {
        trigger: '#scene-download',
        start: 'top center',
        end: 'center center',
        scrub: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Gentle rotation
  useFrame((state) => {
    if (shieldRef.current) {
      shieldRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <group ref={shieldRef} position={[0, 0, -3]}>
      {/* Shield shape */}
      <Sphere args={[0.8, 32, 32]} scale={[1, 1.2, 0.3]}>
        <meshStandardMaterial
          color="#3b82f6"
          transparent
          opacity={0.3}
          roughness={0.1}
          metalness={0.8}
        />
      </Sphere>

      {/* Lock icon */}
      <RoundedBox args={[0.3, 0.4, 0.2]} radius={0.05} position={[0, -0.1, 0]}>
        <meshStandardMaterial color="#60a5fa" roughness={0.2} />
      </RoundedBox>

      <Torus
        args={[0.2, 0.08, 16, 32, Math.PI]}
        rotation={[0, 0, 0]}
        position={[0, 0.15, 0]}
      >
        <meshStandardMaterial color="#60a5fa" roughness={0.2} />
      </Torus>
    </group>
  );
}

// Download arrow for Scene 3
function DownloadArrow() {
  const arrowRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (!arrowRef.current) return;

    // Appear during download scene
    gsap.fromTo(
      arrowRef.current.position,
      { y: 5 },
      {
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#scene-download',
          start: 'top center',
          end: 'center center',
          scrub: 1,
        },
      },
    );

    // Disappear in delete scene
    gsap.to(arrowRef.current.position, {
      y: -5,
      duration: 0.8,
      ease: 'power2.in',
      scrollTrigger: {
        trigger: '#scene-delete',
        start: 'top center',
        end: 'center center',
        scrub: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <group ref={arrowRef} position={[4, 0, 0]}>
      {/* Arrow shaft */}
      <RoundedBox args={[0.15, 1.5, 0.15]} radius={0.05}>
        <meshStandardMaterial color="#10b981" roughness={0.2} />
      </RoundedBox>

      {/* Arrow head */}
      <mesh position={[0, -1, 0]} rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.3, 0.5, 6]} />
        <meshStandardMaterial color="#10b981" roughness={0.2} />
      </mesh>
    </group>
  );
}

// Timer/Delete indicator for Scene 4
function DeleteTimer() {
  const timerRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  useEffect(() => {
    if (!timerRef.current) return;

    // Appear during delete scene
    gsap.fromTo(
      timerRef.current.scale,
      { x: 0, y: 0, z: 0 },
      {
        x: 1,
        y: 1,
        z: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#scene-delete',
          start: 'top center',
          end: 'center center',
          scrub: 1,
        },
      },
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Rotation animation
  useFrame((state) => {
    if (timerRef.current) {
      timerRef.current.rotation.z = -state.clock.elapsedTime * 0.5;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  // Create particles for dissolve effect
  const particlesCount = 50;
  const positions = new Float32Array(particlesCount * 3);

  for (let i = 0; i < particlesCount; i++) {
    const angle = seededRandom(i * 100) * Math.PI * 2;
    const radius = 1 + seededRandom(i * 200) * 2;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = (seededRandom(i * 300) - 0.5) * 3;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }

  return (
    <group position={[0, 0, 0]}>
      <group ref={timerRef}>
        {/* Timer circle */}
        <Torus args={[1, 0.08, 16, 64]}>
          <meshStandardMaterial color="#ef4444" roughness={0.2} />
        </Torus>

        {/* Timer hand */}
        <RoundedBox
          args={[0.08, 0.8, 0.08]}
          radius={0.02}
          position={[0, 0.4, 0]}
        >
          <meshStandardMaterial color="#ef4444" roughness={0.2} />
        </RoundedBox>
      </group>

      {/* Dissolve particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlesCount}
            array={positions}
            itemSize={3}
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          color="#ef4444"
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

// Main content component
export default function ExperienceContent() {
  return (
    <>
      <Document />
      <Shield />
      <DownloadArrow />
      <DeleteTimer />
    </>
  );
}
