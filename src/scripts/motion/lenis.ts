import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap-setup';
import { prefersReducedMotion } from './reduced-motion';

let lenis: Lenis | null = null;

/**
 * Initializes Lenis and drives it from the GSAP ticker instead of its own
 * rAF loop, so ScrollTrigger and the smoothed scroll position never drift
 * apart. Skipped entirely under prefers-reduced-motion, in which case
 * ScrollTrigger just reads native scroll — everything still works, it's
 * simply not smoothed.
 */
export function initLenis(): Lenis | null {
  if (prefersReducedMotion()) return null;

  lenis = new Lenis({
    lerp: 0.1,
    wheelMultiplier: 1,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

export function getLenis(): Lenis | null {
  return lenis;
}
