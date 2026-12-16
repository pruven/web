import { initBooking } from './booking';
import { initVisuals } from './visuals';
import { product } from '../data/product';

document
  .querySelector<HTMLButtonElement>('[data-copy-install]')
  ?.addEventListener('click', async () => {
    const status = document.querySelector<HTMLElement>('[data-copy-status]');
    try {
      await navigator.clipboard.writeText(product.install);
      if (status) status.textContent = 'Installation commands copied.';
    } catch {
      if (status)
        status.textContent =
          'Could not copy. Select the commands above to copy them manually.';
    }
  });

const header = document.querySelector<HTMLElement>('.site-header');
const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
const menu = document.querySelector<HTMLElement>('#mobile-menu');
let previousFocus: HTMLElement | null = null;
function closeMenu(restore = false) {
  if (!menu || !toggle) return;
  menu.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
  header?.classList.remove('menu-open');
  document.body.style.overflow = '';
  if (restore) previousFocus?.focus();
}
toggle?.addEventListener('click', () => {
  if (!menu) return;
  if (!menu.hidden) {
    closeMenu();
    return;
  }
  previousFocus = document.activeElement as HTMLElement;
  menu.hidden = false;
  toggle.setAttribute('aria-expanded', 'true');
  toggle.setAttribute('aria-label', 'Close menu');
  header?.classList.add('menu-open');
  document.body.style.overflow = 'hidden';
});
menu
  ?.querySelectorAll('a')
  .forEach((a) => a.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', (event) => {
  if (menu?.hidden !== false) return;
  if (event.key === 'Escape') closeMenu(true);
  if (event.key === 'Tab') {
    const focusable = [
      toggle,
      ...menu.querySelectorAll<HTMLElement>('a,button'),
    ].filter(Boolean) as HTMLElement[];
    const first = focusable[0],
      last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }
});
window.matchMedia('(min-width:641px)').addEventListener('change', (e) => {
  if (e.matches) closeMenu();
});
const updateHeader = () => header?.classList.toggle('scrolled', scrollY > 24);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

initVisuals();
initBooking();
