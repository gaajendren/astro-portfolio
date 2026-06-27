/** True if the visitor has asked the OS for reduced motion — every animation module checks this before doing anything. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
