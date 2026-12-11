// APG tabs (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) shared by the
// destination, crew and technology pages. One tabpanel whose content the
// page swaps in onSelect(). Automatic activation: arrow keys move focus and
// select at once, as the content swap is instant. Roving tabindex keeps the
// tablist a single Tab stop. Home/End jump to the first/last tab.
//
// Deep links: each tab gets a URL hash (slugs[i], e.g. #titan). Selecting a
// tab replaces the hash, and a hash on load or on hashchange selects its tab,
// so a shared link opens on the right record. replaceState, not pushState:
// switching tabs shouldn't fill the Back button history.
export const slug = (text: string): string => text.toLowerCase().trim().replace(/\s+/g, '-');

export function initTabs(
  tablist: HTMLElement,
  slugs: readonly string[],
  onSelect: (index: number) => void,
): void {
  const tabs = [...tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const vertical = () => tablist.getAttribute('aria-orientation') === 'vertical';

  const select = (index: number, focus: boolean) => {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    if (focus) tabs[index]?.focus();
    onSelect(index);
  };

  const fromHash = () => {
    const index = slugs.indexOf(decodeURIComponent(location.hash.slice(1)));
    if (index !== -1) select(index, false);
  };

  const selectAndLink = (index: number, focus: boolean) => {
    select(index, focus);
    history.replaceState(null, '', `#${slugs[index]}`);
  };

  tabs.forEach((tab, i) => tab.addEventListener('click', () => selectAndLink(i, false)));

  tablist.addEventListener('keydown', (event) => {
    const current = tabs.findIndex((tab) => tab === document.activeElement);
    if (current === -1) return;
    const last = tabs.length - 1;
    const back = vertical() ? 'ArrowUp' : 'ArrowLeft';
    const forward = vertical() ? 'ArrowDown' : 'ArrowRight';
    let target: number | null = null;
    if (event.key === back) target = current === 0 ? last : current - 1;
    else if (event.key === forward) target = current === last ? 0 : current + 1;
    else if (event.key === 'Home') target = 0;
    else if (event.key === 'End') target = last;
    if (target === null) return;
    event.preventDefault();
    selectAndLink(target, true);
  });

  fromHash();
  window.addEventListener('hashchange', fromHash);
}
