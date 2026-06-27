/**
 * Toggles the profile-image / mail-icon nav state once the page scrolls
 * past a fixed offset. The original listener ran this synchronously on
 * every scroll event (plus a leftover console.log) — this batches it to
 * once per animation frame via requestAnimationFrame, which is the
 * standard fix for scroll-jank from class-toggling work.
 */
export function initNavScrollEffect(): void {
  const profileImage = document.getElementById('profile_image');
  const containerMail = document.getElementById('container_mail');
  const boxMail = document.getElementById('box_mail');

  if (!profileImage || !containerMail || !boxMail) return;

  const SCROLL_THRESHOLD = 80;
  let ticking = false;

  const applyState = (scrolled: boolean): void => {
    profileImage.classList.toggle('opacity-0', scrolled);
    profileImage.classList.toggle('pointer-events-none', scrolled);
    containerMail.classList.toggle('mr-8', scrolled);
    containerMail.classList.toggle('self-start', scrolled);
    boxMail.classList.toggle('invisible', !scrolled);
  };

  const onScroll = (): void => {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      applyState(window.scrollY > SCROLL_THRESHOLD);
      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
}
