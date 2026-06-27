import 'flowbite';
import { initNavScrollEffect } from './nav-scroll';
import { initSkillDrawer } from './skill-drawer';
import { initClipboardCopy } from './clipboard';
import { initMotion } from './motion';

function init(): void {
  initNavScrollEffect();
  initSkillDrawer();
  initClipboardCopy();
  initMotion();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
