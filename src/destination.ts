// Destination page: the four tabs swap the planet image, name, description
// and the two statistics from data.json.
import data from '../data.json';
import { assetUrl } from './images';
import { initTabs, slug } from './tabs';

const tablist = document.querySelector<HTMLElement>('[data-tabs]');
const panel = document.querySelector<HTMLElement>('[data-panel]');
// The image sits before the tabs in the layout, so outside the panel
const webp = document.querySelector<HTMLSourceElement>('.destination__image source');
const img = document.querySelector<HTMLImageElement>('.destination__image img');

if (tablist && panel && webp && img) {
  const field = (name: string) => panel.querySelector<HTMLElement>(`[data-field="${name}"]`)!;
  const tabs = tablist.querySelectorAll<HTMLElement>('[role="tab"]');

  const slugs = data.destinations.map((record) => slug(record.name));

  initTabs(tablist, slugs, (index) => {
    const destination = data.destinations[index];
    if (!destination) return;
    webp.srcset = assetUrl(destination.images.webp);
    img.src = assetUrl(destination.images.png);
    field('name').textContent = destination.name;
    field('description').textContent = destination.description;
    field('distance').textContent = destination.distance;
    field('travel').textContent = destination.travel;
    panel.setAttribute('aria-labelledby', tabs[index]!.id);
  });
}
