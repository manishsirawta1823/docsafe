'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Check if user prefers reduced motion
 */
const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Adds subtle hover lift effect to cards/buttons
 * Respects reduced motion preference
 */
export function useHoverLift<T extends HTMLElement>(liftAmount: number = -4) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    const handleMouseEnter = () => {
      gsap.to(element, {
        y: liftAmount,
        duration: 0.2,
        ease: 'power1.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(element, {
        y: 0,
        duration: 0.2,
        ease: 'power1.inOut',
      });
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [liftAmount]);

  return ref;
}
