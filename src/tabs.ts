// APG tabs (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) shared by the
// destination, crew and technology pages. One tabpanel whose content the
// page swaps in onSelect(). Automatic activation: arrow keys move focus and
// select at once, as the content swap is instant. Roving tabindex keeps the
// tablist a single Tab stop. Home/End jump to the first/last tab.
export function initTabs(tablist: HTMLElement, onSelect: (index: number) => void): void {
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

  tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i, false)));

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
    select(target, true);
  });
}
