import { gsap } from '../motion/gsap-setup';
import { prefersReducedMotion } from '../motion/reduced-motion';

export function initAboutAnimation(): void {
  if (prefersReducedMotion()) return;

  const card = document.querySelector<HTMLElement>('[data-about-card]');
  const glow = document.querySelector<HTMLElement>('[data-about-glow]');
  const text = document.querySelector<HTMLElement>('[data-about-text]');

  if (!card) return;

  if (glow) gsap.set(glow, { scale: 1.05, autoAlpha: 0 });
  if (text) gsap.set(text, { x: -30, autoAlpha: 0 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: card,
      start: 'top 80%',
    },
  });

  if (glow) tl.to(glow, { scale: 1, autoAlpha: 1, duration: 0.7 });
  if (text) tl.to(text, { x: 0, autoAlpha: 1, duration: 0.6 }, glow ? '-=0.45' : 0);
}
