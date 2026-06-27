interface DrawerElements {
  overlay: HTMLElement;
  drawer: HTMLElement;
  title: HTMLElement;
  tags: HTMLElement;
  closeButton: HTMLElement;
  handle: HTMLElement;
}

const SNAP_HALF_VH = 50; // default mobile sheet height
const SNAP_FULL_VH = 92; // expanded mobile sheet height
const DRAG_SNAP_DELTA_PX = 40;
const CLOSE_BELOW_PCT = 30;
const MOBILE_BREAKPOINT_PX = 768;

export class SkillDrawer {
  private readonly el: DrawerElements;
  private currentSnapVh = SNAP_HALF_VH;
  private dragging = false;
  private dragStartY = 0;
  private dragStartHeightPx = 0;

  constructor(el: DrawerElements) {
    this.el = el;
    this.bindTriggers();
    this.bindDismiss();
    this.bindDrag();
  }

  /** Wires up every element carrying `data-skill-trigger` to open the drawer with its own dataset. */
  private bindTriggers(): void {
    const triggers = document.querySelectorAll<HTMLElement>('[data-skill-trigger]');
    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => this.open(trigger));
    });
  }

  private bindDismiss(): void {
    this.el.overlay.addEventListener('click', (event) => {
      if (event.target === this.el.overlay) this.close();
    });
    this.el.closeButton.addEventListener('click', () => this.close());
  }

  private isMobile(): boolean {
    return window.innerWidth < MOBILE_BREAKPOINT_PX;
  }

  open(trigger: HTMLElement): void {
    const { label, color, tech } = trigger.dataset;
    if (!label || !color) return;

    this.el.title.textContent = label;
    this.el.title.style.color = color;
    this.el.handle.style.backgroundColor = color;

    this.el.tags.innerHTML = '';
    const techList = tech ? tech.split(',').filter(Boolean) : [];
    for (const item of techList) {
      const tag = document.createElement('span');
      tag.textContent = item;
      tag.className = 'drawer-tag';
      tag.style.setProperty('--tag-color', color);
      this.el.tags.appendChild(tag);
    }

    if (this.isMobile()) {
      this.el.drawer.style.transition = 'none';
      this.el.drawer.style.height = `${SNAP_HALF_VH}vh`;
      this.currentSnapVh = SNAP_HALF_VH;
    }

    requestAnimationFrame(() => {
      this.el.overlay.classList.add('is-open');
      requestAnimationFrame(() => this.el.drawer.classList.add('sheet-open'));
    });
    document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.el.overlay.classList.remove('is-open');
    this.el.drawer.classList.remove('sheet-open');
    document.body.style.overflow = '';
  }

  private bindDrag(): void {
    const { handle } = this.el;

    handle.addEventListener('touchstart', (event) => this.onDragStart(event.touches[0]!.clientY), {
      passive: true,
    });
    handle.addEventListener(
      'touchmove',
      (event) => {
        event.preventDefault();
        this.onDragMove(event.touches[0]!.clientY);
      },
      { passive: false },
    );
    handle.addEventListener('touchend', (event) => this.onDragEnd(event.changedTouches[0]!.clientY));

    handle.addEventListener('mousedown', (event) => {
      this.onDragStart(event.clientY);
      event.preventDefault();
    });
    window.addEventListener('mousemove', (event) => {
      if (this.dragging) this.onDragMove(event.clientY);
    });
    window.addEventListener('mouseup', (event) => {
      if (this.dragging) this.onDragEnd(event.clientY);
    });
  }

  private onDragStart(clientY: number): void {
    if (!this.isMobile()) return;
    this.dragging = true;
    this.dragStartY = clientY;
    this.dragStartHeightPx = this.el.drawer.getBoundingClientRect().height;
    this.el.drawer.style.transition = 'none';
  }

  private onDragMove(clientY: number): void {
    if (!this.dragging || !this.isMobile()) return;

    const delta = this.dragStartY - clientY; // positive = dragging up
    const newHeightPx = Math.min(
      window.innerHeight * 0.94,
      Math.max(window.innerHeight * 0.25, this.dragStartHeightPx + delta),
    );
    this.el.drawer.style.height = `${newHeightPx}px`;
  }

  private onDragEnd(clientY: number): void {
    if (!this.dragging) return;
    this.dragging = false;

    const delta = this.dragStartY - clientY;
    const viewportHeight = window.innerHeight;
    const currentHeightPx = this.el.drawer.getBoundingClientRect().height;
    const currentPct = (currentHeightPx / viewportHeight) * 100;

    if (currentPct < CLOSE_BELOW_PCT && delta < 0) {
      this.close();
      return;
    }

    let targetVh: number;
    if (delta > DRAG_SNAP_DELTA_PX) targetVh = SNAP_FULL_VH;
    else if (delta < -DRAG_SNAP_DELTA_PX) targetVh = SNAP_HALF_VH;
    else targetVh = this.currentSnapVh;

    this.setHeight(targetVh, true);
  }

  private setHeight(vh: number, animated: boolean): void {
    if (!this.isMobile()) return;
    this.el.drawer.style.transition = animated
      ? 'height 0.32s cubic-bezier(0.32,0.72,0,1)'
      : 'none';
    this.el.drawer.style.height = `${vh}vh`;
    this.currentSnapVh = vh;
  }
}

export function initSkillDrawer(): void {
  const overlay = document.getElementById('drawer-overlay');
  const drawer = document.getElementById('skill-drawer');
  const title = document.getElementById('drawer-title');
  const tags = document.getElementById('drawer-tags');
  const closeButton = document.getElementById('drawer-close');
  const handle = document.getElementById('drawer-handle');

  if (!overlay || !drawer || !title || !tags || !closeButton || !handle) return;

  new SkillDrawer({ overlay, drawer, title, tags, closeButton, handle });
}
