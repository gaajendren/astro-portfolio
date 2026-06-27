import { gsap } from '../motion/gsap-setup';
import { prefersReducedMotion } from '../motion/reduced-motion';

export function initSectionTitleAnimation(): void {
  if (prefersReducedMotion()) return;

  const titles = document.querySelectorAll<HTMLElement>('[data-title-reveal]');
  if (titles.length === 0) return;

  gsap.set(titles, { y: 20, autoAlpha: 0 });

  titles.forEach((title) => {
    gsap.to(title, {
      y: 0,
      autoAlpha: 1,
      duration: 0.6,
      scrollTrigger: {
        trigger: title,
        start: 'top 85%',
      },
    });
  });
}
