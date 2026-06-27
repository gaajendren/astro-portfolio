import { gsap } from '../motion/gsap-setup';
import { prefersReducedMotion } from '../motion/reduced-motion';

/**
 * One motion style for this section: a single coordinated entrance
 * timeline (no scroll trigger — it plays once on load), plus one
 * lightweight scroll-tied parallax on the background glow only.
 */
export function initHeroAnimation(): void {
  const logo = document.querySelector<HTMLElement>('[data-hero-logo]');
  const words = document.querySelectorAll<HTMLElement>('[data-hero-word]');
  const subtext = document.querySelector<HTMLElement>('[data-hero-subtext]');
  const cta = document.querySelector<HTMLElement>('[data-hero-cta]');
  const portrait = document.querySelector<HTMLElement>('[data-hero-portrait]');
  const glow = document.querySelector<HTMLElement>('[data-hero-glow]');

  if (prefersReducedMotion()) return;

  if (words.length > 0) {
    gsap.set(words, { yPercent: 110 });
  }
  if (subtext) gsap.set(subtext, { y: 20, autoAlpha: 0 });
  if (cta) gsap.set(cta, { scale: 0.95, autoAlpha: 0 });
  if (logo) gsap.set(logo, { autoAlpha: 0 });
  if (portrait) gsap.set(portrait, { autoAlpha: 0, scale: 1.05 });

  const tl = gsap.timeline({ delay: 0.1 });

  if (logo) tl.to(logo, { autoAlpha: 1, duration: 0.3 });
  if (portrait) tl.to(portrait, { autoAlpha: 1, scale: 1, duration: 0.7 }, 0.1);
  if (words.length > 0) {
    tl.to(words, { yPercent: 0, duration: 0.6, stagger: 0.08 }, 0.25);
  }
  if (subtext) tl.to(subtext, { y: 0, autoAlpha: 1, duration: 0.5 }, '-=0.25');
  if (cta) tl.to(cta, { scale: 1, autoAlpha: 1, duration: 0.35 }, '-=0.2');

  // Background shape: slow, small-distance scroll parallax — depth layer only, no other motion in this section.
  if (glow) {
    gsap.to(glow, {
      yPercent: 6,
      ease: 'none',
      scrollTrigger: {
        trigger: glow,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }
}
