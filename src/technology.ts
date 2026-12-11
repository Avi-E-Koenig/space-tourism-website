// Technology page: the numbered tabs swap the photo (landscape below the
// desktop layout, portrait on desktop), name and description from data.json.
// The tabs stack vertically on desktop, so their arrow keys change too.
import data from '../data.json';
import { assetUrl } from './images';
import { initTabs, slug } from './tabs';

const tablist = document.querySelector<HTMLElement>('[data-tabs]');
const panel = document.querySelector<HTMLElement>('[data-panel]');
const portrait = document.querySelector<HTMLSourceElement>('.tech__image source');
const img = document.querySelector<HTMLImageElement>('.tech__image img');

if (tablist && panel && portrait && img) {
  const field = (name: string) => panel.querySelector<HTMLElement>(`[data-field="${name}"]`)!;
  const tabs = tablist.querySelectorAll<HTMLElement>('[role="tab"]');

  const desktop = window.matchMedia('(min-width: 64em)');
  const setOrientation = () =>
    tablist.setAttribute('aria-orientation', desktop.matches ? 'vertical' : 'horizontal');
  setOrientation();
  desktop.addEventListener('change', setOrientation);

  const slugs = data.technology.map((record) => slug(record.name));

  initTabs(tablist, slugs, (index) => {
    const item = data.technology[index];
    if (!item) return;
    portrait.srcset = assetUrl(item.images.portrait);
    img.src = assetUrl(item.images.landscape);
    field('name').textContent = item.name;
    field('description').textContent = item.description;
    panel.setAttribute('aria-labelledby', tabs[index]!.id);
  });
}
