// Crew page: the four dots are tabs that swap the photo, role, name and bio
// from data.json.
import data from '../data.json';
import { assetUrl } from './images';
import { initTabs, slug } from './tabs';

const tablist = document.querySelector<HTMLElement>('[data-tabs]');
const panel = document.querySelector<HTMLElement>('[data-panel]');
const webp = document.querySelector<HTMLSourceElement>('.crew__image source');
const img = document.querySelector<HTMLImageElement>('.crew__image img');

if (tablist && panel && webp && img) {
  const field = (name: string) => panel.querySelector<HTMLElement>(`[data-field="${name}"]`)!;
  const tabs = tablist.querySelectorAll<HTMLElement>('[role="tab"]');

  const slugs = data.crew.map((record) => slug(record.name));

  initTabs(tablist, slugs, (index) => {
    const member = data.crew[index];
    if (!member) return;
    webp.srcset = assetUrl(member.images.webp);
    img.src = assetUrl(member.images.png);
    field('role').textContent = member.role;
    field('name').textContent = member.name;
    field('bio').textContent = member.bio;
    panel.setAttribute('aria-labelledby', tabs[index]!.id);
  });
}
