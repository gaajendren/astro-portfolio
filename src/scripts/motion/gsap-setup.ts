import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

/**
 * Registers ScrollTrigger and applies the project-wide motion defaults once.
 * Idempotent — safe to call from every animation module's init function.
 */
export function setupGsap(): typeof gsap {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: 'power3.out', duration: 0.7 });
    registered = true;
  }
  return gsap;
}

export { gsap, ScrollTrigger };
