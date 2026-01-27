'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin once
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Check if user prefers reduced motion
 */
const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Reusable scroll reveal animation hook
 * Animates element on scroll with fade + slide up
 */
export function useScrollReveal<T extends HTMLElement>(
  options: {
    duration?: number;
    delay?: number;
    y?: number;
    x?: number;
    stagger?: number;
    triggerStart?: string;
    once?: boolean;
  } = {},
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    // Skip animation if reduced motion is preferred
    if (prefersReducedMotion()) {
      if (ref.current) {
        gsap.set(ref.current, { opacity: 1, y: 0, x: 0 });
      }
      return;
    }

    const element = ref.current;
    if (!element) return;

    const {
      duration = 0.7,
      delay = 0,
      y = 24,
      x = 0,
      stagger = 0,
      triggerStart = 'top 80%',
      once = true,
    } = options;

    // Check if element has children to stagger
    const targets = stagger > 0 ? element.children : element;

    // Set initial state
    gsap.set(targets, {
      opacity: 0,
      y,
      x,
    });

    // Create scroll-triggered animation
    const animation = gsap.to(targets, {
      opacity: 1,
      y: 0,
      x: 0,
      duration,
      delay,
      stagger: stagger > 0 ? stagger : 0,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: element,
        start: triggerStart,
        once,
        toggleActions: 'play none none none',
      },
    });

    // Cleanup
    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === element) {
          trigger.kill();
        }
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}

/**
 * Hook for card grid animations with stagger
 */
export function useCardGridReveal<T extends HTMLElement>(
  staggerDelay: number = 0.08,
) {
  return useScrollReveal<T>({
    duration: 0.6,
    y: 20,
    stagger: staggerDelay,
    triggerStart: 'top 85%',
  });
}

/**
 * Hook for section fade-in animations
 */
export function useSectionReveal<T extends HTMLElement>() {
  return useScrollReveal<T>({
    duration: 0.8,
    y: 24,
    triggerStart: 'top 80%',
  });
}

/**
 * Hook for text heading animations
 */
export function useHeadingReveal<T extends HTMLElement>() {
  return useScrollReveal<T>({
    duration: 0.7,
    y: 16,
    triggerStart: 'top 85%',
  });
}
