// Mobile menu: a native <dialog> opened with showModal(), which traps focus,
// closes on Escape and returns focus to the menu button. This script adds the
// open/close buttons, closing on a click outside the panel, and closing when
// the screen widens to the tablet layout (where the menu button is hidden).
const dialog = document.querySelector<HTMLDialogElement>('[data-menu]');
const openButton = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeButton = document.querySelector<HTMLButtonElement>('[data-menu-close]');
const tablet = window.matchMedia('(min-width: 48em)');

if (dialog && openButton && closeButton) {
  openButton.hidden = false;

  openButton.addEventListener('click', () => {
    dialog.showModal();
    openButton.setAttribute('aria-expanded', 'true');
  });
  closeButton.addEventListener('click', () => dialog.close());
  // Every way of closing (button, Escape, backdrop, resize) ends in 'close'
  dialog.addEventListener('close', () => openButton.setAttribute('aria-expanded', 'false'));

  // The panel fills the dialog box, so a click on the dialog element itself
  // landed on its ::backdrop, the page to the left of the panel
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  // close() would return focus to the now-hidden menu button, so move it to
  // the current page's link in the visible nav instead
  tablet.addEventListener('change', (event) => {
    if (!event.matches || !dialog.open) return;
    const hadFocus = dialog.contains(document.activeElement);
    dialog.close();
    if (hadFocus) {
      document.querySelector<HTMLAnchorElement>('.primary-nav [aria-current="page"]')?.focus();
    }
  });
}
