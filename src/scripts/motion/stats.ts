import { gsap } from '../motion/gsap-setup';
import { prefersReducedMotion } from '../motion/reduced-motion';

export function initStatsAnimation(): void {
  const row = document.querySelector<HTMLElement>('[data-stats-row]');
  if (!row) return;

  if (prefersReducedMotion()) {
    // Still show the final values — just skip the count-up itself.
    document.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
      el.textContent = el.dataset.target ?? el.textContent;
    });
    return;
  }

  const images = document.querySelectorAll<HTMLElement>('[data-stats-image]');
  const underline = document.querySelector<HTMLElement>('[data-underline]');
  const counters = document.querySelectorAll<HTMLElement>('[data-counter]');

  if (images.length > 0) gsap.set(images, { scale: 0.92, autoAlpha: 0 });
  if (underline) gsap.set(underline, { width: 0 });

  const trigger = { trigger: row, start: 'top 85%' };

  if (images.length > 0) {
    gsap.to(images, { scale: 1, autoAlpha: 1, duration: 0.5, stagger: 0.08, scrollTrigger: trigger });
  }

  if (underline) {
    gsap.to(underline, { width: '100%', duration: 0.6, scrollTrigger: trigger });
  }

  counters.forEach((counter) => {
    const targetRaw = counter.dataset.target ?? '0';
    const target = Number.parseFloat(targetRaw);
    const isDecimal = targetRaw.includes('.');
    const decimals = isDecimal ? targetRaw.split('.')[1]?.length ?? 0 : 0;

    const proxy = { value: 0 };
    gsap.to(proxy, {
      value: target,
      duration: 1.1,
      ease: 'power1.out',
      scrollTrigger: trigger,
      onUpdate() {
        counter.textContent = decimals > 0 ? proxy.value.toFixed(decimals) : Math.round(proxy.value).toString();
      },
    });
  });
}
