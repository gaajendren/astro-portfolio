import { gsap } from '../motion/gsap-setup';
import { prefersReducedMotion } from '../motion/reduced-motion';

export function initSkillsAnimation(): void {
  if (prefersReducedMotion()) return;

  const panel = document.querySelector<HTMLElement>('[data-skills-panel]');
  const chips = document.querySelectorAll<HTMLElement>('[data-skill-chip]');
  if (!panel || chips.length === 0) return;

  gsap.set(chips, { y: 20, autoAlpha: 0 });

  gsap.to(chips, {
    y: 0,
    autoAlpha: 1,
    duration: 0.5,
    stagger: 0.04,
    scrollTrigger: {
      trigger: panel,
      start: 'top 80%',
    },
  });
}
