import { gsap } from '../motion/gsap-setup';
import { prefersReducedMotion } from '../motion/reduced-motion';

const MAX_TILT_DEG = 2;

export function initProjectsAnimation(): void {
  const cards = document.querySelectorAll<HTMLElement>('[data-project-card]');
  if (cards.length === 0) return;

  if (prefersReducedMotion()) return;

  // Entrance: slide up 40px, staggered.
  gsap.set(cards, { y: 40, autoAlpha: 0 });
  cards.forEach((card, index) => {
    gsap.to(card, {
      y: 0,
      autoAlpha: 1,
      duration: 0.7,
      delay: index * 0.12,
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
      },
    });
  });

  // Hover: subtle tilt on the card, gentle scale on the image — one card at a time, capped angle.
  cards.forEach((card) => {
    const tiltTarget = card.querySelector<HTMLElement>('[data-project-tilt]');
    const image = card.querySelector<HTMLElement>('[data-project-image]');
    if (!tiltTarget) return;

    const rotateX = gsap.quickTo(tiltTarget, 'rotateX', { duration: 0.4, ease: 'power3.out' });
    const rotateY = gsap.quickTo(tiltTarget, 'rotateY', { duration: 0.4, ease: 'power3.out' });
    const scaleImage = image ? gsap.quickTo(image, 'scale', { duration: 0.4, ease: 'power3.out' }) : null;

    gsap.set(tiltTarget, { transformPerspective: 800 });

    card.addEventListener('mousemove', (event) => {
      const rect = tiltTarget.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      rotateY(px * MAX_TILT_DEG * 2);
      rotateX(-py * MAX_TILT_DEG * 2);
    });

    card.addEventListener('mouseenter', () => scaleImage?.(1.03));

    card.addEventListener('mouseleave', () => {
      rotateX(0);
      rotateY(0);
      scaleImage?.(1);
    });
  });
}
