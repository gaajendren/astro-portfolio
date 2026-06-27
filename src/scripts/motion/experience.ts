import { gsap } from '../motion/gsap-setup';
import { prefersReducedMotion } from '../motion/reduced-motion';

export function initExperienceAnimation(): void {
  if (prefersReducedMotion()) return;

  const cards = document.querySelectorAll<HTMLElement>('[data-exp-card]');
  if (cards.length === 0) return;

  gsap.set(cards, { y: 24, autoAlpha: 0 });

  cards.forEach((card, index) => {
    gsap.to(card, {
      y: 0,
      autoAlpha: 1,
      duration: 0.6,
      delay: index * 0.08,
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
      },
    });
  });
}
