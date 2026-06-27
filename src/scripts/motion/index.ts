import { setupGsap } from './gsap-setup';
import { initLenis } from './lenis';
import { initHeroAnimation } from './hero';
import { initAboutAnimation } from './about';
import { initSkillsAnimation } from './skills';
import { initStatsAnimation } from './stats';
import { initExperienceAnimation } from './experience';
import { initSectionTitleAnimation } from './section-title';
import { initProjectsAnimation } from './projects';
import { initContactAnimation } from './contact';

export function initMotion(): void {
  setupGsap();
  initLenis();

  initHeroAnimation();
  initAboutAnimation();
  initSkillsAnimation();
  initStatsAnimation();
  initExperienceAnimation();
  initSectionTitleAnimation();
  initProjectsAnimation();
  initContactAnimation();
}
