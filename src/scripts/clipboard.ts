/**
 * Copies a phone number to the clipboard and shows a transient toast.
 * Wires up automatically to any [data-copy] element, so the markup no
 * longer needs an inline onclick="show_toast()" handler.
 */
export function initClipboardCopy(): void {
  const triggers = document.querySelectorAll<HTMLElement>('[data-copy]');

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const value = trigger.dataset.copy;
      if (!value) return;
      void copyAndNotify(value);
    });
  });
}

async function copyAndNotify(value: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(value);
    showToast();
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
  }
}

function showToast(): void {
  const toast = document.getElementById('toast-success');
  if (!toast) return;

  toast.classList.remove('hidden');
  window.setTimeout(() => toast.classList.add('hidden'), 3000);
}
