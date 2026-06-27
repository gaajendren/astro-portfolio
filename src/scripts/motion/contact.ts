import { gsap } from '../motion/gsap-setup';
import { prefersReducedMotion } from '../motion/reduced-motion';

export function initContactAnimation(): void {
  const section = document.querySelector<HTMLElement>('[data-contact-bg]');
  if (!section) return;

  if (prefersReducedMotion()) return;

  const headline = section.querySelector<HTMLElement>('[data-contact-headline]');
  const cta = section.querySelector<HTMLElement>('[data-contact-cta]');
  const gradient = section.querySelector<HTMLElement>('[data-contact-gradient]');

  if (gradient) {
    gsap.set(gradient, {
      backgroundImage: 'linear-gradient(120deg, rgba(45,212,191,0.18), rgba(96,165,250,0.12), rgba(45,212,191,0.18))',
      backgroundSize: '200% 200%',
      autoAlpha: 1,
    });
    gsap.to(gradient, {
      backgroundPosition: '100% 50%',
      duration: 14,
      ease: 'none',
      repeat: -1,
      yoyo: true,
    });
  }

  if (headline) gsap.set(headline, { y: 24, autoAlpha: 0 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 70%',
    },
  });

  if (headline) tl.to(headline, { y: 0, autoAlpha: 1, duration: 0.7 });

  // One pulse, 1.2s after the headline finishes revealing — never repeats.
  if (cta) {
    tl.to(
      cta,
      { scale: 1.08, duration: 0.25, ease: 'power2.out' },
      headline ? '+=1.2' : 1.2,
    ).to(cta, { scale: 1, duration: 0.3, ease: 'power2.inOut' });
  }
}
