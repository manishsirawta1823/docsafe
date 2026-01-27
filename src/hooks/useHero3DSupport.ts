'use client';

import { useState, useEffect } from 'react';

interface Hero3DSupportResult {
  shouldRender3D: boolean;
  isLoading: boolean;
}

/**
 * Hook to determine if 3D scene should be rendered
 * Checks: screen size, performance preference, WebGL support
 */
export function useHero3DSupport(): Hero3DSupportResult {
  const [shouldRender3D, setShouldRender3D] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkSupport = () => {
      // Check 1: Screen width (mobile = no 3D)
      const isDesktop = window.innerWidth >= 1024;

      // Check 2: Prefers reduced motion
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      // Check 3: WebGL support
      const canvas = document.createElement('canvas');
      const hasWebGL = !!(
        canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      );

      // Check 4: Performance hint (low-end device detection)
      const hasLowPerformance = navigator.hardwareConcurrency
        ? navigator.hardwareConcurrency <= 2
        : false;

      // Render 3D only if:
      // - Desktop screen
      // - WebGL supported
      // - No reduced motion preference
      // - Not a very low-end device
      const should3D =
        isDesktop && hasWebGL && !prefersReducedMotion && !hasLowPerformance;

      setShouldRender3D(should3D);
      setIsLoading(false);
    };

    // Run check after a small delay to ensure DOM is ready
    const timer = setTimeout(checkSupport, 100);

    // Listen for resize (in case user resizes browser)
    window.addEventListener('resize', checkSupport);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkSupport);
    };
  }, []);

  return { shouldRender3D, isLoading };
}
